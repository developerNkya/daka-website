import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { Career } from '../../shared/careers'
import { JobDetails } from '../components/job-details'
import { Button } from '../components/ui'
import { getCareer } from '../lib/backend'
import { updateMetadata, careerMetadata } from '../lib/seo'

export type CareerData = Career | null | 'unavailable'

export default function CareerDetails({ initialCareer, initialPath }: { initialCareer?: CareerData; initialPath?: string }) {
  const { slug = '' } = useParams()
  const [result, setResult] = useState<{ slug: string; data: CareerData } | undefined>(
    initialPath === `/careers/${slug}` && initialCareer !== undefined ? { slug, data: initialCareer } : undefined,
  )
  const [attempt, setAttempt] = useState(0)
  const job = result?.slug === slug ? result.data : undefined

  useEffect(() => {
    if (job !== undefined) return
    const controller = new AbortController()
    void getCareer(slug, controller.signal).then(
      (data) => { if (!controller.signal.aborted) setResult({ slug, data }) },
      () => { if (!controller.signal.aborted) setResult({ slug, data: 'unavailable' }) },
    )
    return () => controller.abort()
  }, [slug, attempt, job])

  useEffect(() => { updateMetadata(careerMetadata(slug, job)) }, [slug, job])

  if (job && job !== 'unavailable') return <JobDetails job={job} />
  if (job === undefined) return <div className="container section" role="status">Loading opportunity…</div>
  return <section className="container section simple-page">
    <h1>{job === 'unavailable' ? 'Opportunity temporarily unavailable' : 'Opportunity unavailable'}</h1>
    <p>{job === 'unavailable' ? 'We couldn’t load this opportunity. Please try again.' : 'This opportunity may have closed or moved.'}</p>
    <div className="actions">
      <Button to="/careers#current-opportunities">View current opportunities</Button>
      {job === 'unavailable' && <button className="button button--quiet" type="button" onClick={() => { setResult(undefined); setAttempt((value) => value + 1) }}>Try again</button>}
    </div>
  </section>
}
