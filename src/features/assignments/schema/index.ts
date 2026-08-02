import { z } from 'zod'

export const createAssignmentSchema = z.object({
    title:       z.string().trim().min(2, 'Title must be at least 2 characters'),
    description: z.string().trim().optional(),
    course_id:   z.string().uuid('Please select a course'),
    total_marks: z.coerce.number().int().min(1, 'Total marks must be at least 1'),
    due_date:    z.string().min(1, 'Due date is required'),
})
