import type { Career, CareerSummary } from '../../shared/careers'

export async function getCareers(signal?: AbortSignal): Promise<CareerSummary[]> {
  if (typeof window === 'undefined') return []
  const response = await fetch('/api/careers', { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error('Careers could not be loaded.')
  return response.json()
}

export async function getCareer(slug: string, signal?: AbortSignal): Promise<Career | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100 || typeof window === 'undefined') return null
  const response = await fetch('/api/careers/'+encodeURIComponent(slug), { signal, headers: { Accept: 'application/json' } })
  if (response.status === 404) return null
  if (!response.ok) throw new Error('The career opportunity could not be loaded.')
  return response.json()
}
