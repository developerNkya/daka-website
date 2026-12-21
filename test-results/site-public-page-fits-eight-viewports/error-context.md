# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> public page / fits eight viewports
- Location: tests/site.spec.ts:39:3

# Error details

```
Error: / at 320px

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 320
Received:    328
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
      - generic [ref=e8]:
        - button "Switch to Kiswahili" [ref=e9] [cursor=pointer]:
          - strong [ref=e10]: EN
          - generic [ref=e11]: /
          - generic [ref=e12]: SW
        - button "Open menu" [ref=e13] [cursor=pointer]
  - main [ref=e17]:
    - region "DaKa Fursa. Catch Opportunities." [ref=e18]:
      - img "Illustrative view of Dar es Salaam waterfront and commercial port" [ref=e19]
      - generic [ref=e21]:
        - generic [ref=e22]: Rooted in Tanzania. Connected to the world.
        - heading "DaKa Fursa. Catch Opportunities." [level=1] [ref=e23]:
          - text: DaKa Fursa.
          - generic [ref=e24]: Catch Opportunities.
        - paragraph [ref=e25]: Discover what you need, offer what you have and find your next opportunity. Connect with individuals, businesses, investors and institutions, from your neighbourhood to global markets.
        - generic [ref=e26]:
          - link "Explore opportunities" [ref=e27] [cursor=pointer]:
            - /url: "#opportunities"
          - link "Local Marketplace" [ref=e28] [cursor=pointer]:
            - /url: "#local"
          - link "Financial Hub" [ref=e29] [cursor=pointer]:
            - /url: "#finance"
    - generic [ref=e31]:
      - generic [ref=e32]:
        - paragraph [ref=e33]: Your next opportunity
        - heading "Where do you want to go?" [level=3] [ref=e34]
      - link "Discover locally Buy, sell, rent, find" [ref=e35] [cursor=pointer]:
        - /url: "#local"
        - generic [aria-hidden] [ref=e36]: L
        - generic [ref=e37]:
          - strong [ref=e38]: Discover locally
          - generic [ref=e39]: Buy, sell, rent, find
      - link "Buy or supply Procurement and tenders" [ref=e40] [cursor=pointer]:
        - /url: "#procurement"
        - generic [aria-hidden] [ref=e41]: P
        - generic [ref=e42]:
          - strong [ref=e43]: Buy or supply
          - generic [ref=e44]: Procurement and tenders
      - link "Trade across borders Import and export" [ref=e45] [cursor=pointer]:
        - /url: "#trade"
        - generic [aria-hidden] [ref=e46]: T
        - generic [ref=e47]:
          - strong [ref=e48]: Trade across borders
          - generic [ref=e49]: Import and export
      - link "Explore bond interests Private discovery" [ref=e50] [cursor=pointer]:
        - /url: "#bonds"
        - generic [aria-hidden] [ref=e51]: B
        - generic [ref=e52]:
          - strong [ref=e53]: Explore bond interests
          - generic [ref=e54]: Private discovery
    - generic [ref=e56]:
      - generic [ref=e57]:
        - generic [ref=e58]:
          - generic [ref=e59]: Commercial opportunities
          - heading "Find the opportunity that moves you forward." [level=2] [ref=e60]
        - paragraph [ref=e61]: DaKa brings opportunity discovery, commercial connections and access to specialist services into one ecosystem. Start with something you need nearby, a tender, a sourcing requirement or an interest in an existing bond.
      - generic [ref=e62]:
        - article [ref=e63]:
          - link [aria-hidden] [ref=e64] [cursor=pointer]:
            - /url: "#local"
          - generic [ref=e66]:
            - heading "Local Marketplace" [level=3] [ref=e67]
            - paragraph [ref=e68]: Browse freely, discover local goods and services, sell or rent a property, promote a business, or post what you are looking for. Prices are optional.
            - link "Explore local opportunities" [ref=e69] [cursor=pointer]:
              - /url: "#local"
        - article [ref=e70]:
          - link [aria-hidden] [ref=e71] [cursor=pointer]:
            - /url: "#procurement"
          - generic [ref=e73]:
            - heading "Procurement & Supply Chains" [level=3] [ref=e74]
            - paragraph [ref=e75]: Discover relevant tenders, request comparable quotations and connect with potential suppliers. Businesses can also explore demand for the goods and services they offer.
            - link "Explore procurement" [ref=e76] [cursor=pointer]:
              - /url: "#procurement"
        - article [ref=e77]:
          - link [aria-hidden] [ref=e78] [cursor=pointer]:
            - /url: "#trade"
          - generic [ref=e80]:
            - heading "International Trade" [level=3] [ref=e81]
            - paragraph [ref=e82]: Connect importers and exporters around specific goods, quantities, destinations and commercial requirements, and explore access to new international markets.
            - link "Explore international trade" [ref=e83] [cursor=pointer]:
              - /url: "#trade"
        - article [ref=e84]:
          - link [aria-hidden] [ref=e85] [cursor=pointer]:
            - /url: "#bonds"
          - generic [ref=e87]:
            - heading "Bond Secondary Market" [level=3] [ref=e88]
            - paragraph [ref=e89]: Explore potential buying and selling interests in existing bonds through confidential discovery. Execution and settlement remain with authorised intermediaries.
            - link "Explore bond opportunities" [ref=e90] [cursor=pointer]:
              - /url: "#bonds"
      - generic [ref=e91]:
        - generic [ref=e92]:
          - strong [ref=e93]: One marketplace. Many possibilities.
          - paragraph [ref=e94]: Explore buyer requests, supplier offers, tenders and international orders in the business marketplace.
        - link "Explore the Digital Marketplace" [ref=e95] [cursor=pointer]:
          - /url: "#marketplace"
    - generic [ref=e97]:
      - generic [ref=e98]:
        - generic [ref=e99]: Financial Hub
        - heading "Finance the opportunity. Deliver with confidence." [level=2] [ref=e100]: Finance the opportunity.Deliver with confidence.
        - paragraph [ref=e101]: An opportunity is only as valuable as your ability to act on it. The Financial Hub is designed to connect businesses and project owners with prospective financing providers, while each provider retains full responsibility for its own financing decisions.
        - list [ref=e102]:
          - listitem [ref=e103]: Purchase order financing
          - listitem [ref=e104]: Supplier funding and working capital
          - listitem [ref=e105]: Project financing enquiries
        - link "Discover Financial Hub" [ref=e106] [cursor=pointer]:
          - /url: "#finance"
        - paragraph [ref=e107]: Financing is subject to independent assessment and approval by the relevant provider.
      - img "Entrepreneur discussing funding with a financial professional" [ref=e109]
    - generic [ref=e111]:
      - generic [ref=e112]:
        - generic [ref=e113]: Your pathway
        - heading "Designed around the way you do business." [level=2] [ref=e114]
        - paragraph [ref=e115]: Different ambitions require different pathways. Choose your role to see how DaKa World is designed to connect you with the next step.
        - img "Business owners and professionals meeting in a logistics workplace" [ref=e116]
      - generic [ref=e117]:
        - tablist "Choose your role" [ref=e118]:
          - tab "Individual" [ref=e119] [cursor=pointer]
          - tab "Buyer" [selected] [ref=e120] [cursor=pointer]
          - tab "Supplier" [ref=e121] [cursor=pointer]
          - tab "Investor" [ref=e122] [cursor=pointer]
          - tab "Partner" [ref=e123] [cursor=pointer]
        - tabpanel "Buyer" [ref=e124]:
          - heading "Find the right supplier." [level=3] [ref=e125]
          - paragraph [ref=e126]: Whether you are sourcing goods or managing institutional procurement, define your needs and explore a more structured route to commercial responses.
          - generic [ref=e127]:
            - generic [ref=e128]:
              - generic [aria-hidden] [ref=e129]: ✓
              - generic [ref=e130]:
                - generic [ref=e131]: Define your requirements
                - paragraph [ref=e132]: Describe your product, specifications, budget and timing.
            - generic [ref=e133]:
              - generic [aria-hidden] [ref=e134]: ✓
              - generic [ref=e135]:
                - generic [ref=e136]: Explore relevant suppliers
                - paragraph [ref=e137]: Identify suitable commercial counterparts and comparable offers.
            - generic [ref=e138]:
              - generic [aria-hidden] [ref=e139]: ✓
              - generic [ref=e140]:
                - generic [ref=e141]: Move toward an order
                - paragraph [ref=e142]: Agree terms with the supplier and explore financing where needed.
          - button "Start a buying enquiry" [ref=e143] [cursor=pointer]
    - generic [ref=e145]:
      - generic [ref=e146]:
        - generic [ref=e147]:
          - generic [ref=e148]: How DaKa works
          - heading "From discovery to growth." [level=2] [ref=e149]
        - paragraph [ref=e150]: A connected commercial journey that clarifies the next responsible party at every stage.
      - generic [ref=e151]:
        - generic [ref=e152]:
          - heading "Discover" [level=3] [ref=e153]
          - paragraph [ref=e154]: Find relevant opportunities and requirements.
        - generic [ref=e155]:
          - heading "Connect" [level=3] [ref=e156]
          - paragraph [ref=e157]: Engage with suitable counterparties.
        - generic [ref=e158]:
          - heading "Transact" [level=3] [ref=e159]
          - paragraph [ref=e160]: Agree commercial terms through the appropriate parties.
        - generic [ref=e161]:
          - heading "Finance" [level=3] [ref=e162]
          - paragraph [ref=e163]: Explore capital through relevant financing partners.
        - generic [ref=e164]:
          - heading "Grow" [level=3] [ref=e165]
          - paragraph [ref=e166]: Expand your business, network and market reach.
    - generic [ref=e168]:
      - generic [ref=e169]:
        - generic [ref=e170]: Our purpose
        - heading "Rooted in Tanzania. Built for a connected world." [level=2] [ref=e171]: Rooted in Tanzania.Built for a connected world.
        - paragraph [ref=e172]: DaKa means “Catch”. DaKa Fursa expresses our belief that opportunity should be easier to discover and pursue, whether you are an individual, a small trader or a large institution.
        - link "Get to know DaKa" [ref=e173] [cursor=pointer]:
          - /url: "#about"
      - generic [ref=e174]:
        - generic [ref=e175]:
          - heading "Our mission" [level=4] [ref=e176]
          - paragraph [ref=e177]: Make it easier to discover opportunities, connect with trustworthy counterparts and turn enquiries into commercial transactions.
        - generic [ref=e178]:
          - heading "Our vision" [level=4] [ref=e179]
          - paragraph [ref=e180]: Build a global network where individuals and businesses of every size can discover demand, reach markets, find suppliers and access relevant services from Tanzania and beyond.
    - generic [ref=e182]:
      - generic [ref=e184]:
        - generic [ref=e185]: The wider ecosystem
        - heading "Technology and intelligence for growth." [level=2] [ref=e186]
      - generic [ref=e187]:
        - article [ref=e188]:
          - generic [ref=e189]: DAKA TECHNOLOGIES
          - heading "Technology Solutions" [level=3] [ref=e190]
          - paragraph [ref=e191]: Independent technology expertise in enterprise software, integration, automation and digital infrastructure.
          - link "Explore technology solutions" [ref=e192] [cursor=pointer]:
            - /url: "#technology"
        - article [ref=e193]:
          - generic [ref=e194]: PLANNED CAPABILITY
          - heading "Data & Intelligence" [level=3] [ref=e195]
          - paragraph [ref=e196]: Explore the future of market intelligence, opportunity monitoring and actionable commercial data.
          - link "Discover data and intelligence" [ref=e197] [cursor=pointer]:
            - /url: "#intelligence"
    - generic [ref=e199]:
      - generic [ref=e200]:
        - generic [ref=e201]: Understanding DaKa
        - heading "A little more about how we connect opportunity." [level=2] [ref=e202]
        - paragraph [ref=e203]: Practical answers to questions individuals, businesses and institutions may have before taking their next step.
      - generic [ref=e204]:
        - group [ref=e205]:
          - generic "Who is DaKa World designed for?" [ref=e206] [cursor=pointer]
          - paragraph [ref=e208]: "Everyone: individuals exploring or trading locally, service providers, small and large businesses, procurement teams, suppliers, importers, exporters, institutions and investors seeking commercial connections. Our initial focus is Tanzania, with an ambition to reach markets across Africa and beyond."
        - group [ref=e209]:
          - generic "Can I browse and post without registering?" [ref=e210] [cursor=pointer]
        - group [ref=e212]:
          - generic "What makes DaKa different from a conventional marketplace?" [ref=e213] [cursor=pointer]
        - group [ref=e215]:
          - generic "Does DaKa lend money or guarantee financing?" [ref=e216] [cursor=pointer]
        - group [ref=e218]:
          - generic "Can I trade bonds directly through DaKa?" [ref=e219] [cursor=pointer]
        - group [ref=e221]:
          - generic "How do DaKa World and DaKa Technologies differ?" [ref=e222] [cursor=pointer]
    - generic [ref=e225]:
      - generic [ref=e226]:
        - heading "Let's create opportunities together." [level=2] [ref=e227]
        - paragraph [ref=e228]: "Banks, institutions, commercial networks and specialist providers: explore how your expertise can connect with the DaKa World ecosystem."
      - link "Explore partnerships" [ref=e229] [cursor=pointer]:
        - /url: "#partnerships"
  - contentinfo [ref=e230]:
    - generic [ref=e232]:
      - generic [ref=e233]:
        - generic [ref=e234]:
          - link [ref=e235] [cursor=pointer]:
            - /url: "#home"
            - img "DaKa World" [ref=e236]
          - paragraph [ref=e237]: DaKa Fursa. Catch Opportunities.
          - paragraph [ref=e238]: Connecting businesses, people and institutions to markets, opportunities and capital from Tanzania to the world.
        - generic [ref=e239]:
          - heading "Opportunities" [level=4] [ref=e240]
          - generic [ref=e241]:
            - link "Local Marketplace" [ref=e242] [cursor=pointer]:
              - /url: "#local"
            - link "Procurement" [ref=e243] [cursor=pointer]:
              - /url: "#procurement"
            - link "International Trade" [ref=e244] [cursor=pointer]:
              - /url: "#trade"
            - link "Bond Secondary Market" [ref=e245] [cursor=pointer]:
              - /url: "#bonds"
            - link "Digital Marketplace" [ref=e246] [cursor=pointer]:
              - /url: "#marketplace"
            - link "Financial Hub" [ref=e247] [cursor=pointer]:
              - /url: "#finance"
        - generic [ref=e248]:
          - heading "The ecosystem" [level=4] [ref=e249]
          - generic [ref=e250]:
            - link "About DaKa" [ref=e251] [cursor=pointer]:
              - /url: "#about"
            - link "Technology Solutions" [ref=e252] [cursor=pointer]:
              - /url: "#technology"
            - link "Data & Intelligence" [ref=e253] [cursor=pointer]:
              - /url: "#intelligence"
            - link "Partnerships" [ref=e254] [cursor=pointer]:
              - /url: "#partnerships"
            - link "Careers" [ref=e255] [cursor=pointer]:
              - /url: "#careers"
        - generic [ref=e256]:
          - heading "Connect with DaKa" [level=4] [ref=e257]
          - paragraph [ref=e258]: Dar es Salaam, Tanzania
          - button "Register interest" [ref=e260] [cursor=pointer]
          - link "Contact and enquiries" [ref=e262] [cursor=pointer]:
            - /url: "#contact"
      - generic [ref=e263]:
        - generic [ref=e264]: © 2026 DaKa World. All rights reserved.
        - generic [ref=e265]:
          - link "Privacy principles" [ref=e266] [cursor=pointer]:
            - /url: "#privacy"
          - link "Operating principles" [ref=e267] [cursor=pointer]:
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
> 50  |       expect(dimensions.content, `${path} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport)
      |                                                           ^ Error: / at 320px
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
```