import { z } from 'zod'

export const leadSchema = z.object({
  first_name: z.string().min(1, 'First name is required').max(50),
  last_name: z.string().min(1, 'Last name is required').max(50),
  email: z.string().email('Please enter a valid email address'),
  mobile: z.string().min(7, 'Please enter a valid phone number'),
  country_code: z.string().optional(),
  profession: z.enum(['Student', 'Freelancer', 'Business Owner', 'Marketing Agency', 'Coach/Consultant', 'Other']),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
})

export const checkoutSchema = z.object({
  tier: z.enum(['basic', 'silver', 'gold']),
  lead_id: z.string().uuid(),
  bump_funnel_copy: z.boolean().optional().default(false),
  bump_ai_prompts: z.boolean().optional().default(false),
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirm_password: z.string(),
}).refine(data => data.password === data.confirm_password, {
  message: "Passwords don't match",
  path: ['confirm_password'],
})

export type LeadInput = z.infer<typeof leadSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
