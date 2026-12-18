import type { Career } from '../../shared/careers'
import { site } from '../config/site'

export const staticPages = {
  '/': { title: 'DaKa World | Catch Opportunities', description: site.description, image: 'home-hero' },
  '/about': { title: 'About Us | DaKa World', description: 'Get to know DaKa World, a Tanzania-rooted ecosystem connecting people, businesses and institutions to markets and growth.', image: 'about-hero' },
  '/financial-hub': { title: 'Financial Hub | DaKa World', description: 'Explore purchase order financing, supplier funding and project financing enquiries with DaKa Financial Hub.', image: 'finance-hero' },
  '/careers': { title: 'Careers | DaKa World', description: 'Explore current career opportunities and build the future with DaKa World.', image: 'careers-hero' },
  '/contact': { title: 'Contact | DaKa World', description: 'Get in touch with DaKa World in Dar es Salaam about partnerships, financing, careers or technology solutions.', image: 'contact-hero' },
  '/privacy': { title: 'Privacy Policy | DaKa World', description: 'Learn how DaKa World handles contact details and enquiry submissions.', image: 'home-hero' },
  '/terms': { title: 'Terms and Conditions | DaKa World', description: 'Read the terms that apply to the DaKa World website.', image: 'home-hero' },
} as const

type Metadata = {
  title: string; description: string; path: string; image: string; noindex?: boolean; schema?: Record<string, unknown>
}

export function escapeHTML(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character)
}

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  ...(site.origin && { url: site.origin, logo: `${site.origin}/media/logo.png` }),
  address: {
    '@type': 'PostalAddress', addressLocality: 'Dar es Salaam', addressCountry: 'TZ',
    ...(site.contactAddress && { streetAddress: site.contactAddress }),
  },
  ...(site.contactEmail && { email: site.contactEmail }),
  ...(site.contactPhone && { telephone: site.contactPhone }),
  ...(site.linkedin && { sameAs: [site.linkedin] }),
}

export function pageMetadata(path: string): Metadata {
  if (Object.hasOwn(staticPages, path)) {
    return { ...staticPages[path as keyof typeof staticPages], path, schema: path === '/' ? organisation : undefined }
  }
  return {
    title: path.startsWith('/admin') ? 'Administration | DaKa World' : 'Page not found | DaKa World',
    description: site.description, image: 'home-hero', path, noindex: true,
  }
}

const googleEmployment: Record<Career['employment_type'], string> = {
  'Full-time': 'FULL_TIME', 'Part-time': 'PART_TIME', Contract: 'CONTRACTOR',
  Internship: 'INTERN', Temporary: 'TEMPORARY', Volunteer: 'VOLUNTEER',
}

export function careerMetadata(slug: string, job?: Career | null | 'unavailable'): Metadata {
  const path = `/careers/${slug}`
  if (!job || job === 'unavailable') return {
    ...pageMetadata('/careers'), title: `${job === undefined ? 'Career Opportunity' : 'Opportunity Unavailable'} | DaKa World`, path, noindex: true,
  }
  const location = /^Dar es Salaam(?:,\s*Tanzania)?$/i.test(job.location.trim()) ? 'Dar es Salaam'
    : job.location.match(/^([^,]+),\s*Tanzania$/i)?.[1]?.trim()
  const schema = location && job.published_at && (job.application_url || job.application_instructions) ? {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    identifier: { '@type': 'PropertyValue', name: site.name, value: job.id },
    datePosted: job.published_at.slice(0, 10),
    ...(job.application_deadline && { validThrough: `${job.application_deadline}T23:59:59+03:00` }),
    title: job.title,
    description: [job.description, job.responsibilities, job.qualifications, job.requirements, job.application_instructions]
      .filter(Boolean).map((item) => `<p>${escapeHTML(item).replace(/\n/g, '<br>')}</p>`).join(''),
    employmentType: googleEmployment[job.employment_type],
    hiringOrganization: { '@type': 'Organization', name: site.name, ...(site.origin && { sameAs: site.origin, logo: `${site.origin}/media/logo.png` }) },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: location, addressCountry: 'TZ' } },
    ...(site.origin && { url: `${site.origin}${path}` }),
  } : undefined
  return { title: `${job.title} | DaKa World Careers`, description: job.short_description, image: 'careers-hero', path, schema }
}

export function jsonForHTML(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026')
}

export function metadataHTML(meta: Metadata) {
  const canonical = site.origin && !meta.noindex ? `${site.origin}${meta.path}` : ''
  const image = `${site.origin}/media/${meta.image}-share.jpg`
  const tags = [
    `<title data-daka-head>${escapeHTML(meta.title)}</title>`,
    `<meta data-daka-head name="description" content="${escapeHTML(meta.description)}">`,
    `<meta data-daka-head name="robots" content="${meta.noindex ? 'noindex, nofollow' : 'index, follow'}">`,
    `<meta data-daka-head property="og:type" content="${meta.path.startsWith('/careers/') ? 'article' : 'website'}">`,
    `<meta data-daka-head property="og:site_name" content="DaKa World">`,
    `<meta data-daka-head property="og:title" content="${escapeHTML(meta.title)}">`,
    `<meta data-daka-head property="og:description" content="${escapeHTML(meta.description)}">`,
    `<meta data-daka-head property="og:image" content="${escapeHTML(image)}">`,
    `<meta data-daka-head name="twitter:card" content="summary_large_image">`,
  ]
  if (canonical) {
    tags.push(`<link data-daka-head rel="canonical" href="${escapeHTML(canonical)}">`,
      `<meta data-daka-head property="og:url" content="${escapeHTML(canonical)}">`)
  }
  if (meta.schema) tags.push(`<script data-daka-head type="application/ld+json">${jsonForHTML(meta.schema)}</script>`)
  return tags.join('\n')
}

export function updateMetadata(meta: Metadata) {
  if (typeof document === 'undefined') return
  document.head.querySelectorAll('[data-daka-head]').forEach((node) => node.remove())
  document.head.insertAdjacentHTML('beforeend', metadataHTML(meta))
}

export function sitemapXML(paths: string[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${site.origin
    ? paths.map((path) => `\n  <url><loc>${escapeHTML(site.origin + path)}</loc></url>`).join('') : ''}\n</urlset>\n`
}
