# DaKa World

Laravel serves the React website and workspace. MySQL stores accounts, listings, enquiries, and careers. Static page copy, service explanations, and design assets stay in code.

## Local setup

Use PHP 8.3 or newer, Composer, Node 22.12 or newer, and MySQL/MariaDB.

```sh
composer install
npm ci
cp .env.example .env
php artisan key:generate
```

Set the root `.env` to `APP_ENV=local` and `APP_URL=http://localhost:8000`. For XAMPP, create the empty database in phpMyAdmin:

```sql
CREATE DATABASE IF NOT EXISTS daka_world
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Configure the connection using your actual local credentials:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=daka_world
DB_USERNAME=root
DB_PASSWORD=
```

An empty password applies only if your local installation uses it. Finish setup:

```sh
php artisan migrate
npm run build
php artisan serve
```

After frontend edits, run `npm run build` and refresh. Tables are managed through versioned migrations. Keep existing application keys when upgrading an installation.

## Administration

```sh
php artisan daka:create-admin
```

The command prompts for administrator details and password. Sign in at `/workspace`. Public registration creates customer accounts. Administrators manage listings, enquiries, accounts, and careers. Customers see their own listings and enquiries. Admin replies appear in the customer enquiry history. Email delivery and password recovery are not configured.

Career draft, closed, archived, future publication, and expired deadline records are excluded from public pages, public APIs, and the sitemap. The admin career form controls publication and closing dates. The `/careers` page, `/#careers`, and `/careers/{slug}` use the same careers table.

The Local and Digital Marketplace use `/api/listings`. Only published listings from active accounts appear publicly. Creating or editing a listing requires admin review. Photos support JPG, PNG, and WebP up to 2 MB. Uploaded files live under `public/uploads/listings/` and their paths are stored in MySQL.

Public enquiry forms and the customer dashboard save to the enquiries table. Guest enquiries store the supplied contact details. Signed-in enquiries link to the current user's account. Database permissions, validation, CSRF checks, and submission limits run in Laravel.

## Public settings

`VITE_SITE_URL` sets the build-time canonical origin. Use the same HTTPS origin in `APP_URL`. Optional frontend settings are `VITE_FINANCIAL_HUB_URL`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS`, and `VITE_LINKEDIN_URL`. Every `VITE_` value is public.

## Deployment to PHP hosting

Set production database credentials in the root `.env`, along with `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL`, and `SESSION_SECURE_COOKIE=true` for HTTPS. Install Composer dependencies, build the frontend, and apply migrations:

```sh
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan config:clear
php artisan migrate --force
```

Back up the database and `public/uploads/` before upgrading. PHP needs write access to `storage/`, `bootstrap/cache/`, and `public/uploads/`. Node is needed on the build machine only.

When possible, set the document root to the project's `public/` directory. For Apache hosting with a fixed `public_html`, upload the project deployment files into `public_html`, including both root `index.php` and `.htaccess`, plus the entire `public/` directory and its `.htaccess`. The root rules route requests through the public entry point and block private files. They require Apache 2.4, mod_rewrite, and rewrite overrides.

For a separate private checkout at `~/repositories/daka-website`, copy public contents beside the root entry point in `public_html`. The root entry point supports that path. Confirm private dotfiles return 403 before using production credentials. Test the public pages, account registration, listing review, enquiry reply, and careers on the live server.

## Verification

```sh
npm run lint
npm test
npm run test:e2e
```

Browser tests build the frontend and start Laravel with an isolated temporary SQLite database. They verify public career visibility, admin career changes, customer access restrictions, enquiry persistence, and phone/desktop layouts. Tests do not use the configured application database.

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

## Installation without a server terminal

Build and install Composer dependencies locally before uploading. Keep your existing online APP_KEY when upgrading. Upload the PHP app, vendor directory, prepared public assets, and storage/pages. Avoid uploading local sessions, logs, cached config, test files, or local account data.

1. Create a database and database user in the hosting control panel. Open that database in phpMyAdmin.
2. For a new empty database, import `database/sql/daka_world_schema.sql`. It creates the schema and Laravel migration history, with no customer data. Do not import this initial schema over an existing populated database.
3. Keep `.env` in `public_html` beside `index.php` and upload it as a hidden file when setting up a new server. Use the online database credentials, correct APP_URL, APP_ENV=production, APP_DEBUG=false, and SESSION_SECURE_COOKIE=true on HTTPS. When updating an existing server, preserve its APP_KEY and online database values; do not overwrite it with the local XAMPP `.env`. Do not upload a local bootstrap/cache/config.php.
4. Register your own account through the online website. In phpMyAdmin, edit `database/sql/promote_admin.sql` to use that exact registered email, then run it. Sign out and sign in again to see the admin workspace. No password hashes need copying or manual creation.
5. Ensure PHP can write storage, bootstrap/cache, and public/uploads. Verify public browsing, registration, listing approval and closure, enquiries, and careers through the browser. Check that `/api/careers` and `/api/listings` return HTTP 200; Apache must route these paths through Laravel rather than forbid the old `api/` source directory.

Future schema changes should remain versioned migrations, with a corresponding upgrade SQL script for hosting without terminal access. The initial SQL export can be regenerated locally after migrations with `php scripts/export-schema.php`.

Contact information is currently labelled as sample data. Replace VITE_CONTACT_EMAIL, VITE_CONTACT_PHONE, and VITE_CONTACT_ADDRESS with real values and rebuild before handover. Current policy wording describes the implemented data flow, with the [PDPC website privacy-notice guidance](https://www.pdpc.go.tz/media/media/Privacy_Notice__for_Websites-_PDPC_F7PJVT9.pdf) used as a reference for its structure.
