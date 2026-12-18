import { z } from 'zod'

export const subjects = [
  'General Enquiries',
  'Business Partnerships',
  'Financial Hub',
  'Careers',
  'Technology Solutions',
] as const

export const subjectSchema = z.enum(subjects, { error: 'Choose an enquiry type.' })

export const contactSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name.').max(120),
  email: z.string().trim().pipe(z.email('Enter a valid email address.').max(254)),
  phone: z.string().trim().max(40).refine(
    (value) => !value || /^[+\d().\s-]+$/.test(value),
    'Enter a valid phone number.',
  ),
  subject: z.string({ error: 'Choose an enquiry type.' }).pipe(subjectSchema),
  message: z.string().trim().min(10, 'Enter at least 10 characters.').max(3000),
  consent: z.boolean().refine(Boolean, 'Please agree to the privacy policy.'),
  website: z.string().max(0, 'Unable to send this enquiry.'),
})

export const contactRequestSchema = contactSchema.extend({
  request_id: z.uuid(),
  captcha: z.string().min(1).max(2048),
}).strict()

export type ContactInput = z.input<typeof contactSchema>
export type ContactValues = z.output<typeof contactSchema>
