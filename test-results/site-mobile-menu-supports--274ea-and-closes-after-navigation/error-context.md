# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> mobile menu supports keyboard dismissal and closes after navigation
- Location: tests/site.spec.ts:57:1

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator: getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Home' })
Expected: focused
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeFocused" getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Home' }) with timeout 5000ms
  - waiting for getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Home' })

```

```yaml
- link "Skip to main content":
  - /url: "#main-content"
- banner:
  - link "DaKa World home":
    - /url: "#home"
    - img "DaKa World"
  - navigation "Main navigation":
    - link "Home":
      - /url: "#home"
    - link "About DaKa":
      - /url: "#about"
    - button "Opportunities"
    - link "Financial Hub":
      - /url: "#finance"
    - button "Solutions"
    - link "Partnerships":
      - /url: "#partnerships"
    - link "Contact":
      - /url: "#contact"
    - button "Register interest"
  - button "Switch to Kiswahili":
    - strong: EN
    - text: / SW
  - button "Open menu" [expanded]
- main:
  - region "DaKa Fursa. Catch Opportunities.":
    - img "Illustrative view of Dar es Salaam waterfront and commercial port"
    - text: Rooted in Tanzania. Connected to the world.
    - heading "DaKa Fursa. Catch Opportunities." [level=1]
    - paragraph: Discover what you need, offer what you have and find your next opportunity. Connect with individuals, businesses, investors and institutions, from your neighbourhood to global markets.
    - link "Explore opportunities":
      - /url: "#opportunities"
    - link "Local Marketplace":
      - /url: "#local"
    - link "Financial Hub":
      - /url: "#finance"
  - paragraph: Your next opportunity
  - heading "Where do you want to go?" [level=3]
  - link "Discover locally Buy, sell, rent, find":
    - /url: "#local"
    - strong: Discover locally
    - text: Buy, sell, rent, find
  - link "Buy or supply Procurement and tenders":
    - /url: "#procurement"
    - strong: Buy or supply
    - text: Procurement and tenders
  - link "Trade across borders Import and export":
    - /url: "#trade"
    - strong: Trade across borders
    - text: Import and export
  - link "Explore bond interests Private discovery":
    - /url: "#bonds"
    - strong: Explore bond interests
    - text: Private discovery
  - text: Commercial opportunities
  - heading "Find the opportunity that moves you forward." [level=2]
  - paragraph: DaKa brings opportunity discovery, commercial connections and access to specialist services into one ecosystem. Start with something you need nearby, a tender, a sourcing requirement or an interest in an existing bond.
  - article:
    - heading "Local Marketplace" [level=3]
    - paragraph: Browse freely, discover local goods and services, sell or rent a property, promote a business, or post what you are looking for. Prices are optional.
    - link "Explore local opportunities":
      - /url: "#local"
  - article:
    - heading "Procurement & Supply Chains" [level=3]
    - paragraph: Discover relevant tenders, request comparable quotations and connect with potential suppliers. Businesses can also explore demand for the goods and services they offer.
    - link "Explore procurement":
      - /url: "#procurement"
  - article:
    - heading "International Trade" [level=3]
    - paragraph: Connect importers and exporters around specific goods, quantities, destinations and commercial requirements, and explore access to new international markets.
    - link "Explore international trade":
      - /url: "#trade"
  - article:
    - heading "Bond Secondary Market" [level=3]
    - paragraph: Explore potential buying and selling interests in existing bonds through confidential discovery. Execution and settlement remain with authorised intermediaries.
    - link "Explore bond opportunities":
      - /url: "#bonds"
  - strong: One marketplace. Many possibilities.
  - paragraph: Explore buyer requests, supplier offers, tenders and international orders in the business marketplace.
  - link "Explore the Digital Marketplace":
    - /url: "#marketplace"
  - text: Financial Hub
  - heading "Finance the opportunity. Deliver with confidence." [level=2]
  - paragraph: An opportunity is only as valuable as your ability to act on it. The Financial Hub is designed to connect businesses and project owners with prospective financing providers, while each provider retains full responsibility for its own financing decisions.
  - list:
    - listitem: Purchase order financing
    - listitem: Supplier funding and working capital
    - listitem: Project financing enquiries
  - link "Discover Financial Hub":
    - /url: "#finance"
  - paragraph: Financing is subject to independent assessment and approval by the relevant provider.
  - img "Entrepreneur discussing funding with a financial professional"
  - text: Your pathway
  - heading "Designed around the way you do business." [level=2]
  - paragraph: Different ambitions require different pathways. Choose your role to see how DaKa World is designed to connect you with the next step.
  - img "Business owners and professionals meeting in a logistics workplace"
  - tablist "Choose your role":
    - tab "Individual"
    - tab "Buyer" [selected]
    - tab "Supplier"
    - tab "Investor"
    - tab "Partner"
  - tabpanel "Buyer":
    - heading "Find the right supplier." [level=3]
    - paragraph: Whether you are sourcing goods or managing institutional procurement, define your needs and explore a more structured route to commercial responses.
    - text: Define your requirements
    - paragraph: Describe your product, specifications, budget and timing.
    - text: Explore relevant suppliers
    - paragraph: Identify suitable commercial counterparts and comparable offers.
    - text: Move toward an order
    - paragraph: Agree terms with the supplier and explore financing where needed.
    - button "Start a buying enquiry"
  - text: How DaKa works
  - heading "From discovery to growth." [level=2]
  - paragraph: A connected commercial journey that clarifies the next responsible party at every stage.
  - heading "Discover" [level=3]
  - paragraph: Find relevant opportunities and requirements.
  - heading "Connect" [level=3]
  - paragraph: Engage with suitable counterparties.
  - heading "Transact" [level=3]
  - paragraph: Agree commercial terms through the appropriate parties.
  - heading "Finance" [level=3]
  - paragraph: Explore capital through relevant financing partners.
  - heading "Grow" [level=3]
  - paragraph: Expand your business, network and market reach.
  - text: Our purpose
  - heading "Rooted in Tanzania. Built for a connected world." [level=2]
  - paragraph: DaKa means “Catch”. DaKa Fursa expresses our belief that opportunity should be easier to discover and pursue, whether you are an individual, a small trader or a large institution.
  - link "Get to know DaKa":
    - /url: "#about"
  - heading "Our mission" [level=4]
  - paragraph: Make it easier to discover opportunities, connect with trustworthy counterparts and turn enquiries into commercial transactions.
  - heading "Our vision" [level=4]
  - paragraph: Build a global network where individuals and businesses of every size can discover demand, reach markets, find suppliers and access relevant services from Tanzania and beyond.
  - text: The wider ecosystem
  - heading "Technology and intelligence for growth." [level=2]
  - article:
    - text: DAKA TECHNOLOGIES
    - heading "Technology Solutions" [level=3]
    - paragraph: Independent technology expertise in enterprise software, integration, automation and digital infrastructure.
    - link "Explore technology solutions":
      - /url: "#technology"
  - article:
    - text: PLANNED CAPABILITY
    - heading "Data & Intelligence" [level=3]
    - paragraph: Explore the future of market intelligence, opportunity monitoring and actionable commercial data.
    - link "Discover data and intelligence":
      - /url: "#intelligence"
  - text: Understanding DaKa
  - heading "A little more about how we connect opportunity." [level=2]
  - paragraph: Practical answers to questions individuals, businesses and institutions may have before taking their next step.
  - group:
    - text: Who is DaKa World designed for?
    - paragraph: "Everyone: individuals exploring or trading locally, service providers, small and large businesses, procurement teams, suppliers, importers, exporters, institutions and investors seeking commercial connections. Our initial focus is Tanzania, with an ambition to reach markets across Africa and beyond."
  - group: Can I browse and post without registering?
  - group: What makes DaKa different from a conventional marketplace?
  - group: Does DaKa lend money or guarantee financing?
  - group: Can I trade bonds directly through DaKa?
  - group: How do DaKa World and DaKa Technologies differ?
  - heading "Let's create opportunities together." [level=2]
  - paragraph: "Banks, institutions, commercial networks and specialist providers: explore how your expertise can connect with the DaKa World ecosystem."
  - link "Explore partnerships":
    - /url: "#partnerships"
- contentinfo:
  - link "DaKa World":
    - /url: "#home"
    - img "DaKa World"
  - paragraph: DaKa Fursa. Catch Opportunities.
  - paragraph: Connecting businesses, people and institutions to markets, opportunities and capital from Tanzania to the world.
  - heading "Opportunities" [level=4]
  - link "Local Marketplace":
    - /url: "#local"
  - link "Procurement":
    - /url: "#procurement"
  - link "International Trade":
    - /url: "#trade"
  - link "Bond Secondary Market":
    - /url: "#bonds"
  - link "Digital Marketplace":
    - /url: "#marketplace"
  - link "Financial Hub":
    - /url: "#finance"
  - heading "The ecosystem" [level=4]
  - link "About DaKa":
    - /url: "#about"
  - link "Technology Solutions":
    - /url: "#technology"
  - link "Data & Intelligence":
    - /url: "#intelligence"
  - link "Partnerships":
    - /url: "#partnerships"
  - link "Careers":
    - /url: "#careers"
  - heading "Connect with DaKa" [level=4]
  - paragraph: Dar es Salaam, Tanzania
  - button "Register interest"
  - link "Contact and enquiries":
    - /url: "#contact"
  - text: © 2026 DaKa World. All rights reserved.
  - link "Privacy principles":
    - /url: "#privacy"
  - link "Operating principles":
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
  52  |     expect(await page.locator('.hero-media img').evaluate((node: HTMLImageElement) => node.decode().then(() => node.naturalWidth))).toBeGreaterThan(0)
  53  |     expect(errors).toEqual([])
  54  |   })
  55  | }
  56  | 
  57  | test('mobile menu supports keyboard dismissal and closes after navigation', async ({ page }) => {
  58  |   await page.setViewportSize({ width: 390, height: 844 })
  59  |   await page.goto('/')
  60  |   await page.getByRole('button', { name: 'Open menu' }).press('Enter')
  61  |   const mobile = page.getByRole('navigation', { name: 'Mobile navigation' })
> 62  |   await expect(mobile.getByRole('link', { name: 'Home' })).toBeFocused()
      |                                                            ^ Error: expect(locator).toBeFocused() failed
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
  153 |         return json(route, { id: 'draft-1' }, 201)
  154 |       }
  155 |       if (method === 'PATCH') {
  156 |         saved = { ...saved, ...request.postDataJSON() }
  157 |         return json(route, [{ id: 'draft-1' }])
  158 |       }
  159 |       return json(route, saved ? [saved] : [])
  160 |     }
  161 |     if (pathname.endsWith('/contact_enquiries')) {
  162 |       if (method === 'PATCH') {
```