import { z } from 'zod'

export const signupSchema = z.object({
    name:          z.string().min(2, 'Name must be at least 2 characters'),
    email:         z.string().email('Invalid email address'),
    password:      z.string().min(8, 'Password must be at least 8 characters'),
    university_id: z.string().uuid('Please select your university'),
})

export const loginSchema = z.object({
    email:    z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
})

export type SignupFormData = z.infer<typeof signupSchema>
export type LoginFormData  = z.infer<typeof loginSchema>

export type FormErrors = {
    name?:          string[]
    email?:         string[]
    password?:      string[]
    university_id?: string[]
    general?:       string
}

export type FormState = {
    errors?:   FormErrors
    redirect?: string
}