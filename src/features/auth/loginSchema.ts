import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email('יש להזין כתובת דוא״ל תקינה')),
  password: z.string().min(1, 'יש להזין סיסמה'),
})

export type LoginValues = z.infer<typeof loginSchema>
