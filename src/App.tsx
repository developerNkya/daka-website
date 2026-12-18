import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef } from 'react'
import type { ComponentType } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Layout } from './components/layout'
import { MotionProvider } from './components/ui'
import { pageMetadata, updateMetadata } from './lib/seo'
import { pages, selectPage } from './routes'
import type { PageKey } from './routes'
import type { CareerData } from './pages/CareerDetails'

export interface PageProps {
  initialCareer?: CareerData
  initialPath?: string
}

const lazyPages = {
  home: lazy(pages.home),
  about: lazy(pages.about),
  finance: lazy(pages.finance),
  careers: lazy(pages.careers),
  career: lazy(pages.career),
  contact: lazy(pages.contact),
  admin: lazy(pages.admin),
  legal: lazy(pages.legal),
  missing: lazy(pages.missing),
} satisfies Record<PageKey, ComponentType<PageProps>>

function NavigationEffects() {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const previousPath = useRef(pathname)

  useEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = previous }
  }, [])

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    if (selectPage(path) !== 'career') updateMetadata(pageMetadata(path))
  }, [pathname])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let observer: MutationObserver | undefined
    let timeout: number | undefined
    const pathChanged = previousPath.current !== pathname
    previousPath.current = pathname
    if (navigation === 'POP' && positions.current.has(key)) {
      window.scrollTo(0, positions.current.get(key) ?? 0)
    } else if (hash) {
      const findTarget = () => {
        let id: string
        try { id = decodeURIComponent(hash.slice(1)) } catch { return false }
        const target = document.getElementById(id)
        if (!target) return false
        target.scrollIntoView({ behavior: reduce || navigation === 'POP' ? 'instant' : 'smooth' })
        if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true })
        return true
      }
      if (!findTarget()) {
        observer = new MutationObserver(() => { if (findTarget()) observer?.disconnect() })
        observer.observe(document.body, { subtree: true, childList: true })
        timeout = window.setTimeout(() => observer?.disconnect(), 2500)
      }
    } else if (pathChanged || navigation !== 'POP') {
      window.scrollTo(0, 0)
      if (pathChanged) document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    const save = () => {
      positions.current.set(key, window.scrollY)
      if (positions.current.size > 100) positions.current.delete(positions.current.keys().next().value ?? '')
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      observer?.disconnect()
      window.clearTimeout(timeout)
      window.removeEventListener('scroll', save)
    }
  }, [pathname, hash, key, navigation])
  return null
}

export function App({ initialPage, pageProps = {} }: { initialPage: { key: PageKey; Component: ComponentType<PageProps> }; pageProps?: PageProps }) {
  const location = useLocation()
  const current = selectPage(location.pathname)
  const Page = current === initialPage.key ? initialPage.Component : lazyPages[current]
  const content = <Suspense fallback={<div className="container section" role="status">Loading page…</div>}><Page {...pageProps} /></Suspense>
  return <MotionConfig reducedMotion="user"><MotionProvider>
    <NavigationEffects />
    {current === 'admin' ? content : <Layout>
      <div className="page-entry" key={location.pathname}>
        {current === 'career'
          ? <Routes><Route path="/careers/:slug" element={content} /></Routes>
          : content}
      </div>
    </Layout>}
  </MotionProvider></MotionConfig>
}
