import { useState, type ReactNode, type FormEvent } from 'react'

export type WorkspaceRecord = {
  id?: string
  title: string
  description: string
  status: string
  fields?: Record<string, string | null>
  image?: string | null
}

export function SaveForm({ action, csrf, children }: { action: string; csrf: string; children: ReactNode }) {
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
      setError(failure instanceof Error ? failure.message : 'Connection unavailable. Please try again.')
      setBusy(false)
    }
  }
  return <form className="workspace-form" onSubmit={submit}>
    {children}
    {error && <p className="workspace-error" role="alert">{error}</p>}
    <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
  </form>
}

export function RecordActions({ section, record, admin, csrf, sample, account }: {
  section: string; record?: WorkspaceRecord; admin: boolean; csrf: string; sample: boolean
  account: { name: string; email?: string }
}) {
  const fields = record?.fields ?? {}
  const listing = section === 'my-listings' || section === 'listings'
  return <>
    {record && <div className="workspace-detail">
      {record.image && <img src={record.image} alt={record.title} />}
      <p>{record.description}</p>
      <dl>{Object.entries(fields).filter(([, value]) => value !== null && value !== '').map(([key, value]) => <div key={key}>
        <dt>{key.replaceAll('_', ' ')}</dt><dd>{value}</dd>
      </div>)}</dl>
    </div>}
    {sample ? <p className="workspace-notice">This is a sample record. Sign in with a registered account to save changes.</p>
    : listing && !admin ? <SaveForm key={record?.id ?? 'new'} action={`/workspace/listings${record ? '/'+record.id : ''}`} csrf={csrf}>
      <label>Title<input name="title" defaultValue={record?.title} required maxLength={160} /></label>
      <label>Description<textarea name="description" defaultValue={record?.description} required maxLength={4000} rows={4} /></label>
      <div className="workspace-form-pair">
        <label>Category<select name="category" defaultValue={fields.category ?? 'other'}>
          {['property', 'livestock', 'fashion', 'home', 'electronics', 'transport', 'services', 'other'].map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label>Listing type<select name="type" defaultValue={fields.type ?? 'sale'}>
          {['sale', 'rent', 'wanted', 'service'].map(value => <option key={value}>{value}</option>)}
        </select></label>
      </div>
      <label>Location<input name="location" defaultValue={fields.location ?? ''} required maxLength={160} /></label>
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
      <label>Name<input name="name" defaultValue={account.name} required maxLength={100} /></label>
      <label>Email<input name="email" type="email" defaultValue={account.email} required maxLength={254} /></label>
      <label>Phone (optional)<input name="phone" maxLength={30} /></label>
      <label>Subject<input name="subject" required maxLength={160} /></label>
      <label>Message<textarea name="message" required maxLength={4000} rows={5} /></label>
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
