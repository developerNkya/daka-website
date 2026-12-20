import { readFile, writeFile } from 'node:fs/promises'
import { adminShell, generateSitemap, paths, render, robotsTXT } from '../server-dist/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
await writeFile('server-dist/template.html', template)
await Promise.all([
  ...paths.map(async (path) => {
    const { html } = await render(path, template)
    await writeFile(path === '/' ? 'dist/index.html' : `dist${path}.html`, html)
  }),
  render('/404', template).then(({ html }) => writeFile('dist/404.html', html)),
  writeFile('dist/admin.html', adminShell(template)),
  ...['local', 'marketplace', 'procurement', 'trade', 'bonds', 'finance', 'technology', 'intelligence', 'partnerships']
    .map((path) => writeFile(`dist/${path}.html`, template)),
  writeFile('dist/robots.txt', robotsTXT()),
  generateSitemap(false).then((xml) => writeFile('dist/sitemap.xml', xml)),
])
