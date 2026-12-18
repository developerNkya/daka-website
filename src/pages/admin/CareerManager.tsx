import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Eye, Plus } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { careerSchema, employmentTypes, jobStatuses } from '../../../shared/careers'
import type { Career, CareerInput, JobStatus } from '../../../shared/careers'
import { JobDetails } from '../../components/job-details'
import { supabase } from '../../lib/backend'
import { PAGE_SIZE, adminError, useAdminPage } from './admin-data'
import { Pagination } from './Pagination'

const empty: CareerInput = {
  title: '', slug: '', department: '', location: '', employment_type: 'Full-time',
  short_description: '', description: '', responsibilities: '', qualifications: '',
  requirements: '', application_url: '', application_instructions: '', application_deadline: '',
}

const fields = [
  { name: 'title', label: 'Job title', type: 'text', max: 160 },
  { name: 'slug', label: 'URL slug', type: 'text', max: 100 },
  { name: 'department', label: 'Department', type: 'text', max: 160 },
  { name: 'location', label: 'Location', type: 'text', max: 160 },
  { name: 'employment_type', label: 'Employment type', type: 'select' },
  { name: 'application_deadline', label: 'Application deadline (Tanzania time)', type: 'date' },
  { name: 'short_description', label: 'Short description', type: 'textarea', max: 400 },
  { name: 'description', label: 'Job description', type: 'textarea', max: 12000 },
  { name: 'responsibilities', label: 'Responsibilities (one per line)', type: 'textarea', max: 12000 },
  { name: 'qualifications', label: 'Qualifications (one per line)', type: 'textarea', max: 12000 },
  { name: 'requirements', label: 'Requirements (one per line)', type: 'textarea', max: 12000 },
  { name: 'application_url', label: 'Application URL', type: 'url', max: 2048 },
  { name: 'application_instructions', label: 'Application instructions', type: 'textarea', max: 12000 },
] as const

function CareerEditor({ job, onClose, onSaved }: { job?: Career; onClose: () => void; onSaved: () => void }) {
  const [preview, setPreview] = useState<Career | null>(null)
  const [error, setError] = useState('')
  const form = useForm<CareerInput>({
    resolver: zodResolver(careerSchema),
    defaultValues: job ? { ...job, application_url: job.application_url ?? '', application_deadline: job.application_deadline ?? '' } : empty,
  })
  const { register, setValue, getFieldState, handleSubmit, formState: { errors, isSubmitting } } = form
  const title = register('title')

  async function save(values: CareerInput) {
    if (!supabase) return
    setError('')
    const fields = { ...values, application_url: values.application_url || null, application_deadline: values.application_deadline || null }
    try {
      const result = job
        ? await supabase.from('career_opportunities').update(fields).eq('id', job.id).eq('updated_at', job.updated_at).select('id').maybeSingle()
        : await supabase.from('career_opportunities').insert(fields).select('id').single()
      if (result.error) throw result.error
      if (!result.data) {
        setError('This opportunity has changed. Close the editor and reopen the latest version.')
        return
      }
      onSaved()
    } catch (cause) {
      setError(adminError(cause))
    }
  }

  function showPreview(values: CareerInput) {
    const now = new Date().toISOString()
    setPreview({
      ...values, id: job?.id ?? '', status: job?.status ?? 'draft', published_at: job?.published_at ?? null,
      created_at: job?.created_at ?? now, updated_at: job?.updated_at ?? now,
      application_url: values.application_url || null, application_deadline: values.application_deadline || null,
    })
  }

  if (preview) return <section className="admin-preview">
    <button type="button" className="button button--quiet" onClick={() => setPreview(null)}><ArrowLeft size={18} aria-hidden="true" /> Back to editor</button>
    <JobDetails job={preview} preview />
  </section>

  return <section>
    <button type="button" className="button button--quiet admin-back" onClick={onClose}><ArrowLeft size={18} aria-hidden="true" /> All career opportunities</button>
    <h1>{job ? 'Edit opportunity' : 'New opportunity'}</h1>
    <form className="form-card admin-editor" onSubmit={handleSubmit(save)} noValidate>
      <div className="admin-form-grid">{fields.map((field) => {
        const { name, label, type } = field
        const control = {
          id: name,
          'aria-invalid': Boolean(errors[name]),
          'aria-describedby': errors[name] ? `error-${name}` : undefined,
          ...register(name),
        }
        return <div className={`field ${type === 'textarea' ? 'full-row' : ''}`} key={name}>
          <label htmlFor={name}>{label}</label>
          {type === 'select' ? <select {...control}>{employmentTypes.map((item) => <option key={item}>{item}</option>)}</select>
            : type === 'textarea' ? <textarea {...control} rows={name === 'description' ? 6 : 3} maxLength={field.max} />
            : <input {...control} type={type} maxLength={'max' in field ? field.max : undefined}
              onChange={name !== 'title' ? control.onChange : (event) => {
                void title.onChange(event)
                if (!job && !getFieldState('slug').isTouched) {
                  setValue('slug', event.target.value.toLowerCase().normalize('NFKD')
                    .replace(/[^a-z0-9]+/g, '-').slice(0, 100).replace(/^-|-$/g, ''))
                }
              }} />}
          {errors[name] && <p className="field-error" id={`error-${name}`}>{errors[name].message}</p>}
        </div>
      })}</div>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="actions">
        <button className="button button--primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : job ? 'Save changes' : 'Save draft'}</button>
        <button className="button button--quiet" type="button" disabled={isSubmitting}
          onClick={() => { void handleSubmit(showPreview)() }}><Eye size={17} aria-hidden="true" /> Preview</button>
      </div>
    </form>
  </section>
}

const operations: Record<JobStatus, { label: string; to: JobStatus }[]> = {
  draft: [{ label: 'Publish', to: 'published' }, { label: 'Archive', to: 'archived' }],
  published: [{ label: 'Unpublish', to: 'draft' }, { label: 'Close', to: 'closed' }, { label: 'Archive', to: 'archived' }],
  closed: [{ label: 'Publish', to: 'published' }, { label: 'Archive', to: 'archived' }],
  archived: [{ label: 'Restore draft', to: 'draft' }],
}

export function CareerManager({ creating, onCreateChange }: { creating: boolean; onCreateChange: (value: boolean) => void }) {
  const [editing, setEditing] = useState<Career>()
  const [previewing, setPreviewing] = useState<Career>()
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(0)
  const [action, setAction] = useState('')
  const [feedback, setFeedback] = useState<{ error: boolean; text: string }>()
  const load = useCallback(async (signal: AbortSignal) => {
    if (!supabase) throw new Error('Database unavailable')
    let query = supabase.from('career_opportunities').select('*', { count: 'exact' })
    if (status) query = query.eq('status', status)
    const start = page * PAGE_SIZE
    const { data, count, error } = await query.order('created_at', { ascending: false }).order('id')
      .range(start, start + PAGE_SIZE - 1).abortSignal(signal)
    if (error) throw error
    return { rows: data as Career[], count: count ?? 0 }
  }, [page, status])
  const { rows, count, pending, error, refresh } = useAdminPage(load)

  useEffect(() => {
    if (!pending && !error && page > 0 && page * PAGE_SIZE >= count) setPage(Math.max(0, Math.ceil(count / PAGE_SIZE) - 1))
  }, [count, error, page, pending])

  async function mutate(job: Career, next: JobStatus | 'delete') {
    if (!supabase) return
    if (next === 'delete' && !window.confirm(`Permanently delete “${job.title}”?`)) return
    setAction(job.id)
    setFeedback(undefined)
    try {
      const query = next === 'delete'
        ? supabase.from('career_opportunities').delete()
        : supabase.from('career_opportunities').update({ status: next })
      const { data, error } = await query.eq('id', job.id).eq('updated_at', job.updated_at).select('id').maybeSingle()
      if (error) throw error
      setFeedback(data
        ? { error: false, text: next === 'delete' ? 'Opportunity deleted.' : `Opportunity status updated to ${next}.` }
        : { error: true, text: 'This opportunity has changed. Review the latest version and try again.' })
      refresh()
    } catch (cause) {
      setFeedback({ error: true, text: adminError(cause) })
    } finally {
      setAction('')
    }
  }

  const closeEditor = () => { setEditing(undefined); onCreateChange(false) }
  if (creating || editing) return <CareerEditor key={creating ? 'new' : editing?.id} job={creating ? undefined : editing} onClose={closeEditor}
    onSaved={() => { closeEditor(); refresh(); setFeedback({ error: false, text: 'Opportunity saved.' }) }} />
  if (previewing) return <section className="admin-preview">
    <button className="button button--quiet admin-back" type="button" onClick={() => setPreviewing(undefined)}><ArrowLeft size={18} aria-hidden="true" /> All career opportunities</button>
    <JobDetails job={previewing} preview />
  </section>

  return <section>
    <div className="admin-heading"><div><h1>Career opportunities</h1><p className="admin-lead">Create, preview and manage published and draft roles.</p></div>
      <button className="button button--primary" type="button" onClick={() => onCreateChange(true)}><Plus size={18} aria-hidden="true" /> Create opportunity</button></div>
    <div className="admin-filters field"><label htmlFor="job-status">Status</label><select id="job-status" value={status}
      onChange={(event) => { setStatus(event.target.value); setPage(0) }}><option value="">All statuses</option>
      {jobStatuses.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
    </select></div>
    {feedback && <p className={feedback.error ? 'field-error' : 'success-message'} role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
    {pending && <p role="status">Loading opportunities…</p>}
    {error && <p role="alert">Couldn’t load opportunities. <button className="text-link" type="button" onClick={refresh}>Try again</button></p>}
    {!pending && !error && !rows.length && <div className="state-panel"><h2>No opportunities to display</h2><p>Create a new opportunity or choose another status.</p></div>}
    <ul className="admin-list" aria-busy={pending}>{rows.map((job) => <li className="form-card" key={job.id}>
      <div className="admin-list__heading"><div><h2>{job.title}</h2><p>{job.department} · {job.location} · {job.employment_type}</p></div>
        <span className={`status-pill status-pill--${job.status}`}>{job.status}</span></div>
      <div className="actions admin-row-actions">
        <button type="button" className="button button--quiet" disabled={pending || Boolean(action)} onClick={() => setEditing(job)}>Edit</button>
        <button type="button" className="button button--quiet" disabled={pending || Boolean(action)} onClick={() => setPreviewing(job)}>Preview</button>
        {operations[job.status].map(({ label, to }) => <button key={to} type="button" className={`button button--${to === 'published' ? 'primary' : 'quiet'}`}
          disabled={pending || Boolean(action)} onClick={() => { void mutate(job, to) }}>{label}</button>)}
        <button type="button" className="button button--danger" disabled={pending || Boolean(action)} onClick={() => { void mutate(job, 'delete') }}>Delete</button>
      </div>
    </li>)}</ul>
    <Pagination page={page} count={count} pending={pending} setPage={setPage} />
  </section>
}
