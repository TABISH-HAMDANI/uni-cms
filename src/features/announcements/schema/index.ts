import { z } from 'zod'

export const createAnnouncementSchema = z.object({
    title:       z.string().trim().min(2, 'Title must be at least 2 characters'),
    content:     z.string().trim().min(2, 'Content must be at least 2 characters'),
    target_role: z.enum(['all', 'student', 'faculty', 'admin']).optional(),
})
