import { cp, mkdir, readdir } from 'node:fs/promises'

const publicDir = 'laravel/public'
const pagesDir = 'laravel/storage/pages'
await mkdir(pagesDir, { recursive: true })
await Promise.all([
  ...['assets', 'media', 'daka', 'robots.txt'].map((name) => cp(`dist/${name}`, `${publicDir}/${name}`, { recursive: true })),
  ...(await readdir('dist')).filter((name) => name.endsWith('.html')).map((name) => cp(`dist/${name}`, `${pagesDir}/${name}`)),
  cp('server-dist/template.html', `${pagesDir}/career-template.html`),
  cp('dist/sitemap.xml', `${pagesDir}/sitemap.xml`),
])
