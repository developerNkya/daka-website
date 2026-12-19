import { BriefcaseBusiness, CalendarDays, MapPin, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { employmentTypes, filterCareers, formatDeadline } from '../../shared/careers'
import type { CareerSummary } from '../../shared/careers'
import { Banner, Button, Hero, PhotoCard, Reveal, SectionTitle } from '../components/ui'
import { photos } from '../config/media'
import { getCareers, supabase } from '../lib/backend'

const culture = [
  { title: 'Meaningful work', description: 'Contribute to solutions that create real opportunities and positive impact.', image: photos.work },
  { title: 'Collaboration', description: 'Work with colleagues across disciplines to solve problems together.', image: photos.collaboration },
  { title: 'Growth mindset', description: 'Keep learning, take on new challenges and grow your career with support.', image: photos.growth },
]

type Listings = { status: 'loading' | 'error' } | { status: 'ready'; items: CareerSummary[] }

function Opportunities() {
  const [listings, setListings] = useState<Listings>(supabase ? { status: 'loading' } : { status: 'ready', items: [] })
  const [attempt, setAttempt] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [department, setDepartment] = useState('')
  const [employment, setEmployment] = useState('')

  useEffect(() => {
    if (!supabase) return
    const controller = new AbortController()
    void getCareers(controller.signal).then(
      (items) => { if (!controller.signal.aborted) setListings({ status: 'ready', items }) },
      () => { if (!controller.signal.aborted) setListings({ status: 'error' }) },
    )
    return () => controller.abort()
  }, [attempt])

  const items = listings.status === 'ready' ? listings.items : []
  const departments = Array.from(new Set(items.map((job) => job.department))).sort()
  const visible = filterCareers(items, keyword, department, employment)
  const hasFilters = Boolean(keyword || department || employment)
  const clearFilters = () => { setKeyword(''); setDepartment(''); setEmployment('') }

  return <section className="section section--mint" id="current-opportunities">
    <div className="container">
      <SectionTitle title="Current opportunities" id="opportunities-title">
        <p>Find a role where you can put your skills to work and develop your experience.</p>
      </SectionTitle>
      <div className="career-filters" role="search" aria-labelledby="opportunities-title">
        <label className="search-field"><span className="sr-only">Search opportunities</span><Search size={19} aria-hidden="true" />
          <input type="search" placeholder="Search opportunities" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
        </label>
        <label><span className="sr-only">Department</span><select value={department} onChange={(event) => setDepartment(event.target.value)}>
          <option value="">All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label><span className="sr-only">Employment type</span><select value={employment} onChange={(event) => setEmployment(event.target.value)}>
          <option value="">All employment types</option>{employmentTypes.map((item) => <option key={item}>{item}</option>)}
        </select></label>
      </div>
      {listings.status === 'loading' && <div className="state-panel" role="status"><span className="spinner" /> Loading opportunities…</div>}
      {listings.status === 'error' && <div className="state-panel" role="alert">
        <h3>We couldn’t load opportunities.</h3><p>Please try again in a moment.</p>
        <button className="button button--primary" type="button" onClick={() => { setListings({ status: 'loading' }); setAttempt((value) => value + 1) }}>Try again</button>
      </div>}
      {listings.status === 'ready' && <>
        <span className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'opportunity' : 'opportunities'} found</span>
        {visible.length === 0 ? <div className="state-panel">
          <span className="icon-tile"><BriefcaseBusiness aria-hidden="true" /></span>
          <h3>{items.length ? 'No matching opportunities' : 'No open positions at the moment'}</h3>
          <p>{items.length ? 'Try a different keyword or update your filters.' : 'When a new position opens, you’ll find it listed here.'}</p>
          {hasFilters && <button type="button" className="button button--quiet" onClick={clearFilters}>Clear filters</button>}
        </div> : <div className="career-list" role="list">
          {visible.map((job, index) => <Reveal key={job.id} delay={Math.min(index, 5) * 0.16}><div className="job-row" role="listitem">
            <div><h3>{job.title}</h3><p>{job.department}</p></div>
            <div className="job-row__meta">
              <span><MapPin aria-hidden="true" />{job.location}</span>
              <span><BriefcaseBusiness aria-hidden="true" />{job.employment_type}</span>
              {job.application_deadline && <span><CalendarDays aria-hidden="true" /><time dateTime={job.application_deadline}>{formatDeadline(job.application_deadline)}</time></span>}
            </div>
            <Button to={`/careers/${job.slug}`} icon="right">View details<span className="sr-only"> for {job.title}</span></Button>
          </div></Reveal>)}
        </div>}
      </>}
    </div>
  </section>
}

export default function Careers() {
  return <>
    <Hero variant="careers" title={<>Build the<br /> <em>future with us.</em></>}
      description="Create opportunities that help people, businesses and institutions grow and thrive." image={photos.careers}>
      <Button to="/careers#current-opportunities" icon="down">Explore Opportunities</Button>
    </Hero>
    <section className="section container">
      <SectionTitle title="Why work with DaKa?"><p>Help businesses find new opportunities and solve practical challenges in trade, technology and finance.</p></SectionTitle>
      <div className="grid-three">{culture.map((card, index) => <Reveal key={card.title} delay={index * 0.18}><PhotoCard {...card} /></Reveal>)}</div>
    </section>
    <Opportunities />
    <section className="section section--compact container">
      <Banner title={<>Explore your next <em>opportunity.</em></>} image={photos.careerBanner}
        actions={<Button to="/careers#current-opportunities" icon="right">Explore Opportunities</Button>}>
        See where your skills could help us connect businesses with new markets and opportunities.
      </Banner>
    </section>
  </>
}
