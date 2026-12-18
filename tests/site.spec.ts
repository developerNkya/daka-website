import { expect, test } from '@playwright/test'
import type { Route } from '@playwright/test'

const fixtures = [
  { id: '1', slug: 'trade-specialist', title: 'Trade Specialist', department: 'Commercial',
    location: 'Dar es Salaam, Tanzania', employment_type: 'Full-time', short_description: 'Help businesses trade.',
    description: 'Help suppliers and buyers find opportunities.', responsibilities: 'Support clients.',
    qualifications: 'Trade experience.', requirements: 'Based in Tanzania.', application_url: 'https://example.test/apply',
    application_instructions: 'Include a cover letter.', application_deadline: null, status: 'published',
    published_at: '2026-10-01T00:00:00Z', updated_at: '2026-10-01T00:00:00Z', created_at: '2026-10-01T00:00:00Z' },
  { id: '2', slug: 'developer', title: 'Developer', department: 'Technology', location: 'Dar es Salaam',
    employment_type: 'Contract', short_description: 'Build reliable services.', application_deadline: null },
]
const user = { id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', email: 'admin@example.test', app_metadata: {}, user_metadata: {}, aud: 'authenticated' }
const json = (route: Route, body: unknown, status = 200) => route.fulfill({ json: body, status })

test.beforeEach(async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
    contentType: 'application/javascript',
    body: 'window.turnstile = {render: (_, opts) => {setTimeout(() => opts.callback("test-token"), 10); return "widget"}, reset: () => {}, remove: () => {}};',
  }))
  await page.route('https://daka-test.supabase.co/**', (route) => {
    const path = new URL(route.request().url())
    if (path.pathname.endsWith('/career_opportunities')) {
      const slug = path.searchParams.get('slug')?.replace('eq.', '')
      return json(route, slug ? fixtures.find((job) => job.slug === slug) ?? null : fixtures)
    }
    if (path.pathname.endsWith('/contact-submit')) return json(route, { ok: true }, 201)
    return json(route, { error: 'Fixture endpoint missing' }, 404)
  })
})

const pages = [
  ['/', /DaKa Fursa/], ['/about', /Building a/], ['/financial-hub', /Connecting ambition/],
  ['/careers', /Build the\s+future/], ['/contact', /Let’s\s*connect/],
] as const

for (const [path, heading] of pages) {
  test(`public page ${path} fits eight viewports`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto(path)
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
    for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 880 })
      const dimensions = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }))
      expect(dimensions.content, `${path} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport)
    }
    expect(await page.locator('.hero-media img').evaluate((node: HTMLImageElement) => node.decode().then(() => node.naturalWidth))).toBeGreaterThan(0)
    expect(errors).toEqual([])
  })
}

test('mobile menu supports keyboard dismissal and closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).press('Enter')
  const mobile = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(mobile.getByRole('link', { name: 'Home' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(mobile).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.locator('.mobile-backdrop').click({ position: { x: 10, y: 200 } })
  await expect(mobile).toHaveCount(0)
  await expect(page).toHaveURL('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await mobile.getByRole('link', { name: 'About Us' }).click()
  await expect(page).toHaveURL('/about')
  await expect(page.getByRole('heading', { name: 'Who we are' })).toBeVisible()
  await expect(mobile).toHaveCount(0)
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(mobile.getByRole('link', { name: 'About Us' })).toBeFocused()
  await expect(mobile.getByRole('link', { name: 'About Us' })).toHaveAttribute('aria-current', 'page')
})

test('financial registration uses the external portal', async ({ page }) => {
  await page.goto('/financial-hub')
  const registrations = page.getByRole('link', { name: 'Register Now' })
  await expect(registrations).toHaveCount(2)
  for (const link of await registrations.all()) await expect(link).toHaveAttribute('href', 'https://portal.example.test/register')
  await page.getByRole('link', { name: 'How It Works' }).click()
  await expect(page).toHaveURL('/financial-hub#how-it-works')
})

test('careers combines three filters and links to the job detail', async ({ page }) => {
  await page.goto('/careers')
  await expect(page.getByRole('heading', { name: 'Trade Specialist' })).toBeVisible()
  await page.getByRole('searchbox').fill('trade')
  await page.getByRole('combobox', { name: 'Department', exact: true }).selectOption('Technology')
  await expect(page.getByRole('heading', { name: 'No matching opportunities' })).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.getByRole('combobox', { name: 'Employment type', exact: true }).selectOption('Full-time')
  await expect(page.getByRole('heading', { name: 'Developer' })).toHaveCount(0)
  await page.getByRole('link', { name: 'View details for Trade Specialist' }).click()
  await expect(page.getByRole('heading', { name: 'Trade Specialist', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Apply Now' })).toHaveAttribute('href', 'https://example.test/apply')
})

test('contact preselects an enquiry, validates and sends the form', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('link', { name: 'Business Partnerships', exact: true }).click()
  await expect(page.getByLabel('Subject', { exact: true })).toHaveValue('Business Partnerships')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Enter your full name.')).toBeVisible()
  await expect(page.getByLabel('Full name')).toBeFocused()
  await page.getByLabel('Full name').fill('Asha N.')
  await page.getByLabel('Email address').fill('asha@example.test')
  await page.getByLabel('Message', { exact: true }).fill('I would like to discuss our partnership.')
  await page.getByRole('checkbox').check()
  const [request] = await Promise.all([
    page.waitForRequest((item) => item.url().endsWith('/contact-submit')),
    page.getByRole('button', { name: 'Send message' }).click(),
  ])
  expect(request.postDataJSON()).toMatchObject({ subject: 'Business Partnerships', consent: true, captcha: 'test-token' })
  await expect(page.getByRole('status')).toContainText('Message received')
  await expect(page.getByLabel('Full name')).toHaveValue('')
})

test('administrator routes reject a signed-in non-admin', async ({ page }) => {
  await page.route('https://daka-test.supabase.co/**', (route) => {
    const path = new URL(route.request().url()).pathname
    if (path.endsWith('/token')) return json(route, { access_token: 'test-access-token', refresh_token: 'test-refresh', expires_in: 3600, token_type: 'bearer', user })
    if (path.endsWith('/user')) return json(route, user)
    if (path.endsWith('/is_daka_admin')) return json(route, false)
    return route.fallback()
  })
  await page.goto('/admin')
  await expect(page).toHaveURL('/admin/login')
  await page.getByLabel('Email address').fill('member@example.test')
  await page.getByLabel('Password').fill('test-password')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('alert')).toContainText('does not have administrator access')
  await expect(page.getByRole('heading', { name: 'Dashboard overview' })).toHaveCount(0)
})

test('an administrator can preview, save, publish and review an enquiry', async ({ page }) => {
  let saved: Record<string, unknown> | undefined
  let enquiryStatus = 'new'
  await page.route('https://daka-test.supabase.co/**', (route) => {
    const request = route.request()
    const { pathname } = new URL(request.url())
    const method = request.method()
    if (pathname.endsWith('/token')) return json(route, { access_token: 'test-access-token', refresh_token: 'test-refresh', expires_in: 3600, token_type: 'bearer', user })
    if (pathname.endsWith('/user')) return json(route, user)
    if (pathname.endsWith('/is_daka_admin')) return json(route, true)
    if (method === 'HEAD') return route.fulfill({ status: 200, headers: { 'Content-Range': '*/0' } })
    if (pathname.endsWith('/career_opportunities')) {
      if (method === 'POST') {
        saved = { ...request.postDataJSON(), id: 'draft-1', status: 'draft', updated_at: '2026-12-01T08:00:00Z' }
        return json(route, { id: 'draft-1' }, 201)
      }
      if (method === 'PATCH') {
        saved = { ...saved, ...request.postDataJSON() }
        return json(route, [{ id: 'draft-1' }])
      }
      return json(route, saved ? [saved] : [])
    }
    if (pathname.endsWith('/contact_enquiries')) {
      if (method === 'PATCH') {
        enquiryStatus = request.postDataJSON().status
        return json(route, [{ id: 'enquiry-1' }])
      }
      return json(route, [{
        id: 'enquiry-1', subject: 'Careers', full_name: 'Asha N.', email: 'asha@example.test',
        phone: null, message: 'I would like to discuss a career opportunity.', consent: true,
        status: enquiryStatus, created_at: '2026-12-01T08:00:00Z', updated_at: '2026-12-01T08:00:00Z',
      }])
    }
    return route.fallback()
  })
  await page.goto('/admin/login')
  await page.getByLabel('Email address').fill(user.email)
  await page.getByLabel('Password').fill('test-password')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { name: 'Dashboard overview' })).toBeVisible()
  await page.getByRole('button', { name: 'New opportunity', exact: true }).click()
  await page.getByLabel('Job title', { exact: true }).fill('Trade Coordinator')
  await expect(page.getByLabel('URL slug')).toHaveValue('trade-coordinator')
  await page.getByLabel('Department', { exact: true }).fill('Commercial')
  await page.getByLabel('Location', { exact: true }).fill('Dar es Salaam')
  await page.getByLabel('Short description').fill('Help businesses find a route to market.')
  await page.getByLabel('Job description', { exact: true }).fill('Work across the supply chain to connect buyers and suppliers.')
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Trade Coordinator', level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Back to editor' }).click()
  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByRole('heading', { name: 'Trade Coordinator', level: 2 })).toBeVisible()
  await page.getByRole('button', { name: 'Publish', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'status updated to published' })).toBeVisible()
  await page.getByRole('button', { name: 'Enquiries', exact: true }).click()
  await page.getByText('Asha N.', { exact: false }).click()
  await expect(page.getByText('I would like to discuss a career opportunity.')).toBeVisible()
  await page.getByRole('button', { name: 'Mark as read' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Enquiry marked as read' })).toBeVisible()
  await page.getByRole('button', { name: 'Mark as resolved' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Enquiry marked as resolved' })).toBeVisible()
})

test('careers recovers from a database error and displays the genuine empty state', async ({ page }) => {
  let attempts = 0
  await page.route('https://daka-test.supabase.co/rest/v1/career_opportunities?**', (route) => {
    attempts += 1
    return attempts === 1 ? json(route, { message: 'Fixture outage' }, 500) : json(route, [])
  })
  await page.goto('/careers')
  await expect(page.getByRole('alert')).toContainText('We couldn’t load opportunities')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('heading', { name: 'No open positions at the moment' })).toBeVisible()
})

test('contact preserves the enquiry after a server rate-limit response', async ({ page }) => {
  await page.route('https://daka-test.supabase.co/functions/v1/contact-submit', (route) =>
    json(route, { error: 'Too many enquiries' }, 429),
  )
  await page.goto('/contact?subject=Careers#message-form')
  await page.getByLabel('Full name').fill('Asha N.')
  await page.getByLabel('Email address').fill('asha@example.test')
  const message = page.getByLabel('Message', { exact: true })
  await message.fill('I would like to discuss the available roles.')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByRole('alert')).toContainText('Too many messages have been sent')
  await expect(message).toHaveValue('I would like to discuss the available roles.')
})
