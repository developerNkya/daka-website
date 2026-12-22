import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { App } from './App'
import type { PageProps } from './App'
import { site } from './config/site'
import { getCareer, getCareers } from './lib/backend'
import { careerMetadata, jsonForHTML, metadataHTML, pageMetadata, sitemapXML, staticPages } from './lib/seo'
import { pages, selectPage } from './routes'

const paths = Object.keys(staticPages)
export { paths }

const publicRendererPaths = new Set(['/', '/about', '/contact', '/careers'])

export async function render(pathname: string, template: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (publicRendererPaths.has(path)) {
    const meta = pageMetadata(path)
    return { status: 200, html: template.replace('<!--app-head-->', () => metadataHTML(meta))
      .replace('<!--app-html-->', () => '')
      .replace('<!--app-data-->', () => '<script id="daka-data" type="application/json">{"initialPath":"'+path+'"}</script>') }
  }
  const key = selectPage(path)
  const { default: Component } = await pages[key]()
  const props: PageProps = { initialPath: path }
  let meta = pageMetadata(path)
  let status = key === 'missing' ? 404 : 200
  if (key === 'career') {
    const slug = path.slice('/careers/'.length)
    try {
      props.initialCareer = await getCareer(slug, AbortSignal.timeout(5000))
      status = props.initialCareer ? 200 : 404
    } catch {
      props.initialCareer = 'unavailable'
      status = 503
    }
    meta = careerMetadata(slug, props.initialCareer)
  }
  const body = renderToString(<StaticRouter location={path}><App initialPage={{ key, Component }} pageProps={props} /></StaticRouter>)
  return { status, html: template.replace('<!--app-head-->', () => metadataHTML(meta))
    .replace('<!--app-html-->', () => body)
    .replace('<!--app-data-->', () => `<script id="daka-data" type="application/json">${jsonForHTML(props)}</script>`) }
}

export function adminShell(template: string) {
  return template.replace('<!--app-head-->', () => metadataHTML(pageMetadata('/admin')))
}

export async function generateSitemap(includeJobs: boolean) {
  const jobs = includeJobs && site.origin ? await getCareers(AbortSignal.timeout(5000)) : []
  return sitemapXML([...paths, ...jobs.map((job) => `/careers/${job.slug}`)])
}

export function robotsTXT() {
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n${site.origin ? `Sitemap: ${site.origin}/sitemap.xml\n` : ''}`
}
