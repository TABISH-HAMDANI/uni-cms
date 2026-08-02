'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole, scopeToUniversity } from '@/lib/proxy'
import { settleMutation, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { markAttendanceSchema } from '../schema'
import type { AttendanceStatus } from '@/types'

export interface FacultyAttendanceRow {
    id: string
    attendance_date: string
    status: AttendanceStatus
    course_id: string
    student: { id: string; name: string; email: string } | null
}

export interface StudentAttendanceRow {
    id: string
    attendance_date: string
    status: AttendanceStatus
    course: { title: string; code: string } | null
}

export async function getFacultyAttendance(facultyId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty'])
    if (authError) return { courses: [], records: [], error: authError }

    // Faculty may only fetch their own attendance records — this is a server
    // action, callable directly with any id, not just through the page.
    if (dbUser.role === 'faculty' && facultyId !== dbUser.id) {
        return { courses: [], records: [], error: { error: 'Forbidden' } }
    }

    // Both queries run in parallel: courses list + attendance scoped via embedded join
    const [coursesResult, recordsResult] = await Promise.all([
        supabase
            .from('courses')
            .select('id, title, code')
            .eq('faculty_id', facultyId)
            .is('deleted_at', null),
        supabase
            .from('attendance')
            .select('id, attendance_date, status, course_id, student:users!student_id(id, name, email), courses!inner(faculty_id)')
            .eq('courses.faculty_id', facultyId)
            .is('deleted_at', null)
            .order('attendance_date', { ascending: false })
            .limit(50),
    ])

    const records: FacultyAttendanceRow[] = (recordsResult.data ?? []).map(r => ({
        id: r.id,
        attendance_date: r.attendance_date,
        status: r.status as AttendanceStatus,
        course_id: r.course_id,
        student: unwrapJoin(r.student),
    }))

    return {
        courses: coursesResult.data ?? [],
        records,
        error: recordsResult.error ?? coursesResult.error,
    }
}

export async function getAllAttendance() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin'])
    if (authError) return { courses: [], records: [], error: authError }

    let coursesQuery = supabase
        .from('courses')
        .select('id, title, code')
        .is('deleted_at', null)
    coursesQuery = scopeToUniversity(coursesQuery, dbUser)

    let recordsQuery = supabase
        .from('attendance')
        .select('id, attendance_date, status, course_id, student:users!student_id(id, name, email), courses!inner(university_id)')
        .is('deleted_at', null)
        .order('attendance_date', { ascending: false })
        .limit(50)
    if (dbUser.university_id) recordsQuery = recordsQuery.eq('courses.university_id', dbUser.university_id)

    const [coursesResult, recordsResult] = await Promise.all([coursesQuery, recordsQuery])

    const records: FacultyAttendanceRow[] = (recordsResult.data ?? []).map(r => ({
        id: r.id,
        attendance_date: r.attendance_date,
        status: r.status as AttendanceStatus,
        course_id: r.course_id,
        student: unwrapJoin(r.student),
    }))

    return {
        courses: coursesResult.data ?? [],
        records,
        error: recordsResult.error ?? coursesResult.error,
    }
}

export async function getStudentAttendance(studentId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin', 'faculty', 'student'])
    if (authError) return { records: [], summary: { total: 0, present: 0, absent: 0, late: 0, attendanceRate: 0 }, error: authError }

    // Students may only fetch their own attendance — this is a server
    // action, callable directly with any id, not just through the page.
    if (dbUser.role === 'student' && studentId !== dbUser.id) {
        return { records: [], summary: { total: 0, present: 0, absent: 0, late: 0, attendanceRate: 0 }, error: { error: 'Forbidden' } }
    }

    const { data, error } = await supabase
        .from('attendance')
        .select('id, attendance_date, status, course:courses!course_id(title, code)')
        .eq('student_id', studentId)
        .is('deleted_at', null)
        .order('attendance_date', { ascending: false })

    const records: StudentAttendanceRow[] = (data ?? []).map(r => ({
        id: r.id,
        attendance_date: r.attendance_date,
        status: r.status as AttendanceStatus,
        course: unwrapJoin(r.course),
    }))

    // Calculate summary
    const total = records.length
    const present = records.filter(r => r.status === 'present').length
    const absent = records.filter(r => r.status === 'absent').length
    const late = records.filter(r => r.status === 'late').length
    const attendanceRate = total ? Math.round((present / total) * 100) : 0

    return {
        records,
        summary: { total, present, absent, late, attendanceRate },
        error,
    }
}

export async function markAttendance(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['faculty', 'admin', 'platform_admin'])
    if (authError) return authError

    const validation = validateInput(markAttendanceSchema, {
        course_id:       formData.get('course_id'),
        student_id:      formData.get('student_id'),
        attendance_date: formData.get('attendance_date'),
        status:          formData.get('status'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { course_id, student_id, attendance_date, status } = validation.data

    // Verify the course belongs to the caller's university before marking
    // attendance — prevents faculty/admin reaching into another tenant.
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
        .from('attendance')
        .upsert(
            { course_id, student_id, attendance_date, status, marked_by: dbUser.id },
            { onConflict: 'course_id,student_id,attendance_date' }
        )

    return settleMutation(error, '/dashboard/attendance')
}
