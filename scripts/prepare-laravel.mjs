import { cp, mkdir, readdir, rm } from 'node:fs/promises'

const publicDir = 'public'
const pagesDir = 'storage/pages'
await mkdir(pagesDir, { recursive: true })
await rm(publicDir+'/assets', { recursive: true, force: true })
await Promise.all([
  ...['assets', 'media', 'daka', 'robots.txt'].map((name) => cp(`dist/${name}`, `${publicDir}/${name}`, { recursive: true })),
  ...(await readdir('dist')).filter((name) => name.endsWith('.html')).map((name) => cp(`dist/${name}`, `${pagesDir}/${name}`)),
  cp('server-dist/template.html', `${pagesDir}/career-template.html`),
  cp('dist/sitemap.xml', `${pagesDir}/sitemap.xml`),
])
