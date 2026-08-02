'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, scopeToUniversity } from '@/lib/proxy'
import { unwrapJoin } from '@/lib/utils'

export interface TopCourseRow {
    id: string
    title: string
    code: string
    enrollmentCount: number
}

export async function getReportsData() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const universityId = dbUser.university_id

    let studentsQuery = supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'student').is('deleted_at', null)
    studentsQuery = scopeToUniversity(studentsQuery, dbUser)

    let facultyQuery = supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'faculty').is('deleted_at', null)
    facultyQuery = scopeToUniversity(facultyQuery, dbUser)

    let coursesQuery = supabase.from('courses').select('*', { count: 'exact', head: true }).is('deleted_at', null)
    coursesQuery = scopeToUniversity(coursesQuery, dbUser)

    let departmentsQuery = supabase.from('departments').select('*', { count: 'exact', head: true }).is('deleted_at', null)
    departmentsQuery = scopeToUniversity(departmentsQuery, dbUser)

    // Scoped via an inner join on courses, same pattern getAllAssignments uses.
    let assignmentsQuery = supabase
        .from('assignments')
        .select('*, courses!inner(university_id)', { count: 'exact', head: true })
        .is('deleted_at', null)
    if (universityId) assignmentsQuery = assignmentsQuery.eq('courses.university_id', universityId)

    // Scoped via a two-hop inner join: submissions -> assignments -> courses.
    let submissionsQuery = supabase
        .from('submissions')
        .select('*, assignments!inner(course_id, courses!inner(university_id))', { count: 'exact', head: true })
        .is('deleted_at', null)
    if (universityId) submissionsQuery = submissionsQuery.eq('assignments.courses.university_id', universityId)

    let enrollmentsQuery = supabase
        .from('enrollments')
        .select('status, courses!inner(university_id)')
        .is('deleted_at', null)
    if (universityId) enrollmentsQuery = enrollmentsQuery.eq('courses.university_id', universityId)

    let attendanceQuery = supabase
        .from('attendance')
        .select('status, courses!inner(university_id)')
        .is('deleted_at', null)
    if (universityId) attendanceQuery = attendanceQuery.eq('courses.university_id', universityId)

    let topCoursesQuery = supabase
        .from('courses')
        .select('id, title, code, enrollments(count)')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .limit(5)
    topCoursesQuery = scopeToUniversity(topCoursesQuery, dbUser)

    const [
        { count: totalStudents },
        { count: totalFaculty },
        { count: totalCourses },
        { count: totalDepartments },
        { count: totalAssignments },
        { count: totalSubmissions },
        { data: enrollmentsByStatus },
        { data: attendanceSummary },
        { data: topCourses },
    ] = await Promise.all([
        studentsQuery,
        facultyQuery,
        coursesQuery,
        departmentsQuery,
        assignmentsQuery,
        submissionsQuery,
        enrollmentsQuery,
        attendanceQuery,
        topCoursesQuery,
    ])

    // Derive enrollment totals from the status list — avoids two extra count queries
    const enrollmentList = enrollmentsByStatus ?? []
    const enrollmentBreakdown = {
        approved: enrollmentList.filter(e => e.status === 'approved').length,
        pending: enrollmentList.filter(e => e.status === 'pending').length,
        rejected: enrollmentList.filter(e => e.status === 'rejected').length,
        completed: enrollmentList.filter(e => e.status === 'completed').length,
    }

    const attendanceBreakdown = {
        present: attendanceSummary?.filter(a => a.status === 'present').length ?? 0,
        absent: attendanceSummary?.filter(a => a.status === 'absent').length ?? 0,
        late: attendanceSummary?.filter(a => a.status === 'late').length ?? 0,
    }

    const normalizedTopCourses: TopCourseRow[] = (topCourses ?? []).map(c => ({
        id: c.id,
        title: c.title,
        code: c.code,
        enrollmentCount: unwrapJoin(c.enrollments)?.count ?? 0,
    }))

    return {
        overview: {
            totalStudents: totalStudents ?? 0,
            totalFaculty: totalFaculty ?? 0,
            totalCourses: totalCourses ?? 0,
            totalDepartments: totalDepartments ?? 0,
            totalEnrollments: enrollmentList.length,
            pendingEnrollments: enrollmentBreakdown.pending,
            totalAssignments: totalAssignments ?? 0,
            totalSubmissions: totalSubmissions ?? 0,
        },
        enrollmentBreakdown,
        attendanceBreakdown,
        topCourses: normalizedTopCourses,
    }
}
