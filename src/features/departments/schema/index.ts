import { z } from 'zod'

export const createDepartmentSchema = z.object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters'),
    code: z.string().trim().min(2, 'Code must be at least 2 characters'),
})
