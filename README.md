# Dr. Mohamed Hassan Sobeih: Clinic Website & CMS

Bilingual (Arabic / English, full RTL) website and content dashboard for **Dr. Mohamed Hassan Sobeih**, Consultant of General & Laparoscopic Surgery, Giza, Egypt.

- **Backend:** Laravel 12, SQLite or MySQL
- **Frontend:** React 19 + Inertia 2 + TypeScript + Tailwind CSS 4
- **Motion:** GSAP 3 + ScrollTrigger (`@gsap/react`), Lenis smooth scroll (ticked by GSAP), React Bits components (`resources/js/components/reactbits`)
- **Palette:** Navy `#001F5B`, Copper `#B87333`, Cream `#F5DEB3`, Steel blue `#2C4A7C`, Dark copper `#8B4513`

## Public website

| URL | Page |
| --- | --- |
| `/` | Redirects to `/ar` (or `/en` when the browser prefers English) |
| `/{ar\|en}` | Home: hero, credentials marquee, about, key numbers, specialties (pinned horizontal scroll), technology bento, patient journey, testimonials, gallery, clinics, FAQ, booking form, journal |
| `/{ar\|en}/services/{slug}` | Specialty page with booking form |
| `/{ar\|en}/journal`, `/{ar\|en}/journal/{slug}` | Medical articles |
| `/sitemap.xml` | Sitemap for both languages |

SEO: per-page title/description, canonical + `hreflang` alternates, Open Graph tags, JSON-LD (`Physician`, `FAQPage`, `MedicalProcedure`, `MedicalWebPage`), optional Google Analytics ID from the dashboard.

## Dashboard (`/admin`)

Log in at `/login`. Public registration is disabled.

- **Bookings:** filter by status/clinic, search, update status and notes, call or WhatsApp the patient in one click, export CSV (Excel-friendly Arabic)
- **Content (bilingual):** Services, Journal articles, Testimonials, FAQs, Gallery, Clinics, each with images, ordering and publish switches; per-item SEO for services and articles
- **Site settings:** Doctor profile and photos, home hero, about statement, key numbers, technology cards, patient journey steps, contact, social links, SEO defaults

Content was seeded from the doctor's previous website.

## Local setup

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan storage:link
composer run dev        # or: php artisan serve & npm run dev
```

Then open http://localhost:8000 and log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (change the password from Settings after the first login).

## Production

```bash
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan migrate --force
php artisan db:seed --force     # first deploy only
php artisan storage:link
php artisan config:cache route:cache view:cache
```

Set `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://your-domain`, and your database credentials in `.env`.

## Tests

```bash
php artisan test
```

## Notes

- Upload the doctor's portrait in **Dashboard → Doctor & home page → Hero photo**. Until then the site shows a copper monogram.
- Content fields with Markdown support: `## Heading`, `**bold**`, `- list item`, `[link](https://…)`.
- React Bits components are MIT + Commons Clause (free to use in client projects).
