# DaKa World

A corporate website for DaKa World. The public site covers Home, About Us, Financial Hub, Careers and Contact. Administrators use `/admin/login` to manage opportunities and enquiries.

## Local development

Use Node.js 22.12 or newer.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

To run the PHP-hosted site on localhost, use PHP 8.3+ and Composer:

```sh
composer install
cp .env.example .env
php artisan key:generate
npm run build
php artisan serve
```

Open http://127.0.0.1:8000. After editing the frontend, run `npm run build` and refresh the page. Keep the Artisan server running.

The public pages can be reviewed with an empty environment file. Careers show the empty state, the contact form reports that online submissions are unavailable, and the Financial Hub links to a registration enquiry.

| Variable | Value |
| --- | --- |
| `VITE_SITE_URL` | Canonical HTTPS origin of the published website |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `VITE_FINANCIAL_HUB_URL` | Verified HTTPS registration URL for the separate Financial Hub portal |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile widget site key |
| `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS`, `VITE_LINKEDIN_URL` | Optional verified public company details |

Every `VITE_` variable is public. Keep the Supabase service key, Turnstile secret and rate-limit secret in Supabase.

## Supabase setup

1. Create or select a Supabase project. In Authentication settings, disable public sign-ups.
2. Link the Supabase CLI to the project and apply the database migration.
3. Create a Cloudflare Turnstile widget for the website hostname. Set the widget site key in the frontend and its secret in Supabase.
4. Set `CONTACT_ALLOWED_ORIGINS` to the comma-separated origins authorised to submit enquiries. Include the scheme and any port. Omit paths and trailing slashes. Set `CONTACT_RATE_SECRET` to a randomly generated value of at least 32 characters.
5. Deploy the `contact-submit` function. The repository config enables anonymous invocation. The function checks the request origin, validates the submission and verifies Turnstile before calling a service-only Postgres function. The database enforces atomic email, network and overall rate limits. Network limits apply when the gateway provides the client IP.

```sh
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
supabase secrets set --env-file /path/to/private-edge-secrets.env
supabase functions deploy contact-submit
```

The hosted Edge Function uses the named Supabase secret key `default` when available, with support for the platform's legacy service role key. See [Supabase Edge Function authentication](https://supabase.com/docs/guides/functions/auth) and [Cloudflare Turnstile server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

### Provision an administrator

Create a user through the Supabase Authentication dashboard. Confirm the email and set the initial credentials securely. Provision the administrator profile in the Supabase SQL editor using that user's Auth ID.

```sql
insert into public.profiles (id, full_name, role)
values ('AUTH_USER_UUID', 'Administrator name', 'admin')
on conflict (id) do update
set full_name = excluded.full_name, role = excluded.role;
```

The administrator can sign in at `/admin/login`. To revoke access, set the user's `profiles.role` to `member`. The database evaluates the role on each protected operation. Only eligible published jobs are public. Deadlines remain open through the indicated date in Dar es Salaam time. For `JobPosting` eligibility, enter an explicit Tanzanian location such as `Dar es Salaam, Tanzania` and include application instructions or an HTTPS application URL.

## Deploy to Vercel

1. Import the repository as a Vite project and set the frontend environment variables for the appropriate deployment environment. Set `VITE_SITE_URL` to the final production origin.
2. Deploy. `npm run build` creates the static site in `dist` and the public rendering bundle in `server-dist`. Vercel serves a job detail page and its metadata from the current public database record, and builds the sitemap from eligible jobs. A closed or missing job returns a 404.
3. Verify the production contact origin, Turnstile hostname, Financial Hub registration URL and administrator permissions. Review the privacy and terms copy and confirm the company contact details before publication.

The static public pages, footer legal pages, robots file and fallback sitemap are prerendered at build time. The Vite preview serves those static outputs. Vercel provides live server rendering for job details and the dynamic sitemap. See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) and [Vercel rewrites](https://vercel.com/docs/routing/rewrites).

## Verification

```sh
npm run typecheck
npm run lint
npm test
npx playwright install chromium --only-shell
npm run test:e2e
npm run build
npm run preview
```

The database suite applies the migration in embedded Postgres and checks career visibility, administrative privileges, enquiry privacy and the rate limit. The browser suite uses deterministic Supabase and Turnstile responses. It checks layouts at 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels, as well as keyboard navigation, filtering, form submission and dashboard workflows. `supabase/tests/policies.sql` can also run in a transaction against a local Supabase project after the migration.

## Visual assets

The logo and mark were extracted from the supplied DaKa artwork because a separate brand file was unavailable. The photographs in [public/media](public/media) were created with the built-in image generation tool and exported as local responsive WebP files. The image generation prompts are recorded below.

<details>
<summary>Image generation prompts</summary>

**Home hero**

Use case photorealistic-natural. Wide landscape hero photograph, for DaKa World Tanzania business website. Respect composition. A confident smiling Tanzanian businesswoman with braided hair and an emerald green tailored blazer occupies the center-right foreground, arms folded naturally. Slightly behind and to her right, a smiling Tanzanian man wearing glasses in a beautifully tailored dark navy suit and tie. Holding a welcoming gaze towards camera. Glass-walled high-rise corporate office overlooking coastal Dar es Salaam on a bright clear morning, blue sky, modern skyline, muted blue and dark green color grading, premium East African editorial business photography, crisp realistic skin texture. Both faces visible in middle upper portion, torso at bottom edge. Wide 3:2 landscape. Full bleed edge to edge real photograph only. No typography, logos, designs, curves, text or watermarks.

**Page heroes**

Use case photorealistic-natural. Create a full-bleed 2 by 2 contact sheet of four entirely independent 3:2 wide photos to be cut apart into corporate website hero images. Overall landscape 3:2. Absolutely no gutters, borders, overlays, graphics, or words. Panels align precisely with canvas midpoint. In the top-left, four Tanzanian business professionals including a woman in a cream hijab and a woman in a forest green blazer collaborating at a laptop in a sunlit high-rise meeting room. In the top-right, the Dar es Salaam waterfront skyline as seen from harbor across blue water, believable recognizable city skyline with iconic twin glass towers, midday sky. In the bottom-left, three smartly dressed East African colleagues smiling as they build a project together around a laptop, warm genuine expressions, glass office with plants. In the bottom-right, a bright editorial shot of a Tanzanian Black woman in a restrained emerald-and-gold patterned outfit leading a financing discussion with a dark navy jacket male colleague over a laptop. Compose all photographs with subjects central to center-right and faces around the upper 40% of their own panels. Premium realistic photography, softly cool bright daylight, cohesive corporate visual language.

**Opportunity and culture cards**

Use case photorealistic-natural. One high-resolution, landscape, precisely aligned 3 columns × 3 rows contact sheet of 9 visually separate widescreen editorial photos for a Tanzanian corporate site, to cut apart. Equal cell sizes, zero spacing, no margins, no borders, logos, overlay, graphic or text. The first row shows a Tanzanian male inventory manager in a yellow safety vest and white hardhat holding a tablet in a warehouse, a wide view of the Dar es Salaam container port with blue cargo cranes and a shipping vessel, and two African professionals reviewing bond documents in a sunlit modern office. The second row shows a friendly smiling Tanzanian male business professional in glasses and a navy sweater in a glass office, two smiling East African colleagues collaborating in a bright workplace over a laptop, and a confident young Tanzanian professional woman with glasses and a navy blazer looking up in a bright office. The third row shows a young Tanzanian woman in a navy work shirt using a barcode scanner in a warehouse, a Tanzanian civil engineer in a bright orange safety vest and white hardhat on a construction site with cranes, and a confident smiling Tanzanian male executive in glasses and a charcoal suit seated in a bright modern office with a laptop, scenic windows and plants. Consistent rich editorial tonality and authentic professional imagery. Each cell has its own independent shot with people appropriate to the subject, framed from chest-up. Aspect ratio overall landscape 3:2.

**About and partnership photographs**

Use case photorealistic-natural. A wide 3:2 contact sheet of precisely four full-bleed and separate landscape 3:2 photographs, 2 columns and 2 rows equal dimensions divided precisely at the center, zero gaps, labels, borders, typography, logos or overlay. Separate shots for a premium Tanzania corporate site. In the top-left, a thoughtful Tanzanian woman in a cream blazer and a man in a subtly patterned navy suit look out above the Dar es Salaam skyline in a sunny glass atrium, both faces around the upper central part of the frame and the city visible on the right. In the top-right, a friendly smiling Tanzanian man in a navy suit and open collar, seated in a modern office with hands folded in foreground, framed mid-torso-up with his face near horizontal center and at 40 percent down. In the bottom-left, a confident young Tanzanian business professional, short neat hair, navy blazer and pale blue shirt, looking slightly off camera with a welcoming smile, seated in sunlight in a contemporary workplace, head fully in frame at 40 percent down. In the bottom-right, a group of three East African professionals having a warm partnership meeting, a woman with braided hair and a forest green blazer smiling, two men wearing navy and gray business casual clothing, laptop visible in foreground, framed from mid-torso up in a glass meeting room, expressive faces near center. Realistic human features, consistent cool bright directional daylight, documentary editorial corporate photography. Distinct subjects for every photo. Make contact sheet geometry exact for cropping.

</details>

## Deploy to PHP hosting

Use PHP 8.3 or newer. Set the production values in the root `.env`, including `APP_ENV=production`, `APP_DEBUG=false`, and the production HTTPS origin in both `APP_URL` and `VITE_SITE_URL`. Configure the existing Supabase variables as needed.

```sh
composer install --no-dev --optimize-autoloader
php artisan key:generate
npm ci
npm run build
```

If you already have a production `APP_KEY`, keep it and skip key generation. PHP must be able to write to `storage/` and `bootstrap/cache/`.

When the host lets you set the document root, point it at this project's `public/` directory. On Apache hosting with a fixed `public_html/`, upload the deployment files directly into `public_html/`, including the root `.htaccess` and the entire `public/` directory with its own `.htaccess`. The root rewrite requires Apache 2.4 with `mod_rewrite` enabled and rewrite overrides allowed. It routes requests through `public/` and blocks direct access to private files.

Upload `.env`, `.htaccess`, `index.php`, `artisan`, `composer.json`, `composer.lock`, `app/`, `bootstrap/`, `config/`, `routes/`, `storage/`, `vendor/`, and `public/`. The React source and Node dependencies are only needed on the machine that builds the site.

Before entering production credentials on a fixed document root, verify that a harmless temporary dotfile at the root returns HTTP 403, then remove it. Verify that the home page and a direct link such as `/about` both load, including their scripts and images.

For local development, use `php artisan serve` from the project root. After frontend edits, run `npm run build` and refresh.

## Local workspace preview

With `APP_ENV=local`, generate an application key if needed, run `npm run build`, and start `php artisan serve`. Select **Sign in** in the homepage header or open `/workspace` directly.

Create a local account, sign in with its email and password, or choose **Try a sample account** to review any of the six roles. New accounts start with empty workspaces. Administrator access is available through the sample account picker, and self-registration only offers the five public roles. Local accounts use hashed passwords and are stored under `storage/app/private/workspace/`. The workspace routes are disabled outside the local environment.

The controller retrieves sample records through `App\Workspace\WorkspaceRepository`. For MySQL, replace the local account store and bind a database-backed repository. Production account verification and recovery still need implementation. The existing public site and administrator sign-in continue using their current data integrations.


The reduced dashboard scope uses a shared customer workspace for all public roles, with listings, enquiries, and profile. Administrator pages cover listings, enquiries, accounts, and profile. Advanced role-specific workflows are excluded from this version.
