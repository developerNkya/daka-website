import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Building2, Eye, EyeOff, FileText, Home, Layers, LockKeyhole, Mail, Menu, Search, UserRound, X } from 'lucide-react'
import { createRoot } from 'react-dom/client'
import { SaveForm, RecordActions, type WorkspaceRecord } from './workspace-actions'
import { showToast } from './toast'
import homepageLogo from './assets/logo.png'
import './public.css'
import './workspace.css'

type Account = { id: string; role: string; name: string; organisation: string; email?: string }
type Section = { id: string; title: string; records: WorkspaceRecord[] }
type Preview = { csrf: string } & (
  | { roles: Record<string, string>; register: boolean; error?: string }
  | { account: Account; sections: Section[] }
)

const icons = {
  'my-listings': Layers, enquiries: Mail, listings: Layers, accounts: Building2, careers: FileText,
}

function SectionIcon({ id }: { id: string }) {
  const Icon = icons[id as keyof typeof icons] ?? FileText
  return <Icon size={19} aria-hidden="true" />
}

const customerDescription = 'Manage your listings, enquiries, and profile in one place.'

const RecordContext = createContext<(section: Section, record?: WorkspaceRecord) => void>(() => {})

function RecordPanel({ section, limit, title = section.title }: { section: Section; limit?: number; title?: string }) {
  const open = useContext(RecordContext)
  const records = section.records.slice(0, limit)
  const labels = section.id === 'accounts' ? ['Name', 'Email', 'Role']
    : section.id === 'careers' ? ['Role', 'Department', 'Location']
    : section.id === 'enquiries' ? ['Subject', 'Message', 'From']
    : ['Listing', 'Description', 'Category']
  const cells = (record: WorkspaceRecord) => section.id === 'careers'
    ? [record.title, record.fields?.department, record.fields?.location]
    : section.id === 'accounts' ? [record.title, record.description, record.fields?.role]
    : section.id === 'enquiries' ? [record.title, record.description, record.fields?.name]
    : [record.title, record.description, record.fields?.category]
  return <section className="workspace-panel workspace-record-panel" aria-label={section.title}>
    <div className="workspace-panel-heading">
      <div className="workspace-record-heading"><span className="workspace-icon"><SectionIcon id={section.id} /></span><h2>{title}</h2></div>
      {limit && <a href={`#${section.id}`}>View all <ArrowRight size={16} aria-hidden="true" /></a>}
    </div>
    {records.length ? <div className="workspace-table-scroll" role="region" aria-label={`${section.title} table`} tabIndex={0}><table className="workspace-table">
      <thead><tr><th scope="col">No.</th><th scope="col">{labels[0]}</th><th scope="col">{labels[1]}</th><th scope="col">{labels[2]}</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead>
      <tbody>{records.map((record, index) => <tr key={record.id ?? record.title}>
        <td>{index + 1}</td>
        {cells(record).map((value, cell) => <td key={cell} className={cell === 1 ? 'workspace-table-description' : undefined}><span className="workspace-cell-truncate" title={value || undefined}>{cell === 0 ? <strong>{value}</strong> : value || '—'}</span></td>)}
        <td><span className={`workspace-status${/pending|awaiting|review|draft/i.test(record.status) ? ' workspace-status--pending' : ''}`}>{record.status}</span></td>
        <td><button className="workspace-record-link" type="button" aria-label={`View ${record.title}`} title={`View ${record.title}`} onClick={() => open(section, record)}><Eye size={18} aria-hidden="true" /></button></td>
      </tr>)}</tbody>
    </table></div> : <p>No records yet.</p>}
  </section>
}

function Brand() {
  return <a className="brand" href="/"><img src="/media/daka-world-transparent.png" alt="DaKa World" width="900" height="140" /></a>
}

function Dashboard({ account, sections, csrf }: { account: Account; sections: Section[]; csrf: string }) {
  const [detail, setDetail] = useState<{ section: Section; record?: WorkspaceRecord }>()
  const detailDialog = useRef<HTMLDialogElement>(null)
  const [notice] = useState(() => {
    const message = sessionStorage.getItem('daka-workspace-message') ?? ''
    sessionStorage.removeItem('daka-workspace-message')
    return message
  })
  useEffect(() => { if (notice) showToast(notice) }, [notice])
  const open = (section: Section, record?: WorkspaceRecord) => {
    setDetail({ section, record })
    detailDialog.current?.showModal()
  }
  const [tab, setTab] = useState(() => location.hash.slice(1))
  const [query, setQuery] = useState('')
  const drawer = useRef<HTMLDialogElement>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  useEffect(() => {
    const sync = () => { setTab(location.hash.slice(1)); setQuery('') }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const section = sections.find(item => item.id === tab)
  const profile = tab === 'profile'
  const term = query.trim().toLowerCase()
  const matches = (item: Section) => ({
    ...item,
    records: item.records.filter(record => [record.title, record.description, record.status].some(value => value.toLowerCase().includes(term))),
  })
  const results = (section ? [section] : sections).map(matches).filter(item => item.records.length)
  const overviewTitle = account.role === 'Individual' ? `Welcome back, ${account.name.split(' ')[0]}.`
    : account.role === 'Administrator' ? 'Platform administration' : `${account.role} workspace`
  const title = section?.title ?? (profile ? 'Profile' : overviewTitle)
  const initials = account.name.split(/\s+/).slice(0, 2).map(name => name[0]).join('')

  const navigation = <>
      <nav aria-label="Workspace" onClick={event => {
        if ((event.target as Element).closest('a')) drawer.current?.close()
      }}>
        <a href="#overview" onClick={() => setQuery('')} aria-current={!section && !profile ? 'page' : undefined}><Home size={19} aria-hidden="true" /> Overview</a>
        {sections.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setQuery('')} aria-current={section === item ? 'page' : undefined}><SectionIcon id={item.id} /> {item.title}</a>)}
        <a href="#profile" onClick={() => setQuery('')} aria-current={profile ? 'page' : undefined}><UserRound size={19} aria-hidden="true" /> Profile</a>
      </nav>
      <a className="workspace-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Public website</a>
      <form action="/workspace/sign-out" method="post">
        <input type="hidden" name="_token" value={csrf} />
        <button className="btn btn-outline workspace-sign-out">Sign out</button>
      </form>
  </>

  return <RecordContext.Provider value={open}>
  <header className="site-header">
    <div className="nav-shell workspace-nav">
      <button type="button" className="workspace-menu-button workspace-menu-toggle" aria-label="Open workspace menu"
        aria-controls="workspace-drawer" aria-expanded={drawerOpen} onClick={() => { drawer.current?.showModal(); setDrawerOpen(true) }}>
        <Menu size={22} aria-hidden="true" />
      </button>
      <Brand />
      <label className="workspace-search"><Search size={18} aria-hidden="true" />
        <input aria-label="Search workspace records" type="search" placeholder="Search workspace records" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <a href="#profile" className="workspace-user"><span aria-hidden="true">{initials}</span><strong>{account.name}</strong></a>
    </div>
  </header>
  <div className="workspace-layout">
    <aside className="workspace-sidebar workspace-sidebar--desktop">{navigation}</aside>
    <dialog ref={drawer} id="workspace-drawer" className="workspace-sidebar workspace-drawer" aria-labelledby="workspace-drawer-title"
      onClose={() => setDrawerOpen(false)} onClick={event => { if (event.target === event.currentTarget) drawer.current?.close() }}>
      <div className="workspace-drawer-content">
        <div className="workspace-drawer-heading">
          <h2 id="workspace-drawer-title">Workspace</h2>
          <button type="button" className="workspace-menu-button" aria-label="Close workspace menu" onClick={() => drawer.current?.close()}><X size={22} aria-hidden="true" /></button>
        </div>
        {navigation}
      </div>
    </dialog>
    <main className="workspace-main">
      <header className="workspace-heading"><h1>{term ? 'Search results' : title}</h1>
        <p>{term ? `Results for “${query.trim()}”` : !section && !profile ? (account.role === 'Administrator' ? 'Manage accounts, listings, and enquiries.' : customerDescription) : account.organisation || account.name}</p>
      </header>
      {section && ['my-listings', 'enquiries', 'careers'].includes(section.id) && <div className="workspace-toolbar">
        <button className="btn btn-primary" onClick={() => open(section)}>{section.id === 'enquiries' ? 'New enquiry' : section.id === 'careers' ? 'New career' : 'New listing'}</button>
      </div>}
      {term ? <div className="workspace-panels">{results.length ? results.map(item => <RecordPanel key={item.id} section={item} />) : <p role="status">No matching records.</p>}</div>
      : section ? <RecordPanel section={section} />
      : profile ? <div className="workspace-panel">
        <h2 className="workspace-profile-title">Your profile</h2>
        <p>{account.email} · {account.role}</p>
        <SaveForm action="/workspace/profile" csrf={csrf}>
          <label>Name<input name="name" defaultValue={account.name} required maxLength={100} /></label>
          <label>Organisation (optional)<input name="organisation" defaultValue={account.organisation} maxLength={120} /></label>
        </SaveForm>
      </div> : <>
        {account.role !== 'Administrator' && <a href="/local" className="workspace-city"><strong>Explore the Local Marketplace</strong><ArrowRight size={20} aria-hidden="true" /></a>}
        <div className="workspace-stats">
          {sections.map(item => <a key={item.id} href={`#${item.id}`}><span className="workspace-icon"><SectionIcon id={item.id} /></span><span>{item.title}<strong>{item.records.length}</strong></span></a>)}
        </div>
        <div className="workspace-panels">{sections.filter(item => item.records.length).map(item => <RecordPanel key={item.id} section={item} limit={3} />)}</div>
      </>}
    </main>
  </div>
  <dialog ref={detailDialog} className="workspace-detail-dialog" aria-labelledby="workspace-detail-title" onClick={event => { if (event.target === event.currentTarget) detailDialog.current?.close() }}>
    <div className="workspace-detail-header">
      <h2 id="workspace-detail-title">{detail?.record?.title ?? (detail?.section.id === 'enquiries' ? 'New enquiry' : detail?.section.id === 'careers' ? 'New career' : 'New listing')}</h2>
      <button type="button" className="workspace-menu-button" aria-label="Close details" onClick={() => detailDialog.current?.close()}><X size={22} /></button>
    </div>
    {detail && <RecordActions key={detail.section.id+':'+(detail.record?.id ?? detail.record?.title ?? 'new')} section={detail.section.id} record={detail.record}
      admin={account.role === 'Administrator'} csrf={csrf} account={account} />}
  </dialog>
  </RecordContext.Provider>
}

function AccountEntry({ roles, register, error, csrf }: Extract<Preview, { roles: Record<string, string> }>) {
  const [visible, setVisible] = useState(false)
  const [business, setBusiness] = useState(false)
  useEffect(() => { if (error) showToast(error, 'error') }, [error])
  return <main className={`workspace-access${register ? ' workspace-access--register' : ''}`}>
    <div className="workspace-intro">
      <img className="workspace-auth-photo" src={register ? '/media/collaboration.webp' : '/media/dar-skyline-hd.jpg'} alt="" fetchPriority="high" />
      <a className="workspace-auth-brand" href="/"><img src={homepageLogo} alt="DaKa World" width="900" height="140" /></a>
    </div>
    <div className="workspace-auth">
      <a className="workspace-auth-back" href="/"><ArrowLeft size={17} aria-hidden="true" /> Back to website</a>
      <h1>{register ? 'Create your account.' : 'Sign in'}</h1>
      <p>{register ? 'Join the DaKa World workspace.' : 'Access your DaKa World workspace.'}</p>
      {error && <p className="workspace-error" role="alert">{error}</p>}
      <form className="workspace-form" action={register ? '/workspace/register' : '/workspace/sign-in'} method="post">
        <input type="hidden" name="_token" value={csrf} />
        {register && <>
          <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <fieldset className="workspace-account-type">
            <legend>Account type</legend>
            <label><input type="radio" name="account_type" checked={!business} onChange={() => setBusiness(false)} /><UserRound size={18} aria-hidden="true" /> Individual</label>
            <label><input type="radio" name="account_type" checked={business} onChange={() => setBusiness(true)} /><Building2 size={18} aria-hidden="true" /> Business or organisation</label>
          </fieldset>
          {business ? <>
            <label>Organisation (optional)<input name="organisation" autoComplete="organization" maxLength={120} /></label>
            <label>Workspace role<select name="role">{Object.entries(roles).filter(([role]) => role !== 'individual').map(([role, label]) => <option key={role} value={role}>{label}</option>)}</select></label>
          </> : <input type="hidden" name="role" value="individual" />}
        </>}
        <label>Email
          <span className="workspace-field-icon"><Mail size={18} aria-hidden="true" /><input type="email" name="email" placeholder="Enter your email" autoComplete="email" required maxLength={254} /></span>
        </label>
        <label htmlFor="workspace-password">Password</label>
        <div className="workspace-password workspace-field-icon">
          <LockKeyhole size={18} aria-hidden="true" />
          <input id="workspace-password" type={visible ? 'text' : 'password'} name="password" placeholder="Enter your password" autoComplete={register ? 'new-password' : 'current-password'} required minLength={register ? 12 : undefined} maxLength={72} />
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={20} /> : <Eye size={20} />}</button>
        </div>
        {register && <label>Confirm password<input type="password" name="password_confirmation" autoComplete="new-password" required minLength={12} maxLength={72} /></label>}
        <button className="btn btn-primary">{register ? 'Create account' : 'Sign in'}</button>
      </form>
      <p className="workspace-mode"><a href={register ? '/workspace' : '/workspace?mode=register'}>{register ? 'Already have an account? Sign in' : 'Create an account'}</a></p>

    </div>
  </main>
}

const root = document.getElementById('root')
const payload = document.getElementById('workspace-data')
if (root && payload?.textContent) {
  const data = JSON.parse(payload.textContent) as Preview
  createRoot(root).render('account' in data ? <Dashboard {...data} /> : <AccountEntry {...data} />)
}
