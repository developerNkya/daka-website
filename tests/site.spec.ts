import { expect, test } from '@playwright/test'

async function signIn(page: import('@playwright/test').Page) {
  await page.goto('/workspace')
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('Testing password 1234')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Platform administration' })).toBeVisible()
}

test('careers lists, detail pages and hash page share the database visibility rules', async ({ page, request }) => {
  const careers = await (await request.get('/api/careers')).json()
  expect(careers.map((career: { slug: string }) => career.slug)).toEqual(['trade-published'])
  expect((await request.get('/api/careers/trade-draft')).status()).toBe(404)
  expect((await request.get('/careers/trade-closed')).status()).toBe(404)
  expect((await request.get('/careers/trade-expired')).status()).toBe(404)
  expect((await request.get('/careers/trade-future')).status()).toBe(404)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/careers/trade-published')
  expect(sitemap).not.toContain('/careers/trade-draft')
  expect(sitemap).not.toContain('/careers/trade-expired')
  expect(sitemap).not.toContain('/careers/trade-future')
  await page.goto('/careers')
  await expect(page.getByRole('heading', { name: 'Trade Specialist published', exact: true })).toBeVisible()
  await page.goto('/#careers')
  await expect(page.getByRole('heading', { name: 'Trade Specialist published', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'View vacancy' }).click()
  await expect(page.getByRole('heading', { name: 'Trade Specialist published', exact: true })).toBeVisible()
})

test('both marketplace pages use approved database listings', async ({ page, request }) => {
  const result = await (await request.get('/api/listings')).json()
  expect(result.data.map((listing: { title: string }) => listing.title)).toEqual(['Office desk published'])
  for (const path of ['/local', '/marketplace']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: 'Office desk published', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Office desk pending', exact: true })).toHaveCount(0)
    await page.getByLabel('What are you looking for?', { exact: true }).fill('no matching listing')
    await expect(page.getByRole('heading', { name: 'No listings found.' })).toBeVisible()
  }
})

test('admin saves a career and public pages reflect publication and closure', async ({ page, request }) => {
  await signIn(page)
  await page.getByRole('navigation').getByRole('link', { name: 'Careers', exact: true }).click()
  await page.getByRole('button', { name: 'New career' }).click()
  const form = page.getByRole('dialog', { name: 'New career' })
  for (const [label, value] of Object.entries({ Title: 'Operations Assistant', 'URL slug': 'operations-assistant', Department: 'Operations', Location: 'Arusha', 'Short description': 'Support day to day operations.', 'Full description': 'Work with our operations team.' })) {
    await form.getByLabel(label, { exact: true }).fill(value)
  }
  await form.getByRole('combobox', { name: 'Status', exact: true }).selectOption('published')
  await form.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(form.getByRole('alert')).toContainText('Add application instructions')
  await form.getByLabel('application instructions (optional)').fill('Send your CV through the contact form and quote this vacancy.')
  await form.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Career saved')
  expect((await request.get('/careers/operations-assistant')).status()).toBe(200)
  await page.getByRole('button', { name: 'Operations Assistant', exact: true }).click()
  await page.getByRole('dialog').getByRole('combobox', { name: 'Status', exact: true }).selectOption('closed')
  await page.getByRole('dialog').getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Career saved')
  expect((await request.get('/careers/operations-assistant')).status()).toBe(404)
})

test('customers cannot publish careers or access other accounts and enquiries persist', async ({ page }) => {
  await page.goto('/workspace?mode=register')
  await page.getByLabel('Full name').fill('Test Customer')
  await page.getByLabel('Email', { exact: true }).fill('customer@example.test')
  await page.getByLabel('Password', { exact: true }).fill('Testing password 1234')
  await page.getByLabel('Confirm password').fill('Testing password 1234')
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Welcome back, Test.' })).toBeVisible()
  const token = await page.locator('form[action="/workspace/sign-out"] input').first().inputValue()
  const headers = { Accept: 'application/json', 'X-CSRF-TOKEN': token }
  expect((await page.request.post('/workspace/careers', { headers, form: { title: 'forbidden' } })).status()).toBe(403)
  expect((await page.request.post('/workspace/account/1', { headers, form: { status: 'suspended' } })).status()).toBe(403)
  await page.goto('/contact')
  await page.getByLabel('Full name').fill('Test Customer')
  await page.getByLabel('Email address').fill('customer@example.test')
  await page.getByLabel('Subject', { exact: true }).selectOption('General Enquiries')
  await page.getByLabel('Message', { exact: true }).fill('Please provide further information about your services.')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Send message', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Your enquiry was received')
  await page.goto('/workspace#enquiries')
  await expect(page.getByRole('button', { name: 'General Enquiries', exact: true })).toBeVisible()
})

for (const width of [360, 1280]) {
  test('public pages and database states fit '+width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/about', '/local', '/marketplace', '/careers', '/contact', '/workspace']) {
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  })
}

// Uses its own listing, so publication tests above remain independent.
test('listing owner can close their own listing', async ({ page, request }) => {
  await page.goto('/workspace')
  await page.getByLabel('Email', { exact: true }).fill('supplier@example.test')
  await page.getByLabel('Password', { exact: true }).fill('Testing password 1234')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page.locator('.workspace-stats')).toBeVisible()
  await page.goto('/workspace#my-listings')
  await page.getByRole('heading', { level: 1, name: 'My listings' }).waitFor()
  await page.getByRole('button', { name: 'Office desk published', exact: true }).click()
  await page.getByText('Close this listing', { exact: true }).click()
  await page.getByRole('button', { name: 'Confirm closure' }).click()
  await expect(page.getByRole('status')).toContainText('Listing closed')
  const listings = await (await request.get('/api/listings')).json()
  expect(listings.data).toEqual([])
})
