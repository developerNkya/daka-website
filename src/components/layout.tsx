import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, LayoutDashboard, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../config/site'

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return <a href="/" className="brand" aria-label="DaKa World home">
    <img src={inverse ? '/media/daka-world-transparent-white.png' : '/media/daka-world-transparent.png'} alt="DaKa World" width="1937" height="301" />
  </a>
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const [signedIn, setSignedIn] = useState(false)
  useEffect(() => setSignedIn(Boolean(document.querySelector('meta[name="daka-auth"]'))), [])
  return <>{nav.map(({ href, label }) => <NavLink key={href} to={href} end={href === '/'} reloadDocument={['/', '/about', '/contact'].includes(href)} onClick={onNavigate}>{label}</NavLink>)}<a href="/workspace" className={signedIn ? 'dashboard-nav-link' : undefined} onClick={onNavigate}>{signedIn ? <><LayoutDashboard size={17} aria-hidden="true" /> Dashboard</> : 'Sign in'}</a></>
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const active = drawer.current?.querySelector<HTMLAnchorElement>('a[aria-current="page"]')
    const initialLink = active ?? drawer.current?.querySelector<HTMLAnchorElement>('a')
    initialLink?.focus({ preventScroll: true })

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus({ preventScroll: true })
      }
    }
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false)
    }
    const media = window.matchMedia('(min-width: 768px)')
    const closeOnResize = () => { if (media.matches) setOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    media.addEventListener('change', closeOnResize)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      media.removeEventListener('change', closeOnResize)
    }
  }, [open])

  return <div className="mobile-menu" ref={menu}>
    <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
      {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
    </button>
    <div id="mobile-navigation">
      <AnimatePresence initial={false}>
        {open && <m.div key="backdrop" className="mobile-backdrop" aria-hidden="true" onClick={() => setOpen(false)}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />}
        {open && <m.nav key="drawer" ref={drawer} className="mobile-nav" aria-label="Mobile navigation"
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
          transition={{ duration: 0.24, ease: 'easeOut' }}>
          <NavLinks onNavigate={() => setOpen(false)} />
        </m.nav>}
      </AnimatePresence>
    </div>
  </div>
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const overlaysHero = ['/', '/about', '/financial-hub', '/careers', '/contact'].includes(location.pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <header className={`site-header ${overlaysHero ? 'site-header--overlay' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="container header-inner">
      <Logo />
      <nav aria-label="Main navigation" className="desktop-nav"><NavLinks /></nav>
      <MobileMenu key={location.key} />
    </div>
  </header>
}

function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-brand"><Logo /><p>{site.description}</p></div>
        <div className="footer-contact">
          <strong>Get in touch</strong>
          <span>{site.location}</span>
          {site.contactAddress && <span>{site.contactAddress}</span>}
          {site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
          {site.contactPhone && <a href={`tel:${site.contactPhone.replace(/[^+\d]/g, '')}`}>{site.contactPhone}</a>}
          {site.linkedin && <a href={site.linkedin}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DaKa World. All rights reserved.</span>
        <nav aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms and Conditions</Link></nav>
      </div>
    </div>
  </footer>
}

export function Layout({ children }: { children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
  </>
}
