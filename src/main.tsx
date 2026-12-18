import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import './styles/main.css'
import { App } from './App'
import type { PageProps } from './App'
import { pages, selectPage } from './routes'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

const key = selectPage(window.location.pathname)
const data = document.getElementById('daka-data')
const pageProps = data?.textContent ? JSON.parse(data.textContent) as PageProps : {}

void pages[key]().then(({ default: Component }) => {
  const app = <BrowserRouter><App initialPage={{ key, Component }} pageProps={pageProps} /></BrowserRouter>
  if (data && pageProps.initialPath === (window.location.pathname.replace(/\/+$/, '') || '/')) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
