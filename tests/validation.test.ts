import { test } from 'node:test'
import assert from 'node:assert/strict'
import { careerSchema, filterCareers, tanzaniaDate } from '../shared/careers'
import type { CareerSummary } from '../shared/careers'
import { contactRequestSchema, contactSchema } from '../supabase/functions/_shared/contact'

const contact = {
  full_name: '  Asha M.  ', email: ' asha@example.test ', phone: '+255 000 000 000',
  subject: 'Business Partnerships', message: 'We would like to discuss a partnership.',
  consent: true, website: '',
}
const career = {
  title: 'Trade Specialist', slug: 'trade-specialist', department: 'Commercial',
  location: 'Dar es Salaam', employment_type: 'Full-time' as const, short_description: 'Help businesses trade across East Africa.',
  description: 'Work with suppliers and buyers.', responsibilities: 'Support trade enquiries.', qualifications: '', requirements: '',
  application_url: 'https://example.test/apply', application_instructions: '', application_deadline: '2027-01-31',
}
const listing: CareerSummary = { ...career, id: 'job-1' }

test('validates and normalises enquiries for both frontend and edge', () => {
  assert.equal(contactSchema.parse(contact).full_name, 'Asha M.')
  assert.equal(contactSchema.parse(contact).email, 'asha@example.test')
  assert.equal(contactSchema.safeParse({ ...contact, phone: '' }).success, true)
  for (const fields of [
    { consent: false }, { website: 'bot' }, { email: 'not-an-email' },
    { phone: 'secret-text' }, { subject: 'Other' }, { message: 'short' },
  ]) assert.equal(contactSchema.safeParse({ ...contact, ...fields }).success, false)
  const request = { ...contact, request_id: crypto.randomUUID(), captcha: 'challenge-response' }
  assert.equal(contactRequestSchema.safeParse(request).success, true)
  assert.equal(contactRequestSchema.safeParse({ ...request, status: 'resolved' }).success, false)
  assert.equal(contactRequestSchema.safeParse({ ...request, captcha: '' }).success, false)
})

test('job validation enforces HTTPS links, slugs and calendar dates', () => {
  assert.equal(careerSchema.safeParse(career).success, true)
  assert.equal(careerSchema.safeParse({ ...career, application_url: '', application_deadline: '' }).success, true)
  for (const fields of [
    { application_url: 'javascript:void(0)' },
    { application_url: 'https://user@example.test' },
    { slug: 'trade--specialist' },
    { application_deadline: '2027-02-31' },
  ]) assert.equal(careerSchema.safeParse({ ...career, ...fields }).success, false)
})

test('careers filters combine keywords, department and employment type', () => {
  assert.deepEqual(filterCareers([listing], '  trade   Dar  ', 'Commercial', 'Full-time'), [listing])
  assert.deepEqual(filterCareers([listing], 'trade', 'Technology', ''), [])
  assert.deepEqual(filterCareers([listing], '', 'Commercial', 'Part-time'), [])
  assert.deepEqual(filterCareers([listing], 'supplier', '', ''), [])
  assert.equal(tanzaniaDate(new Date('2026-12-18T21:00:00Z')), '2026-12-19')
})
