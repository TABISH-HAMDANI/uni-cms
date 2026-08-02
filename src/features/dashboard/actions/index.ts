'use server'

import { createClient } from '@/lib/supabase/server'
import { unwrapJoin } from '@/lib/utils'
import type { EnrollmentStatus } from '@/types'

export interface StudentEnrollmentRow {
    id: string
    status: EnrollmentStatus
    enrolled_at: string
    course: { id: string; title: string; code: string; credits: number } | null
}

export async function getPlatformAdminStats() {
    const supabase = await createClient()

    const [
        { count: totalUniversities },
        { count: totalUsers },
        { count: totalCourses },
        { data: recentUniversities },
    ] = await Promise.all([
        supabase.from('universities').select('*', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('users').select('*', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('courses').select('*', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('universities').select('id, name, slug, domain, created_at').is('deleted_at', null).order('created_at', { ascending: false }).limit(5),
    ])

    return {
        totalUniversities: totalUniversities ?? 0,
        totalUsers: totalUsers ?? 0,
        totalCourses: totalCourses ?? 0,
        recentUniversities: recentUniversities ?? [],
    }
}

export async function getAdminStats(university_id: string, currentUserId: string) {
    const supabase = await createClient()

    const [
        { count: totalUsers },
        { count: totalCourses },
        { count: totalDepartments },
        { count: totalEnrollments },
        { data: recentUsers },
        { data: recentAnnouncements },
    ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('university_id', university_id).is('deleted_at', null),
        supabase.from('courses').select('*', { count: 'exact', head: true }).eq('university_id', university_id).is('deleted_at', null),
        supabase.from('departments').select('*', { count: 'exact', head: true }).eq('university_id', university_id).is('deleted_at', null),
        supabase.from('enrollments').select('*, courses!inner(university_id)', { count: 'exact', head: true }).eq('courses.university_id', university_id).is('deleted_at', null),
        supabase.from('users').select('id, name, email, role, created_at').eq('university_id', university_id).neq('id', currentUserId).is('deleted_at', null).order('created_at', { ascending: false }).limit(5),
        supabase.from('announcements').select('id, title, target_role, created_at').eq('university_id', university_id).is('deleted_at', null).order('created_at', { ascending: false }).limit(4),
    ])

    return {
        totalUsers: totalUsers ?? 0,
        totalCourses: totalCourses ?? 0,
        totalDepartments: totalDepartments ?? 0,
        totalEnrollments: totalEnrollments ?? 0,
        recentUsers: recentUsers ?? [],
        recentAnnouncements: recentAnnouncements ?? [],
    }
}

export async function getFacultyStats(facultyId: string) {
    const supabase = await createClient()

    const [
        { count: myCourses },
        { count: myAssignments },
        { count: pendingGrading },
        { data: courses },
        { data: recentAnnouncements },
    ] = await Promise.all([
        supabase.from('courses').select('*', { count: 'exact', head: true }).eq('faculty_id', facultyId).is('deleted_at', null),
        supabase.from('assignments').select('*', { count: 'exact', head: true }).eq('faculty_id', facultyId).is('deleted_at', null),
        supabase.from('submissions').select('id, grades!left(id), assignments!inner(faculty_id)', { count: 'exact', head: true }).is('grades.id', null).eq('assignments.faculty_id', facultyId).is('deleted_at', null),
        supabase.from('courses').select('id, title, code, credits').eq('faculty_id', facultyId).is('deleted_at', null).order('created_at', { ascending: false }).limit(5),
        supabase.from('announcements').select('id, title, created_at').or('target_role.eq.faculty,target_role.eq.all').is('deleted_at', null).order('created_at', { ascending: false }).limit(4),
    ])

    return {
        myCourses: myCourses ?? 0,
        myAssignments: myAssignments ?? 0,
        pendingGrading: pendingGrading ?? 0,
        courses: courses ?? [],
        recentAnnouncements: recentAnnouncements ?? [],
    }
}

export async function getStudentStats(studentId: string) {
    const supabase = await createClient()

    const [
        { count: enrolledCourses },
        { data: enrollments },
        { data: recentAnnouncements },
        { data: grades },
    ] = await Promise.all([
        supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('student_id', studentId).eq('status', 'approved').is('deleted_at', null),
        supabase.from('enrollments').select('id, status, enrolled_at, courses(id, title, code, credits)').eq('student_id', studentId).is('deleted_at', null).order('enrolled_at', { ascending: false }).limit(5),
        supabase.from('announcements').select('id, title, created_at').or('target_role.eq.student,target_role.eq.all').is('deleted_at', null).order('created_at', { ascending: false }).limit(4),
        supabase.from('grades').select('marks, grade, submissions!inner(student_id)').eq('submissions.student_id', studentId).limit(10),
    ])

    const avgGrade = grades?.length
        ? Math.round(grades.reduce((s, g) => s + (g.marks ?? 0), 0) / grades.length)
        : null

    const normalizedEnrollments: StudentEnrollmentRow[] = (enrollments ?? []).map(e => ({
        id: e.id,
        status: e.status as EnrollmentStatus,
        enrolled_at: e.enrolled_at,
        course: unwrapJoin(e.courses),
    }))

    return {
        enrolledCourses: enrolledCourses ?? 0,
        enrollments: normalizedEnrollments,
        recentAnnouncements: recentAnnouncements ?? [],
        avgGrade,
    }
}
