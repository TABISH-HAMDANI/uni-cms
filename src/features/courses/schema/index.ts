import { z } from 'zod'

export const createCourseSchema = z.object({
    title:         z.string().trim().min(2, 'Title must be at least 2 characters'),
    code:          z.string().trim().min(2, 'Code must be at least 2 characters'),
    description:   z.string().trim().optional(),
    credits:       z.coerce.number().int().min(1, 'Credits must be at least 1').max(12, 'Credits must be 12 or fewer'),
    department_id: z.string().uuid('Invalid department').optional().or(z.literal('')),
    faculty_id:    z.string().uuid('Invalid faculty member').optional().or(z.literal('')),
    semester:      z.coerce.number().int().min(1, 'Semester must be at least 1').max(12, 'Semester must be 12 or fewer'),
    academic_year: z.string().trim().optional(),
})

export const enrollInCourseSchema = z.object({
    course_id: z.string().uuid('Invalid course id'),
})

export const enrollmentDecisionSchema = z.object({
    enrollment_id: z.string().uuid('Invalid enrollment id'),
})
