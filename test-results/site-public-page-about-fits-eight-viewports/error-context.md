# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> public page /about fits eight viewports
- Location: tests/site.spec.ts:39:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.evaluate: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.hero-media img')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Skip to main content" [ref=e3] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=e4]:
    - generic [ref=e5]:
      - link "DaKa World home" [ref=e6] [cursor=pointer]:
        - /url: "#home"
        - img "DaKa World" [ref=e7]
      - navigation "Main navigation" [ref=e8]:
        - link "Home" [ref=e9] [cursor=pointer]:
          - /url: "#home"
        - link "About DaKa" [ref=e10] [cursor=pointer]:
          - /url: "#about"
        - button "Opportunities" [ref=e12] [cursor=pointer]
        - link "Financial Hub" [ref=e14] [cursor=pointer]:
          - /url: "#finance"
        - button "Solutions" [ref=e16] [cursor=pointer]
        - link "Partnerships" [ref=e18] [cursor=pointer]:
          - /url: "#partnerships"
        - link "Contact" [ref=e19] [cursor=pointer]:
          - /url: "#contact"
      - generic [ref=e20]:
        - button "Switch to Kiswahili" [ref=e21] [cursor=pointer]:
          - strong [ref=e22]: EN
          - generic [ref=e23]: /
          - generic [ref=e24]: SW
        - button "Register interest" [ref=e25] [cursor=pointer]
  - main [ref=e26]:
    - generic [ref=e29]:
      - generic [ref=e30]:
        - link "Home" [ref=e31] [cursor=pointer]:
          - /url: "#home"
        - generic [ref=e33]: Building a connected world of opportunities.
      - heading "Building a connected world of opportunities." [level=1] [ref=e34]
      - paragraph [ref=e35]: DaKa World is a Tanzania rooted commercial ecosystem with a global ambition.
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39]: Who we are
        - heading "Opportunity should be accessible." [level=2] [ref=e40]
        - paragraph [ref=e41]: DaKa World is designed to connect people, businesses and institutions to suppliers, buyers, financing partners and specialist services. Our initial focus is Tanzania, connecting individuals, local traders, small and medium enterprises, and corporate and institutional users. Our ambition is to build commercial connections across Africa and onward to global markets, through appropriate partnerships and phased service activation.
        - article [ref=e42]:
          - heading "Our mission" [level=3] [ref=e43]
          - paragraph [ref=e44]: Make opportunities easier to discover, connect businesses with trustworthy counterparts and turn enquiries into commercial transactions.
        - article [ref=e45]:
          - heading "Our vision" [level=3] [ref=e46]
          - paragraph [ref=e47]: Build a global network where individuals and businesses of every size can discover demand, reach markets, find suppliers and access relevant services from Tanzania and beyond.
        - article [ref=e48]:
          - heading "Our commercial objective" [level=3] [ref=e49]
          - paragraph [ref=e50]: Enable practical pathways from the discovery of an opportunity to connections, commercial agreement and responsible access to specialist providers.
      - complementary [ref=e51]:
        - img "Tanzanian business professionals" [ref=e52]
        - generic [ref=e53]:
          - heading "DaKa Fursa." [level=3] [ref=e54]
          - paragraph [ref=e55]: DaKa means “Catch” in Kiswahili. The brand reflects our belief in making commercial opportunities accessible and connecting ambition with the means to pursue it.
    - generic [ref=e57]:
      - generic [ref=e58]: What we stand for
      - heading "Our values." [level=2] [ref=e59]
      - generic [ref=e60]:
        - generic [ref=e61]:
          - heading "Trust" [level=3] [ref=e62]
          - paragraph [ref=e63]: Build relationships through responsible and reliable commercial practices.
        - generic [ref=e64]:
          - heading "Transparency" [level=3] [ref=e65]
          - paragraph [ref=e66]: Make obligations, information and the next responsible party clear.
        - generic [ref=e67]:
          - heading "Inclusion" [level=3] [ref=e68]
          - paragraph [ref=e69]: Create accessible pathways for businesses of different sizes.
        - generic [ref=e70]:
          - heading "Accountability" [level=3] [ref=e71]
          - paragraph [ref=e72]: Respect the roles and responsibilities of each participant.
        - generic [ref=e73]:
          - heading "Ethical trade" [level=3] [ref=e74]
          - paragraph [ref=e75]: Promote responsible commercial relationships and conduct.
    - generic [ref=e77]:
      - generic [ref=e79]:
        - generic [ref=e80]: Brand and operating model
        - heading "A shared identity. Distinct responsibilities." [level=2] [ref=e81]
      - generic [ref=e82]:
        - article [ref=e83]:
          - generic [ref=e84]: DAKA WORLD
          - heading "Commercial ecosystem" [level=3] [ref=e85]
          - paragraph [ref=e86]: DaKa World leads the commercial opportunity ecosystem, with DaKa Fursa as its customer facing invitation to catch opportunities.
          - link "Explore opportunities" [ref=e87] [cursor=pointer]:
            - /url: "#opportunities"
        - article [ref=e88]:
          - generic [ref=e89]: DAKA TECHNOLOGIES LIMITED
          - heading "Independent technology provider" [level=3] [ref=e90]
          - paragraph [ref=e91]: A separate operating company that develops and delivers technology solutions for DaKa World and other clients.
          - link "Explore technology" [ref=e92] [cursor=pointer]:
            - /url: "#technology"
  - contentinfo [ref=e93]:
    - generic [ref=e95]:
      - generic [ref=e96]:
        - generic [ref=e97]:
          - link [ref=e98] [cursor=pointer]:
            - /url: "#home"
            - img "DaKa World" [ref=e99]
          - paragraph [ref=e100]: DaKa Fursa. Catch Opportunities.
          - paragraph [ref=e101]: Connecting businesses, people and institutions to markets, opportunities and capital from Tanzania to the world.
        - generic [ref=e102]:
          - heading "Opportunities" [level=4] [ref=e103]
          - generic [ref=e104]:
            - link "Local Marketplace" [ref=e105] [cursor=pointer]:
              - /url: "#local"
            - link "Procurement" [ref=e106] [cursor=pointer]:
              - /url: "#procurement"
            - link "International Trade" [ref=e107] [cursor=pointer]:
              - /url: "#trade"
            - link "Bond Secondary Market" [ref=e108] [cursor=pointer]:
              - /url: "#bonds"
            - link "Digital Marketplace" [ref=e109] [cursor=pointer]:
              - /url: "#marketplace"
            - link "Financial Hub" [ref=e110] [cursor=pointer]:
              - /url: "#finance"
        - generic [ref=e111]:
          - heading "The ecosystem" [level=4] [ref=e112]
          - generic [ref=e113]:
            - link "About DaKa" [ref=e114] [cursor=pointer]:
              - /url: "#about"
            - link "Technology Solutions" [ref=e115] [cursor=pointer]:
              - /url: "#technology"
            - link "Data & Intelligence" [ref=e116] [cursor=pointer]:
              - /url: "#intelligence"
            - link "Partnerships" [ref=e117] [cursor=pointer]:
              - /url: "#partnerships"
            - link "Careers" [ref=e118] [cursor=pointer]:
              - /url: "#careers"
        - generic [ref=e119]:
          - heading "Connect with DaKa" [level=4] [ref=e120]
          - paragraph [ref=e121]: Dar es Salaam, Tanzania
          - button "Register interest" [ref=e123] [cursor=pointer]
          - link "Contact and enquiries" [ref=e125] [cursor=pointer]:
            - /url: "#contact"
      - generic [ref=e126]:
        - generic [ref=e127]: © 2026 DaKa World. All rights reserved.
        - generic [ref=e128]:
          - link "Privacy principles" [ref=e129] [cursor=pointer]:
            - /url: "#privacy"
          - link "Operating principles" [ref=e130] [cursor=pointer]:
            - /url: "#terms"
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test'
  2   | import type { Route } from '@playwright/test'
  3   | 
  4   | const fixtures = [
  5   |   { id: '1', slug: 'trade-specialist', title: 'Trade Specialist', department: 'Commercial',
  6   |     location: 'Dar es Salaam, Tanzania', employment_type: 'Full-time', short_description: 'Help businesses trade.',
  7   |     description: 'Help suppliers and buyers find opportunities.', responsibilities: 'Support clients.',
  8   |     qualifications: 'Trade experience.', requirements: 'Based in Tanzania.', application_url: 'https://example.test/apply',
  9   |     application_instructions: 'Include a cover letter.', application_deadline: null, status: 'published',
  10  |     published_at: '2026-10-01T00:00:00Z', updated_at: '2026-10-01T00:00:00Z', created_at: '2026-10-01T00:00:00Z' },
  11  |   { id: '2', slug: 'developer', title: 'Developer', department: 'Technology', location: 'Dar es Salaam',
  12  |     employment_type: 'Contract', short_description: 'Build reliable services.', application_deadline: null },
  13  | ]
  14  | const user = { id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', email: 'admin@example.test', app_metadata: {}, user_metadata: {}, aud: 'authenticated' }
  15  | const json = (route: Route, body: unknown, status = 200) => route.fulfill({ json: body, status })
  16  | 
  17  | test.beforeEach(async ({ page }) => {
  18  |   await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
  19  |     contentType: 'application/javascript',
  20  |     body: 'window.turnstile = {render: (_, opts) => {setTimeout(() => opts.callback("test-token"), 10); return "widget"}, reset: () => {}, remove: () => {}};',
  21  |   }))
  22  |   await page.route('https://daka-test.supabase.co/**', (route) => {
  23  |     const path = new URL(route.request().url())
  24  |     if (path.pathname.endsWith('/career_opportunities')) {
  25  |       const slug = path.searchParams.get('slug')?.replace('eq.', '')
  26  |       return json(route, slug ? fixtures.find((job) => job.slug === slug) ?? null : fixtures)
  27  |     }
  28  |     if (path.pathname.endsWith('/contact-submit')) return json(route, { ok: true }, 201)
  29  |     return json(route, { error: 'Fixture endpoint missing' }, 404)
  30  |   })
  31  | })
  32  | 
  33  | const pages = [
  34  |   ['/', /DaKa Fursa/], ['/about', /Building a/], ['/financial-hub', /Connecting ambition/],
  35  |   ['/careers', /Build the\s+future/], ['/contact', /Let’s\s*connect/],
  36  | ] as const
  37  | 
  38  | for (const [path, heading] of pages) {
  39  |   test(`public page ${path} fits eight viewports`, async ({ page }) => {
  40  |     const errors: string[] = []
  41  |     page.on('pageerror', (error) => errors.push(error.message))
  42  |     await page.goto(path)
  43  |     await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
  44  |     for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  45  |       await page.setViewportSize({ width, height: 880 })
  46  |       const dimensions = await page.evaluate(() => ({
  47  |         content: document.documentElement.scrollWidth,
  48  |         viewport: window.innerWidth,
  49  |       }))
  50  |       expect(dimensions.content, `${path} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport)
  51  |     }
> 52  |     expect(await page.locator('.hero-media img').evaluate((node: HTMLImageElement) => node.decode().then(() => node.naturalWidth))).toBeGreaterThan(0)
      |                                                  ^ Error: locator.evaluate: Test timeout of 30000ms exceeded.
  53  |     expect(errors).toEqual([])
  54  |   })
  55  | }
  56  | 
  57  | test('mobile menu supports keyboard dismissal and closes after navigation', async ({ page }) => {
  58  |   await page.setViewportSize({ width: 390, height: 844 })
  59  |   await page.goto('/')
  60  |   await page.getByRole('button', { name: 'Open menu' }).press('Enter')
  61  |   const mobile = page.getByRole('navigation', { name: 'Mobile navigation' })
  62  |   await expect(mobile.getByRole('link', { name: 'Home' })).toBeFocused()
  63  |   await page.keyboard.press('Escape')
  64  |   await expect(mobile).toHaveCount(0)
  65  |   await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  66  |   await page.getByRole('button', { name: 'Open menu' }).click()
  67  |   await page.locator('.mobile-backdrop').click({ position: { x: 10, y: 200 } })
  68  |   await expect(mobile).toHaveCount(0)
  69  |   await expect(page).toHaveURL('/')
  70  |   await page.getByRole('button', { name: 'Open menu' }).click()
  71  |   await mobile.getByRole('link', { name: 'About Us' }).click()
  72  |   await expect(page).toHaveURL('/about')
  73  |   await expect(page.getByRole('heading', { name: 'Who we are' })).toBeVisible()
  74  |   await expect(mobile).toHaveCount(0)
  75  |   await page.getByRole('button', { name: 'Open menu' }).click()
  76  |   await expect(mobile.getByRole('link', { name: 'About Us' })).toBeFocused()
  77  |   await expect(mobile.getByRole('link', { name: 'About Us' })).toHaveAttribute('aria-current', 'page')
  78  | })
  79  | 
  80  | test('financial registration uses the external portal', async ({ page }) => {
  81  |   await page.goto('/financial-hub')
  82  |   const registrations = page.getByRole('link', { name: 'Register Now' })
  83  |   await expect(registrations).toHaveCount(2)
  84  |   for (const link of await registrations.all()) await expect(link).toHaveAttribute('href', 'https://portal.example.test/register')
  85  |   await page.getByRole('link', { name: 'How It Works' }).click()
  86  |   await expect(page).toHaveURL('/financial-hub#how-it-works')
  87  | })
  88  | 
  89  | test('careers combines three filters and links to the job detail', async ({ page }) => {
  90  |   await page.goto('/careers')
  91  |   await expect(page.getByRole('heading', { name: 'Trade Specialist' })).toBeVisible()
  92  |   await page.getByRole('searchbox').fill('trade')
  93  |   await page.getByRole('combobox', { name: 'Department', exact: true }).selectOption('Technology')
  94  |   await expect(page.getByRole('heading', { name: 'No matching opportunities' })).toBeVisible()
  95  |   await page.getByRole('button', { name: 'Clear filters' }).click()
  96  |   await page.getByRole('combobox', { name: 'Employment type', exact: true }).selectOption('Full-time')
  97  |   await expect(page.getByRole('heading', { name: 'Developer' })).toHaveCount(0)
  98  |   await page.getByRole('link', { name: 'View details for Trade Specialist' }).click()
  99  |   await expect(page.getByRole('heading', { name: 'Trade Specialist', level: 1 })).toBeVisible()
  100 |   await expect(page.getByRole('link', { name: 'Apply Now' })).toHaveAttribute('href', 'https://example.test/apply')
  101 | })
  102 | 
  103 | test('contact preselects an enquiry, validates and sends the form', async ({ page }) => {
  104 |   await page.goto('/contact?subject=Business%20Partnerships#message-form')
  105 |   await expect(page.getByLabel('Subject', { exact: true })).toHaveValue('Business Partnerships')
  106 |   await page.getByRole('button', { name: 'Send message' }).click()
  107 |   await expect(page.getByText('Enter your full name.')).toBeVisible()
  108 |   await expect(page.getByLabel('Full name')).toBeFocused()
  109 |   await page.getByLabel('Full name').fill('Asha N.')
  110 |   await page.getByLabel('Email address').fill('asha@example.test')
  111 |   await page.getByLabel('Message', { exact: true }).fill('I would like to discuss our partnership.')
  112 |   await page.getByRole('checkbox').check()
  113 |   const [request] = await Promise.all([
  114 |     page.waitForRequest((item) => item.url().endsWith('/contact-submit')),
  115 |     page.getByRole('button', { name: 'Send message' }).click(),
  116 |   ])
  117 |   expect(request.postDataJSON()).toMatchObject({ subject: 'Business Partnerships', consent: true, captcha: 'test-token' })
  118 |   await expect(page.getByRole('status')).toContainText('Message received')
  119 |   await expect(page.getByLabel('Full name')).toHaveValue('')
  120 | })
  121 | 
  122 | test('administrator routes reject a signed-in non-admin', async ({ page }) => {
  123 |   await page.route('https://daka-test.supabase.co/**', (route) => {
  124 |     const path = new URL(route.request().url()).pathname
  125 |     if (path.endsWith('/token')) return json(route, { access_token: 'test-access-token', refresh_token: 'test-refresh', expires_in: 3600, token_type: 'bearer', user })
  126 |     if (path.endsWith('/user')) return json(route, user)
  127 |     if (path.endsWith('/is_daka_admin')) return json(route, false)
  128 |     return route.fallback()
  129 |   })
  130 |   await page.goto('/admin')
  131 |   await expect(page).toHaveURL('/admin/login')
  132 |   await page.getByLabel('Email address').fill('member@example.test')
  133 |   await page.getByLabel('Password').fill('test-password')
  134 |   await page.getByRole('button', { name: 'Sign in' }).click()
  135 |   await expect(page.getByRole('alert')).toContainText('does not have administrator access')
  136 |   await expect(page.getByRole('heading', { name: 'Dashboard overview' })).toHaveCount(0)
  137 | })
  138 | 
  139 | test('an administrator can preview, save, publish and review an enquiry', async ({ page }) => {
  140 |   let saved: Record<string, unknown> | undefined
  141 |   let enquiryStatus = 'new'
  142 |   await page.route('https://daka-test.supabase.co/**', (route) => {
  143 |     const request = route.request()
  144 |     const { pathname } = new URL(request.url())
  145 |     const method = request.method()
  146 |     if (pathname.endsWith('/token')) return json(route, { access_token: 'test-access-token', refresh_token: 'test-refresh', expires_in: 3600, token_type: 'bearer', user })
  147 |     if (pathname.endsWith('/user')) return json(route, user)
  148 |     if (pathname.endsWith('/is_daka_admin')) return json(route, true)
  149 |     if (method === 'HEAD') return route.fulfill({ status: 200, headers: { 'Content-Range': '*/0' } })
  150 |     if (pathname.endsWith('/career_opportunities')) {
  151 |       if (method === 'POST') {
  152 |         saved = { ...request.postDataJSON(), id: 'draft-1', status: 'draft', updated_at: '2026-12-01T08:00:00Z' }
```