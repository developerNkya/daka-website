import { BriefcaseBusiness, ClipboardList, FileText, Inbox, LogOut, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Logo } from '../../components/layout'
import { supabase } from '../../lib/backend'
import { useAdminAccess } from './auth'
import { CareerManager } from './CareerManager'
import { EnquiryManager } from './EnquiryManager'

type View = 'overview' | 'careers' | 'enquiries'
const links = [
  { id: 'overview', title: 'Overview', icon: ClipboardList },
  { id: 'careers', title: 'Careers', icon: BriefcaseBusiness },
  { id: 'enquiries', title: 'Enquiries', icon: Inbox },
] as const

const metrics = [
  { title: 'Total career opportunities', icon: BriefcaseBusiness, table: 'career_opportunities' },
  { title: 'Published opportunities', icon: FileText, table: 'career_opportunities', status: 'published' },
  { title: 'Draft opportunities', icon: FileText, table: 'career_opportunities', status: 'draft' },
  { title: 'Closed opportunities', icon: FileText, table: 'career_opportunities', status: 'closed' },
  { title: 'New contact enquiries', icon: Inbox, table: 'contact_enquiries', status: 'new' },
] as const

function Overview() {
  const [counts, setCounts] = useState<number[]>()
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const client = supabase
    if (!client) return
    const controller = new AbortController()
    void Promise.all(metrics.map(async (metric) => {
      let query = client.from(metric.table).select('id', { count: 'exact', head: true })
      if ('status' in metric) query = query.eq('status', metric.status)
      const { count, error } = await query.abortSignal(controller.signal)
      if (error) throw error
      return count ?? 0
    })).then(
      (values) => { if (!controller.signal.aborted) setCounts(values) },
      () => { if (!controller.signal.aborted) setError(true) },
    )
    return () => controller.abort()
  }, [attempt])

  return <section>
    <h1>Dashboard overview</h1><p className="admin-lead">Manage career opportunities and contact enquiries.</p>
    {error && <div className="admin-alert" role="alert">Unable to load dashboard totals.
      <button className="text-link" type="button" onClick={() => { setError(false); setAttempt((value) => value + 1) }}>Try again</button>
    </div>}
    <div className="admin-metrics" aria-busy={!counts && !error}>
      {metrics.map(({ title, icon: Icon }, index) => <article className="form-card admin-metric" key={title}>
        <div className="icon-tile"><Icon aria-hidden="true" /></div><strong>{counts?.[index] ?? '—'}</strong><p>{title}</p>
      </article>)}
    </div>
  </section>
}

async function signOut() {
  const result = await supabase?.auth.signOut({ scope: 'local' })
  if (result?.error) throw result.error
}

function Login({ denied = false, unavailable = false }: { denied?: boolean; unavailable?: boolean }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return
    setPending(true)
    setError('')
    const data = new FormData(event.currentTarget)
    try {
      const result = await supabase.auth.signInWithPassword({ email: String(data.get('email')), password: String(data.get('password')) })
      if (result.error) setError('We couldn’t sign you in. Check your email and password.')
    } catch {
      setError('Sign-in is temporarily unavailable.')
    } finally {
      setPending(false)
    }
  }
  return <main className="admin-login">
    <div className="form-card">
      <Logo />
      <h1>Administrator sign in</h1>
      {denied ? <>
        <p className="field-error" role="alert">This account does not have administrator access.</p>
        <button className="button button--quiet" onClick={() => { void signOut().catch(() => setError('Sign-out failed. Please try again.')) }}>Use a different account</button>
      </> : <>
        {unavailable && <p className="form-notice" role="status">Administrator sign-in is currently unavailable.</p>}
        <form onSubmit={submit}>
          <div className="field"><label htmlFor="admin-email">Email address</label><input id="admin-email" name="email" type="email" autoComplete="username" required /></div>
          <div className="field"><label htmlFor="admin-password">Password</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required /></div>
          <button className="button button--primary" disabled={pending || unavailable} type="submit">{pending ? 'Signing in…' : 'Sign in'}</button>
        </form>
      </>}
      {error && <p className="field-error" role="alert">{error}</p>}
      <a href="/" className="text-link">Back to DaKa World</a>
      <a href="/admin/preview" className="text-link">Open local marketplace admin preview</a>
    </div>
  </main>
}

function Dashboard() {
  const [view, setView] = useState<View>('overview')
  const [newCareer, setNewCareer] = useState(false)
  const [error, setError] = useState('')
  return <div className="admin-shell">
    <a className="skip-link" href="#admin-content">Skip to dashboard content</a>
    <header className="admin-header"><Logo /><div className="actions">
      <a href="/admin/preview" className="button button--quiet">Marketplace admin preview</a>
      <button type="button" className="button button--primary" onClick={() => { setView('careers'); setNewCareer(true) }}><Plus size={17} aria-hidden="true" /> New opportunity</button>
      <button type="button" className="button button--quiet" onClick={() => { void signOut().catch(() => setError('Sign-out failed. Please try again.')) }}><LogOut size={16} aria-hidden="true" /> Sign out</button>
    </div></header>
    {error && <p className="admin-alert" role="alert">{error}</p>}
    <div className="admin-layout">
      <nav className="admin-sidebar" aria-label="Dashboard">
        {links.map(({ id, title, icon: Icon }) => <button className={view === id ? 'active' : ''} key={id} type="button"
          aria-current={view === id ? 'page' : undefined} onClick={() => { setNewCareer(false); setView(id) }}><Icon size={19} aria-hidden="true" />{title}</button>)}
      </nav>
      <main className="admin-main" id="admin-content">
        {view === 'overview' && <Overview />}
        {view === 'careers' && <CareerManager creating={newCareer} onCreateChange={setNewCareer} />}
        {view === 'enquiries' && <EnquiryManager />}
      </main>
    </div>
  </div>
}

export default function Admin() {
  const { pathname } = useLocation()
  const access = useAdminAccess()
  if (access === 'checking') return <main className="admin-login"><p role="status">Checking administrator access…</p></main>
  if (pathname === '/admin/login') {
    return access === 'allowed' ? <Navigate to="/admin" replace /> : <Login denied={access === 'denied'} unavailable={access === 'unavailable'} />
  }
  return access === 'allowed' ? <Dashboard /> : <Navigate to="/admin/login" replace />
}
