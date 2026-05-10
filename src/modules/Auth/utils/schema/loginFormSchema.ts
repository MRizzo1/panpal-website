import { validate } from '@/lib/validator'
import z from 'zod'

export const loginFormSchema = z.object({
    email: validate.email('Email').isRequired().toCondition(),
    password: validate.text('Password').isRequired().minLength(8).toCondition(),
})
