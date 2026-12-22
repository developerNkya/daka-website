import { useState, type ReactNode, type FormEvent } from 'react'
import { showToast } from './toast'

export type WorkspaceRecord = {
  id?: string
  title: string
  description: string
  status: string
  fields?: Record<string, string | null>
  image?: string | null
}

export function SaveForm({ action, csrf, children, buttonLabel = 'Save' }: { action: string; csrf: string; children: ReactNode; buttonLabel?: string }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      const response = await fetch(action, {
        method: 'POST', body: data, headers: { Accept: 'application/json', 'X-CSRF-TOKEN': csrf },
      })
      const result = await response.json().catch(() => ({ message: 'Could not save. Please try again.' }))
      if (response.status === 419) throw new Error('Your session expired. Refresh the page and try again.')
      if (!response.ok) {
        throw new Error(Object.values(result.errors ?? {}).flat().join(' ') || result.message || 'Could not save. Please try again.')
      }
      try { sessionStorage.setItem('daka-workspace-message', result.message) } catch { /* Saving succeeded even when browser storage is disabled. */ }
      location.reload()
    } catch (failure) {
      const message = failure instanceof Error ? failure.message : 'Connection unavailable. Please try again.'
      setError(message)
      showToast(message, 'error')
      setBusy(false)
    }
  }
  return <form className="workspace-form" onSubmit={submit}>
    {children}
    {error && <p className="workspace-error" role="alert">{error}</p>}
    <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : buttonLabel}</button>
  </form>
}

function CareerForm({ record, csrf }: { record?: WorkspaceRecord; csrf: string }) {
  const fields = record?.fields ?? {}
  return <SaveForm action={'/workspace/careers'+(record ? '/'+record.id : '')} csrf={csrf}>
    <label>Title<input name="title" defaultValue={record?.title} required maxLength={160} placeholder="e.g. Operations Coordinator" /></label>
    <label>URL slug<input name="slug" defaultValue={fields.slug ?? ''} required maxLength={100} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="operations-coordinator" /></label>
    <label>Department<input name="department" defaultValue={fields.department ?? ''} required maxLength={160} placeholder="e.g. Operations" /></label>
    <label>Location<input name="location" defaultValue={fields.location ?? ''} required maxLength={160} placeholder="e.g. Dar es Salaam" /></label>
    <label>Employment type<select name="employment_type" defaultValue={fields.employment_type ?? 'Full-time'}>
      {['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary', 'Volunteer'].map(value => <option key={value}>{value}</option>)}
    </select></label>
    <label>Short description<textarea name="short_description" defaultValue={fields.short_description ?? ''} required maxLength={400} placeholder="A short summary of the role." /></label>
    <label>Full description<textarea name="description" defaultValue={record?.description} required maxLength={12000} rows={5} placeholder="Describe the role and its purpose." /></label>
    {(['responsibilities', 'qualifications', 'requirements'] as const).map(field => <label key={field}>
      {field[0].toUpperCase()+field.slice(1)} (optional)
      <span className="workspace-field-hint">Enter one item per line. Each line appears as a separate bullet on the vacancy page.</span>
      <textarea name={field} defaultValue={fields[field] ?? ''} maxLength={12000} rows={5} placeholder={'First '+field.slice(0, -1)+'\nSecond '+field.slice(0, -1)} />
    </label>)}
    <label>Application instructions (optional)<textarea name="application_instructions" defaultValue={fields.application_instructions ?? ''} maxLength={12000} rows={4} placeholder="Explain how candidates should apply." /></label>
    <label>Application URL (HTTPS, optional)<input name="application_url" type="url" defaultValue={fields.application_url ?? ''} maxLength={2048} /></label>
    <label>Closing date (optional)<input name="application_deadline" type="date" defaultValue={fields.application_deadline ?? ''} /></label>
    <label>Status<select name="status" defaultValue={record?.status ?? 'draft'}>
      {['draft', 'published', 'closed', 'archived'].map(value => <option key={value}>{value}</option>)}
    </select></label>
  </SaveForm>
}

export function RecordActions({ section, record, admin, csrf, account }: {
  section: string; record?: WorkspaceRecord; admin: boolean; csrf: string
  account: { name: string; email?: string }
}) {
  const [editingCareer, setEditingCareer] = useState(!record)
  const fields = record?.fields ?? {}
  const listing = section === 'my-listings' || section === 'listings'
  const career = section === 'careers' && admin
  const detailFields = Object.entries(fields).filter(([key, value]) => value !== null && value !== '' && (!career || !['responsibilities', 'qualifications', 'requirements', 'application_instructions', 'short_description'].includes(key)))
  return <>
    {career && record && <div className="workspace-view-toggle" role="group" aria-label="Career mode">
      <button type="button" className={!editingCareer ? 'is-active' : ''} aria-pressed={!editingCareer} onClick={() => setEditingCareer(false)}>View</button>
      <button type="button" className={editingCareer ? 'is-active' : ''} aria-pressed={editingCareer} onClick={() => setEditingCareer(true)}>Edit</button>
    </div>}
    {record && (!career || !editingCareer) && <div className="workspace-detail">
      {record.image && <img src={record.image} alt={record.title} />}
      {career && fields.short_description && <p className="workspace-career-summary">{fields.short_description}</p>}
      <section className="workspace-detail-section"><h3>{career ? 'About the role' : 'Description'}</h3><p>{record.description}</p></section>
      {career && (['responsibilities', 'qualifications', 'requirements'] as const).map(key => fields[key] && <section className="workspace-detail-section" key={key}>
        <h3>{key[0].toUpperCase()+key.slice(1)}</h3>
        <ul>{fields[key].split(/\r?\n/).map(line => line.trim().replace(/^[-•]\s*/, '')).filter(Boolean).map((line, index) => <li key={index}>{line}</li>)}</ul>
      </section>)}
      {career && fields.application_instructions && <section className="workspace-detail-section"><h3>How to apply</h3><p>{fields.application_instructions}</p></section>}
      <dl className="workspace-detail-meta">{detailFields.map(([key, value]) => <div key={key}>
        <dt>{key.replaceAll('_', ' ')}</dt><dd>{value}</dd>
      </div>)}</dl>
    </div>}
    {listing && !admin && record && record.status !== 'closed' && <details className="workspace-close-listing">
      <summary>Close this listing</summary>
      <SaveForm action={'/workspace/close-listing/'+record.id} csrf={csrf} buttonLabel="Confirm closure">
        <p>Close a sold or unavailable listing to remove it from public results.</p>
      </SaveForm>
    </details>}
    {career && editingCareer ? <CareerForm record={record} csrf={csrf} /> : listing && !admin ? <SaveForm key={record?.id ?? 'new'} action={`/workspace/listings${record ? '/'+record.id : ''}`} csrf={csrf}>
      <label>Title<input name="title" defaultValue={record?.title} required maxLength={160} placeholder="e.g. Office desk" /></label>
      <label>Description<textarea name="description" defaultValue={record?.description} required maxLength={4000} rows={4} placeholder="Describe the item or service." /></label>
      <div className="workspace-form-pair">
        <label>Category<select name="category" defaultValue={fields.category ?? 'other'}>
          {['property', 'livestock', 'fashion', 'home', 'electronics', 'transport', 'services', 'other'].map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label>Listing type<select name="type" defaultValue={fields.type ?? 'sale'}>
          {['sale', 'rent', 'wanted', 'service'].map(value => <option key={value}>{value}</option>)}
        </select></label>
      </div>
      <label>Location<input name="location" defaultValue={fields.location ?? ''} required maxLength={160} placeholder="e.g. Kinondoni, Dar es Salaam" /></label>
      <label>Price in TSh (optional)<input name="price" type="number" min="0" step="0.01" max="9999999999.99" defaultValue={fields.price ?? ''} /></label>
      <label>Photo (optional, JPG, PNG or WebP, up to 2 MB)<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
      <p>New listings and edits require admin approval before appearing publicly.</p>
    </SaveForm>
    : listing && admin && record ? <SaveForm action={`/workspace/review/${record.id}`} csrf={csrf}>
      <label>Review outcome<select name="status" required defaultValue={['published', 'rejected', 'closed'].includes(record.status) ? record.status : ''}>
        <option value="" disabled>Choose an outcome</option>
        <option value="published">Approve and publish</option><option value="rejected">Reject</option><option value="closed">Close listing</option>
      </select></label>
      <label>Review note<textarea name="review_note" maxLength={1000} defaultValue={fields.review_note ?? ''} /></label>
    </SaveForm>
    : section === 'enquiries' && !record ? <SaveForm action="/api/enquiries" csrf={csrf}>
      <label>Name<input name="name" defaultValue={account.name} required maxLength={100} placeholder="e.g. Amina Mwakasanga" /></label>
      <label>Email<input name="email" type="email" defaultValue={account.email} required maxLength={254} placeholder="e.g. amina@example.com" /></label>
      <label>Phone (optional)<input name="phone" maxLength={30} placeholder="e.g. +255 700 000 000" /></label>
      <label>Subject<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option>{['General Enquiries', 'Business Partnerships', 'Financial Hub', 'Careers', 'Technology Solutions', 'Procurement & Supply Chains', 'International Trade', 'Bond Opportunities', 'Marketplace Listing'].map(subject => <option key={subject} value={subject}>{subject}</option>)}</select></label>
      <label>Message<textarea name="message" required maxLength={4000} rows={5} placeholder="Briefly describe what you need." /></label>
    </SaveForm>
    : section === 'enquiries' && admin && record ? <SaveForm action={`/workspace/reply/${record.id}`} csrf={csrf}>
      <label>Reply<textarea name="admin_reply" required maxLength={4000} rows={5} defaultValue={fields.admin_reply ?? ''} /></label>
      <label>Status<select name="status" defaultValue={record.status === 'closed' ? 'closed' : 'replied'}><option value="replied">Replied</option><option value="closed">Closed</option></select></label>
      <p>The customer can read this reply in their enquiry history.</p>
    </SaveForm>
    : section === 'accounts' && record ? <SaveForm action={`/workspace/account/${record.id}`} csrf={csrf}>
      <label>Account status<select name="status" defaultValue={record.status}><option value="active">Active</option><option value="suspended">Suspended</option></select></label>
    </SaveForm> : null}
  </>
}
