import { createClient } from '@supabase/supabase-js'
import { tanzaniaDate } from '../../shared/careers'
import type { Career, CareerSummary } from '../../shared/careers'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
export const supabase = url && key ? createClient(url, key, {
  auth: { persistSession: typeof window !== 'undefined', autoRefreshToken: typeof window !== 'undefined' },
}) : null

export async function getCareers(signal?: AbortSignal): Promise<CareerSummary[]> {
  if (!supabase) return []
  const client = supabase
  const result: CareerSummary[] = []
  const pageSize = 100
  for (let offset = 0; ; offset += pageSize) {
    const request = client.from('career_opportunities')
      .select('id,title,slug,department,location,employment_type,short_description,application_deadline')
      .eq('status', 'published').lte('published_at', new Date().toISOString())
      .or(`application_deadline.is.null,application_deadline.gte.${tanzaniaDate()}`)
      .order('published_at', { ascending: false }).order('id').range(offset, offset + pageSize - 1)
    const { data, error } = await (signal ? request.abortSignal(signal) : request)
    if (error) throw error
    result.push(...data as CareerSummary[])
    if (data.length < pageSize) return result
  }
}

export async function getCareer(slug: string, signal?: AbortSignal): Promise<Career | null> {
  if (!supabase || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) return null
  const request = supabase.from('career_opportunities').select('*')
    .eq('slug', slug).eq('status', 'published').lte('published_at', new Date().toISOString())
    .or(`application_deadline.is.null,application_deadline.gte.${tanzaniaDate()}`)
  const { data, error } = await (signal ? request.abortSignal(signal) : request).maybeSingle()
  if (error) throw error
  return data as Career | null
}
