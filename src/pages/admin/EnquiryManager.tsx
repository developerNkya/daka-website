import { useCallback, useState } from 'react'
import { subjects } from '../../../supabase/functions/_shared/contact'
import { supabase } from '../../lib/backend'
import { PAGE_SIZE, adminError, useAdminPage } from './admin-data'
import { Pagination } from './Pagination'

type Status = 'new' | 'read' | 'resolved'
interface Enquiry {
  id: string
  full_name: string
  email: string
  phone: string | null
  subject: string
  message: string
  consent: boolean
  status: Status
  created_at: string
  updated_at: string
}

export function EnquiryManager() {
  const [keyword, setKeyword] = useState('')
  const [subject, setSubject] = useState('')
  const [page, setPage] = useState(0)
  const [action, setAction] = useState('')
  const [feedback, setFeedback] = useState<{ error: boolean; text: string }>()
  const load = useCallback(async (signal: AbortSignal) => {
    if (!supabase) throw new Error('Database unavailable')
    let query = supabase.from('contact_enquiries').select('*', { count: 'exact' })
    if (subject) query = query.eq('subject', subject)
    const match = keyword.replace(/[^\p{L}\p{N}@._+ -]+/gu, ' ').trim().slice(0, 150).replaceAll('_', '\\_')
    if (match) query = query.or(['full_name', 'email', 'message'].map((column) => `${column}.ilike."%${match.replaceAll('\\', '\\\\')}%"`).join(','))
    const start = page * PAGE_SIZE
    const { data, count, error } = await query.order('created_at', { ascending: false }).order('id')
      .range(start, start + PAGE_SIZE - 1).abortSignal(signal)
    if (error) throw error
    return { rows: data as Enquiry[], count: count ?? 0 }
  }, [keyword, page, subject])
  const { rows, count, pending, error, refresh } = useAdminPage(load)

  async function update(enquiry: Enquiry, status: Status) {
    if (!supabase) return
    setAction(enquiry.id)
    setFeedback(undefined)
    try {
      const { error, data } = await supabase.from('contact_enquiries').update({ status })
        .eq('id', enquiry.id).eq('updated_at', enquiry.updated_at).select('id').maybeSingle()
      if (error) throw error
      setFeedback(data ? { error: false, text: `Enquiry marked as ${status}.` }
        : { error: true, text: 'This enquiry has changed. Review the latest version and try again.' })
      refresh()
    } catch (cause) {
      setFeedback({ error: true, text: adminError(cause) })
    } finally {
      setAction('')
    }
  }

  return <section>
    <h1>Contact enquiries</h1><p className="admin-lead">Read incoming messages, filter by subject and track their status.</p>
    <div className="admin-filters admin-filters--wide">
      <div className="field"><label htmlFor="enquiry-search">Search enquiries</label>
        <input id="enquiry-search" type="search" placeholder="Name, email or message" value={keyword} onChange={(event) => { setKeyword(event.target.value); setPage(0) }} /></div>
      <div className="field"><label htmlFor="enquiry-subject">Enquiry type</label><select id="enquiry-subject" value={subject}
        onChange={(event) => { setSubject(event.target.value); setPage(0) }}><option value="">All enquiry types</option>
        {subjects.map((item) => <option key={item}>{item}</option>)}</select></div>
    </div>
    {feedback && <p className={feedback.error ? 'field-error' : 'success-message'} role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
    {pending && <p role="status">Loading enquiries…</p>}
    {error && <p role="alert">Couldn’t load enquiries. <button className="text-link" type="button" onClick={refresh}>Try again</button></p>}
    {!pending && !error && !rows.length && <div className="state-panel"><h2>No enquiries found</h2><p>Enquiries that match your search will be listed here.</p></div>}
    <ul className="admin-list" aria-busy={pending}>{rows.map((enquiry) => <li className="form-card" key={enquiry.id}>
      <details>
        <summary><span><strong>{enquiry.subject}</strong><small>{enquiry.full_name} · <time dateTime={enquiry.created_at}>{new Date(enquiry.created_at).toLocaleDateString('en-TZ')}</time></small></span><span className={`status-pill status-pill--${enquiry.status}`}>{enquiry.status}</span></summary>
        <div className="enquiry-detail">
          <dl><div><dt>Email</dt><dd><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd></div>
            {enquiry.phone && <div><dt>Telephone</dt><dd>{enquiry.phone}</dd></div>}
            <div><dt>Privacy consent</dt><dd>{enquiry.consent ? 'Given' : 'Missing'}</dd></div></dl>
          <p className="preserve-lines">{enquiry.message}</p>
          <div className="actions admin-row-actions">
            {enquiry.status === 'new' && <button type="button" className="button button--quiet" disabled={pending || Boolean(action)} onClick={() => { void update(enquiry, 'read') }}>Mark as read</button>}
            {enquiry.status !== 'resolved' && <button type="button" className="button button--primary" disabled={pending || Boolean(action)} onClick={() => { void update(enquiry, 'resolved') }}>Mark as resolved</button>}
          </div>
        </div>
      </details>
    </li>)}</ul>
    <Pagination page={page} count={count} pending={pending} setPage={setPage} />
  </section>
}
