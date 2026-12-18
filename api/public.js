import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const server = () => import(pathToFileURL(resolve('server-dist/entry-server.js')).href)

export default async function handler(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return response.status(405).end()
  }

  try {
    const { generateSitemap, render } = await server()
    if (request.query.kind === 'sitemap') {
      response.setHeader('Content-Type', 'application/xml; charset=utf-8')
      let sitemap
      try {
        sitemap = await generateSitemap(true)
      } catch {
        response.setHeader('Cache-Control', 'no-store')
        return response.status(503).send('Sitemap temporarily unavailable.')
      }
      response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60')
      return response.status(200).send(sitemap)
    }

    const template = await readFile(resolve('server-dist/template.html'), 'utf8')
    const slug = typeof request.query.slug === 'string' ? request.query.slug : ''
    const path = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 100 ? `/careers/${slug}` : '/404'
    const { status, html } = await render(path, template)
    response.setHeader('Content-Type', 'text/html; charset=utf-8')
    response.setHeader('Cache-Control', 'no-store')
    return response.status(status).send(html)
  } catch {
    response.setHeader('Content-Type', 'text/plain; charset=utf-8')
    return response.status(503).send('This page is temporarily unavailable.')
  }
}
