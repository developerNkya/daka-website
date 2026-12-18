import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react'
import { formatDeadline } from '../../shared/careers'
import type { Career } from '../../shared/careers'
import { httpsUrl } from '../config/site'
import { Button } from './ui'

export function JobDetails({ job, preview = false }: { job: Career; preview?: boolean }) {
  const application = httpsUrl(job.application_url ?? undefined)
  return <>
    <section className="job-hero">
      <div className="container">
        {preview ? <span className="future-label">Administrator preview</span> : <Button variant="outline" to="/careers#current-opportunities">All opportunities</Button>}
        <p>{job.department}</p>
        <h1>{job.title}</h1>
        <div className="job-row__meta">
          <span><MapPin aria-hidden="true" />{job.location}</span>
          <span><BriefcaseBusiness aria-hidden="true" />{job.employment_type}</span>
          {job.application_deadline && <span><CalendarDays aria-hidden="true" /> Apply by <time dateTime={job.application_deadline}>{formatDeadline(job.application_deadline)}</time></span>}
        </div>
      </div>
    </section>
    <div className="container section job-detail">
      <article>
        <h2>About the role</h2><p>{job.description}</p>
        {([
          ['Responsibilities', job.responsibilities],
          ['Qualifications', job.qualifications],
          ['Requirements', job.requirements],
        ] as const).map(([title, content]) => content && <section key={title} className="job-detail__section"><h2>{title}</h2>
          <ul>{content.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => <li key={index}>{line.replace(/^\s*[-•]\s+/, '')}</li>)}</ul>
        </section>)}
      </article>
      <aside className="form-card apply-card">
        <h2>How to apply</h2>
        {job.application_deadline && <p>Applications close on <time dateTime={job.application_deadline}>{formatDeadline(job.application_deadline)}</time>.</p>}
        {job.application_instructions && <p className="preserve-lines">{job.application_instructions}</p>}
        {application && (preview
          ? <p>Application link: {application}</p>
          : <Button to={application} icon="external">Apply Now</Button>)}
        {!application && !job.application_instructions && <p>Application instructions will be available here when confirmed.</p>}
      </aside>
    </div>
  </>
}
