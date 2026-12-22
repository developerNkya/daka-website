import { readFile, readdir, writeFile } from 'node:fs/promises'
import { adminShell, generateSitemap, paths, render, robotsTXT } from '../server-dist/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
await writeFile('server-dist/template.html', template)
const assets = await readdir('dist/assets')
function stylesheet(prefix) {
  const filename = assets.find((name) => name.startsWith(prefix) && name.endsWith('.css'))
  if (!filename) throw new Error(`Missing ${prefix} stylesheet`)
  return `<link rel="stylesheet" href="/assets/${filename}">`
}
const legacyStyles = stylesheet('wght-') + stylesheet('main-')
const publicStyles = assets.some((name) => name.startsWith('public-') && name.endsWith('.css'))
  ? stylesheet('public-') : stylesheet('logo-')
const withStyles = (html, links) => html.replace('</head>', `${links}</head>`)
const publicPages = new Map([
  ['/', 'DaKa Fursa. Catch Opportunities.'],
  ['/about', 'About DaKa World'],
  ['/local', 'Local Marketplace'],
  ['/marketplace', 'Digital Marketplace'],
  ['/procurement', 'Procurement & Supply Chains'],
  ['/trade', 'International Trade'],
  ['/bonds', 'Bond Secondary Market'],
  ['/finance', 'Financial Hub'],
  ['/technology', 'Technology Solutions'],
  ['/intelligence', 'Data & Intelligence'],
  ['/partnerships', 'Strategic Partnerships'],
])
function publicShell(path) {
  const title = publicPages.get(path)
  const shell = `<a class="skip" href="#main-content">Skip to main content</a>
    <header class="site-header" id="header"><div class="nav-shell"><a class="brand" href="/"><img src="/media/daka-world-transparent.png" alt="DaKa World"></a></div></header>
    <main id="main-content" tabindex="-1"><section class="page-hero"><div class="wrap"><h1>${title}</h1></div></section></main>
    <footer id="footer"></footer><dialog id="enquiry-dialog"></dialog>`
  return withStyles(template
    .replace('<!--app-head-->', `<title>${title} | DaKa World</title>`)
    .replace('<!--app-html-->', shell)
    .replace('<!--app-data-->', ''), publicStyles)
}
await Promise.all([
  ...paths.map(async (path) => {
    const html = publicPages.has(path) ? publicShell(path) : withStyles((await render(path, template)).html, legacyStyles)
    await writeFile(path === '/' ? 'dist/index.html' : `dist${path}.html`, html)
  }),
  render('/404', template).then(({ html }) => writeFile('dist/404.html', withStyles(html, legacyStyles))),
  writeFile('dist/admin.html', withStyles(adminShell(template), legacyStyles)),
  ...[...publicPages.keys()].filter((path) => path !== '/' && !paths.includes(path))
    .map((path) => writeFile(`dist${path}.html`, publicShell(path))),
  writeFile('dist/robots.txt', robotsTXT()),
  generateSitemap(false).then((xml) => writeFile('dist/sitemap.xml', xml)),
])
