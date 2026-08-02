import { z } from 'zod'

export const createUserSchema = z.object({
    name:     z.string().trim().min(2, 'Name must be at least 2 characters'),
    email:    z.string().trim().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    role:     z.enum(['faculty', 'admin']),
})

export const updateUserRoleSchema = z.object({
    user_id: z.string().uuid('Invalid user id'),
    role:    z.enum(['admin', 'faculty', 'student']),
})
