import { z } from 'zod'

export const markAttendanceSchema = z.object({
    course_id:       z.string().uuid('Invalid course id'),
    student_id:      z.string().uuid('Invalid student id'),
    attendance_date: z.string().min(1, 'Date is required'),
    status:          z.enum(['present', 'absent', 'late']),
})
