import { z } from 'zod'

export const jobStatuses = ['draft', 'published', 'closed', 'archived'] as const
export const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary', 'Volunteer'] as const

const shortText = (label: string) => z.string().trim().min(1, `Enter the ${label}.`).max(160)
const body = z.string().trim().max(12000)

export const careerSchema = z.object({
  title: shortText('job title'),
  slug: z.string().trim().min(1, 'Enter a slug.').max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens.'),
  department: shortText('department'),
  location: shortText('location'),
  employment_type: z.enum(employmentTypes),
  short_description: z.string().trim().min(1, 'Enter a short description.').max(400),
  description: body.min(1, 'Enter a job description.'),
  responsibilities: body,
  qualifications: body,
  requirements: body,
  application_url: z.string().trim().max(2048).refine((value) => {
    if (!value) return true
    try {
      const url = new URL(value)
      return url.protocol === 'https:' && !url.username && !url.password
    } catch {
      return false
    }
  }, 'Enter a valid HTTPS application URL.'),
  application_instructions: body,
  application_deadline: z.union([z.iso.date(), z.literal('')]),
})

export type CareerInput = z.infer<typeof careerSchema>
export type JobStatus = (typeof jobStatuses)[number]
export type Career = Omit<CareerInput, 'application_deadline' | 'application_url'> & {
  id: string
  application_deadline: string | null
  application_url: string | null
  published_at: string | null
  created_at: string
  updated_at: string
  status: JobStatus
}
export type CareerSummary = Pick<Career, 'id' | 'title' | 'slug' | 'department' | 'location' | 'employment_type' | 'short_description' | 'application_deadline'>

export function tanzaniaDate(now = new Date()) {
  return now.toLocaleDateString('en-CA', { timeZone: 'Africa/Dar_es_Salaam' })
}

export function formatDeadline(value: string) {
  return new Intl.DateTimeFormat('en-TZ', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}

export function filterCareers(careers: CareerSummary[], keyword: string, department: string, employment: string) {
  const terms = keyword.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return careers.filter((job) => {
    const searchable = [job.title, job.department, job.location, job.employment_type, job.short_description].join(' ').toLowerCase()
    return (!department || job.department === department)
      && (!employment || job.employment_type === employment)
      && terms.every((term) => searchable.includes(term))
  })
}
