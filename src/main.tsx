import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import type { PageProps } from './App'
import { pages, selectPage } from './routes'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const redesignRoutes = new Set([
  '/', '/about', '/local', '/marketplace', '/procurement',
  '/trade', '/bonds', '/finance', '/technology', '/intelligence', '/partnerships', '/contact',
])

if (path === '/workspace' && document.getElementById('workspace-data')) {
  void import('./daka/workspace')
} else if (path === '/admin/preview') {
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex, nofollow">')
  window.location.replace('/workspace')
} else if (redesignRoutes.has(path)) {
  root.classList.add('public-render-pending')
  void import('./daka/public.js').then(({ mountPublic }) => {
    root.innerHTML = `
      <a class="skip" href="#main-content">Skip to main content</a>
      <header class="site-header" id="header"></header>
      <main id="main-content" tabindex="-1"></main>
      <footer id="footer"></footer>
      <dialog id="enquiry-dialog" aria-labelledby="enquiry-title"></dialog>
    `
    mountPublic()
    root.classList.remove('public-render-pending')
  }).catch(() => {
    // Keep the server-rendered page visible if a deployment asset is unavailable.
    root.classList.remove('public-render-pending')
    void import('./styles/main.css')
  })
} else {
  const key = selectPage(path)
  const data = document.getElementById('daka-data')
  const pageProps = data?.textContent ? JSON.parse(data.textContent) as PageProps : {}
  void Promise.all([
    import('@fontsource-variable/plus-jakarta-sans/wght.css'),
    import('./styles/main.css'),
    pages[key](),
  ]).then(([, , { default: Component }]) => {
    const app = <BrowserRouter><App initialPage={{ key, Component }} pageProps={pageProps} /></BrowserRouter>
    if (data && root.firstElementChild && pageProps.initialPath === path) hydrateRoot(root, app)
    else createRoot(root).render(app)
  })
}
