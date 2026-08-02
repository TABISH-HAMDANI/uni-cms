import { z } from 'zod'

export const createUniversitySchema = z.object({
    name:   z.string().trim().min(2, 'Name must be at least 2 characters'),
    domain: z.string().trim().toLowerCase().min(3, 'Enter a valid email domain'),
    slug:   z.string().trim().toLowerCase().regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers and hyphens only'),
})
