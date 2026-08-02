'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole, scopeToUniversity } from '@/lib/proxy'
import { settleMutation, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { createCourseSchema, enrollInCourseSchema, enrollmentDecisionSchema } from '../schema'
import type { EnrollmentStatus } from '@/types'

export interface CourseListRow {
    id: string
    title: string
    code: string
    description: string | null
    credits: number
    semester: number | null
    academic_year: string | null
    faculty: { name: string; email?: string } | null
    department: { name: string; code: string } | null
    enrollmentStatus?: EnrollmentStatus | null
    enrollmentCount?: number
}

export interface EnrollmentRow {
    id: string
    status: EnrollmentStatus
    enrolled_at: string
    student: { name: string; email: string } | null
    course: { title: string; code: string } | null
}

export async function getAllCourses() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty', 'student'])
    if (authError) return { data: [], error: authError }

    let query = supabase
        .from('courses')
        .select('id, title, code, description, credits, semester, academic_year, faculty:users!faculty_id(name, email), department:departments!department_id(name, code)')
        .is('deleted_at', null)
        .order('semester', { ascending: true })

    query = scopeToUniversity(query, dbUser)

    const { data, error } = await query
    const rows: CourseListRow[] = (data ?? []).map(c => ({
        ...c,
        faculty: unwrapJoin(c.faculty),
        department: unwrapJoin(c.department),
    }))
    return { data: rows, error }
}

export async function getFacultyCourses(facultyId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty'])
    if (authError) return { data: [], error: authError }

    // Faculty may only fetch their own courses — this is a server action,
    // callable directly with any id, not just through the page.
    if (dbUser.role === 'faculty' && facultyId !== dbUser.id) {
        return { data: [], error: { error: 'Forbidden' } }
    }

    const { data, error } = await supabase
        .from('courses')
        .select('id, title, code, description, credits, semester, academic_year, department:departments!department_id(name, code), enrollments(count)')
        .eq('faculty_id', facultyId)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    const rows: CourseListRow[] = (data ?? []).map(c => ({
        ...c,
        faculty: null,
        department: unwrapJoin(c.department),
        enrollmentCount: unwrapJoin(c.enrollments)?.count ?? 0,
    }))
    return { data: rows, error }
}


export async function getAllCoursesForStudent(studentId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty', 'student'])
    if (authError) return { data: [], error: authError }

    // Students may only fetch their own enrolment status — this leaks
    // per-course enrolment state, so it must not be readable for arbitrary ids.
    if (dbUser.role === 'student' && studentId !== dbUser.id) {
        return { data: [], error: { error: 'Forbidden' } }
    }

    const [coursesResult, enrollmentsResult] = await Promise.all([
        supabase
            .from('courses')
            .select('id, title, code, description, credits, semester, academic_year, department:departments!department_id(name, code), faculty:users!faculty_id(name)')
            .is('deleted_at', null)
            .order('semester', { ascending: true }),
        supabase
            .from('enrollments')
            .select('course_id, status')
            .eq('student_id', studentId)
            .is('deleted_at', null),
    ])

    const enrollmentMap = new Map(
        (enrollmentsResult.data ?? []).map(e => [e.course_id, e.status])
    )

    const courses: CourseListRow[] = (coursesResult.data ?? []).map(c => ({
        ...c,
        faculty: unwrapJoin(c.faculty),
        department: unwrapJoin(c.department),
        enrollmentStatus: (enrollmentMap.get(c.id) ?? null) as EnrollmentStatus | null,
    }))

    return { data: courses, error: coursesResult.error }
}

export async function enrollInCourse(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['student'])
    if (authError) return authError

    const validation = validateInput(enrollInCourseSchema, {
        course_id: formData.get('course_id'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { course_id } = validation.data

    // Verify the course belongs to the student's own university before
    // enrolling — prevents cross-tenant enrollment via a guessed course id.
    const { data: course } = await supabase
        .from('courses')
        .select('id, university_id')
        .eq('id', course_id)
        .single()

    if (!course || course.university_id !== dbUser.university_id) {
        return { error: 'Course not found or access denied' }
    }

    const { error } = await supabase
        .from('enrollments')
        .insert({ student_id: dbUser.id, course_id, status: 'pending' })

    return settleMutation(error, '/dashboard/courses')
}

export async function getAllEnrollments() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin'])
    if (authError) return { data: [], error: authError }

    let query = supabase
        .from('enrollments')
        .select('id, status, enrolled_at, student:users!student_id(name, email), course:courses!course_id!inner(title, code, university_id)')
        .is('deleted_at', null)
        .order('enrolled_at', { ascending: true })

    if (dbUser.university_id) query = query.eq('course.university_id', dbUser.university_id)

    const { data, error } = await query

    const rows: EnrollmentRow[] = (data ?? []).map(e => ({
        ...e,
        student: unwrapJoin(e.student),
        course: unwrapJoin(e.course),
    }))
    return { data: rows, error }
}

/** Shared scope check: verify the enrollment's course belongs to the caller's university (skipped for platform_admin). */
async function assertEnrollmentInScope(supabase: Awaited<ReturnType<typeof createClient>>, enrollmentId: string, dbUser: Awaited<ReturnType<typeof getDbUser>>) {
    if (!dbUser.university_id) return null // platform_admin sees all tenants

    const { data: enrollment } = await supabase
        .from('enrollments')
        .select('id, course:courses!course_id!inner(university_id)')
        .eq('id', enrollmentId)
        .single()

    const course = enrollment ? unwrapJoin(enrollment.course) : null
    if (!course || course.university_id !== dbUser.university_id) {
        return { error: 'Enrollment not found or access denied' }
    }
    return null
}

export async function approveEnrollment(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin', 'platform_admin'])
    if (authError) return authError

    const validation = validateInput(enrollmentDecisionSchema, {
        enrollment_id: formData.get('enrollment_id'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { enrollment_id } = validation.data

    const scopeError = await assertEnrollmentInScope(supabase, enrollment_id, dbUser)
    if (scopeError) return scopeError

    const { error } = await supabase
        .from('enrollments')
        .update({ status: 'approved', updated_at: new Date().toISOString() })
        .eq('id', enrollment_id)

    return settleMutation(error, '/dashboard/courses')
}

export async function rejectEnrollment(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin', 'platform_admin'])
    if (authError) return authError

    const validation = validateInput(enrollmentDecisionSchema, {
        enrollment_id: formData.get('enrollment_id'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { enrollment_id } = validation.data

    const scopeError = await assertEnrollmentInScope(supabase, enrollment_id, dbUser)
    if (scopeError) return scopeError

    const { error } = await supabase
        .from('enrollments')
        .update({ status: 'rejected', updated_at: new Date().toISOString() })
        .eq('id', enrollment_id)

    return settleMutation(error, '/dashboard/courses')
}

export async function createCourse(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin'])
    if (authError) return authError

    const validation = validateInput(createCourseSchema, {
        title:         formData.get('title'),
        code:          formData.get('code'),
        description:   formData.get('description'),
        credits:       formData.get('credits'),
        department_id: formData.get('department_id'),
        faculty_id:    formData.get('faculty_id'),
        semester:      formData.get('semester'),
        academic_year: formData.get('academic_year'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { title, code, description, credits, department_id, faculty_id, semester, academic_year } = validation.data

    const { error } = await supabase
        .from('courses')
        .insert({ title, code, description, credits, department_id: department_id || null, faculty_id: faculty_id || null, semester, academic_year, university_id: dbUser.university_id })

    return settleMutation(error, '/dashboard/courses')
}
