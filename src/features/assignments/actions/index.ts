'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole } from '@/lib/proxy'
import { settleMutation, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { createAssignmentSchema } from '../schema'

export interface AssignmentRow {
    id: string
    title: string
    description: string | null
    total_marks: number
    due_date: string
    created_at?: string
    course: { title: string; code: string } | null
    submissions: { count?: number; id?: string; submitted_at?: string; grades?: { marks: number; grade: string }[] }[]
}

export async function getAllAssignments() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty'])
    if (authError) return { data: [], error: authError }

    // Scope to the admin's university via a single inner join on courses,
    // instead of fetching course ids first and filtering assignments in a
    // second round trip.
    let query = supabase
        .from('assignments')
        .select('id, title, description, total_marks, due_date, created_at, course:courses!course_id!inner(title, code, university_id), submissions(count)')
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

    if (dbUser.university_id) query = query.eq('course.university_id', dbUser.university_id)

    const { data, error } = await query
    const rows: AssignmentRow[] = (data ?? []).map(a => ({ ...a, course: unwrapJoin(a.course) }))
    return { data: rows, error }
}

export async function getFacultyAssignments(facultyId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty'])
    if (authError) return { data: [], error: authError }

    // Faculty may only fetch their own assignments; admins may fetch any
    // faculty member's — this is a server action, callable directly, not
    // just reachable through the page that happens to pass dbUser.id.
    if (dbUser.role === 'faculty' && facultyId !== dbUser.id) {
        return { data: [], error: { error: 'Forbidden' } }
    }

    const { data, error } = await supabase
        .from('assignments')
        .select('id, title, description, total_marks, due_date, created_at, course:courses!course_id(title, code), submissions(count)')
        .eq('faculty_id', facultyId)
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

    const rows: AssignmentRow[] = (data ?? []).map(a => ({ ...a, course: unwrapJoin(a.course) }))
    return { data: rows, error }
}

export async function getStudentAssignments(studentId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty', 'student'])
    if (authError) return { data: [], error: authError }

    // Students may only fetch their own assignments — this is a server
    // action, callable directly with any id, not just through the page.
    if (dbUser.role === 'student' && studentId !== dbUser.id) {
        return { data: [], error: { error: 'Forbidden' } }
    }

    // Fetch assignments and the student's enrolled course ids in parallel
    // (rather than fetching course ids first and filtering assignments in a
    // dependent second round trip), then intersect in memory. RLS already
    // scopes the assignments query to the student's own university.
    const [assignmentsResult, enrollmentsResult] = await Promise.all([
        supabase
            .from('assignments')
            .select('id, title, description, total_marks, due_date, course_id, course:courses!course_id(title, code), submissions!left(id, submitted_at, grades(marks, grade))')
            .eq('submissions.student_id', studentId)
            .is('deleted_at', null)
            .order('due_date', { ascending: true }),
        supabase
            .from('enrollments')
            .select('course_id')
            .eq('student_id', studentId)
            .eq('status', 'approved')
            .is('deleted_at', null),
    ])

    const enrolledCourseIds = new Set((enrollmentsResult.data ?? []).map(e => e.course_id))
    const rows: AssignmentRow[] = (assignmentsResult.data ?? [])
        .filter(a => enrolledCourseIds.has(a.course_id))
        .map(a => ({ ...a, course: unwrapJoin(a.course) }))

    return { data: rows, error: assignmentsResult.error ?? enrollmentsResult.error }
}

export async function createAssignment(_prevState: { error: string | null }, formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['faculty', 'admin', 'platform_admin'])
    if (authError) return authError

    const validation = validateInput(createAssignmentSchema, {
        title:       formData.get('title'),
        description: formData.get('description'),
        course_id:   formData.get('course_id'),
        total_marks: formData.get('total_marks'),
        due_date:    formData.get('due_date'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { title, description, course_id, total_marks, due_date } = validation.data

    // Verify the course belongs to the caller's university before creating
    // an assignment against it — prevents faculty/admin reaching into
    // another tenant's course by id.
    if (dbUser.university_id) {
        const { data: course } = await supabase
            .from('courses')
            .select('id, university_id')
            .eq('id', course_id)
            .single()

        if (!course || course.university_id !== dbUser.university_id) {
            return { error: 'Course not found or access denied' }
        }
    }

    const { error } = await supabase
        .from('assignments')
        .insert({ title, description, course_id, faculty_id: dbUser.id, total_marks, due_date })

    return settleMutation(error, '/dashboard/assignments')
}
