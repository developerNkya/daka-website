import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ClipboardList, LayoutDashboard, Store } from 'lucide-react'
import { previewRepository as repository } from './repository.js'
import './admin.css'

const sections = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Listings', icon: Store },
  { name: 'Enquiries', icon: ClipboardList },
]
const listingTypes = { sale: 'For sale', rent: 'For rent', wanted: 'Looking for', service: 'Services' }
const validTabs = Object.fromEntries(sections.map(({ name }) => [name.toLowerCase(), name]))
const currentTab = () => Object.hasOwn(validTabs, location.hash.slice(1)) ? validTabs[location.hash.slice(1)] : 'Overview'
const money = new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 })

function Admin() {
  const [tab, setTab] = useState(currentTab)
  const [listings, setListings] = useState(repository.listings)
  const [enquiries, setEnquiries] = useState(repository.enquiries)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const refresh = () => { setListings(repository.listings()); setEnquiries(repository.enquiries()) }
    const navigate = () => { setTab(currentTab()); setQuery(''); setStatusFilter(''); setError('') }
    window.addEventListener('storage', refresh)
    window.addEventListener('hashchange', navigate)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('hashchange', navigate)
    }
  }, [])

  const isListing = tab === 'Listings'
  const getStatus = record => record.status || (isListing ? 'pending' : 'new')
  const statuses = isListing ? ['pending', 'reviewed', 'hidden'] : ['new', 'reviewed', 'archived']
  const records = (isListing ? listings : enquiries).filter(record => {
    const searchable = isListing ? [record.title, record.area, record.desc] : [record.service, record.brief]
    return (!statusFilter || getStatus(record) === statusFilter)
      && searchable.some(value => String(value || '').toLowerCase().includes(query.trim().toLowerCase()))
  })

  function changeStatus(id, status) {
    try {
      if (isListing) setListings(repository.setListingStatus(id, status))
      else setEnquiries(repository.setEnquiryStatus(id, status))
      setError('')
    } catch {
      setError('The change could not be saved. Check that browser storage is available.')
    }
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/admin">DaKa World <span>ADMIN PREVIEW</span></a>
        <nav aria-label="Admin navigation">
          {sections.map(({ name, icon: Icon }) => (
            <a key={name} href={`#${name.toLowerCase()}`} aria-current={tab === name ? 'page' : undefined}>
              <Icon size={18} /> {name}
            </a>
          ))}
        </nav>
        <a className="admin-public-link" href="/">Public website <ArrowUpRight size={16} /></a>
      </aside>
      <main className="admin-main">
        <header><h1>{tab}</h1><p>Changes in this preview are saved in this browser.</p></header>
        {tab === 'Overview' ? (
          <div className="admin-stats">
            <a href="#listings"><Store size={20} /><strong>{listings.length}</strong><span>Saved listings</span></a>
            <a href="#enquiries"><ClipboardList size={20} /><strong>{enquiries.length}</strong><span>Saved enquiries</span></a>
          </div>
        ) : (
          <section className="admin-panel" aria-label={tab}>
            <div className="admin-filters">
              <label>Search {tab.toLowerCase()}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
              <label>Status<select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
                <option value="">All statuses</option>
                {statuses.map(status => <option key={status}>{status}</option>)}
              </select></label>
            </div>
            {error && <p role="alert">{error}</p>}
            {records.length ? records.map(record => (
              <article className="admin-record" key={record.id}>
                <div>
                  <h2>{isListing ? record.title : record.service}</h2>
                  {isListing && <p>{[listingTypes[record.type], record.area, record.price != null ? money.format(record.price) : null].filter(Boolean).join(' · ')}</p>}
                  <details>
                    <summary>{isListing ? 'View listing details' : 'Read enquiry brief'}</summary>
                    {isListing && /^data:image\/(jpeg|png|webp);base64,/i.test(record.photo || '') && <img className="admin-listing-photo" src={record.photo} alt="" />}
                    <p className="admin-record-detail">{isListing ? record.desc : record.brief}</p>
                  </details>
                </div>
                <label>Status<select value={getStatus(record)} onChange={event => changeStatus(record.id, event.target.value)}>
                  {statuses.map(status => <option key={status}>{status}</option>)}
                </select></label>
              </article>
            )) : <p className="admin-empty">{query || statusFilter ? 'No records match these filters.' : isListing ? 'Create a listing preview in the local marketplace to see it here.' : 'Prepare an enquiry brief on the website and choose to save it to this preview.'}</p>}
          </section>
        )}
      </main>
    </div>
  )
}

document.title = 'DaKa World | Admin Preview'
createRoot(document.querySelector('#root')).render(<Admin />)
