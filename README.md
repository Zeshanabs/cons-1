# Kharal's Ventures: Option 01 "Heritage Prestige"

Luxury, dark, real-estate-first website for **Kharal's Ventures (SMC-Private) Limited**, Islamabad.
Built with React 18, Vite 5, Tailwind CSS 3, React Router, GSAP + ScrollTrigger, Lenis and Swiper.
The full design brief is in `PROMPT.md`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5171
npm run build    # production build in /dist
npm run preview  # serve the build on port 5171
```

Deploy `dist/` to any static host. `public/_redirects` handles SPA routing on Netlify
(on other hosts, rewrite all paths to `/index.html`).

## Pages

`/` home · `/about` · `/properties` (filters) · `/properties/:slug` (detail) · `/construction` ·
`/govt-projects` (works table + PDF) · `/gallery` (masonry + lightbox) · `/blog` · `/blog/:slug` ·
`/contact` · `/careers` · 404.

## Where things live

| What | Where |
| --- | --- |
| Company details, phone, email, offices, leadership, dropdown options, page photos | `src/data/site.json` |
| Hero slides (4 photos) | `src/data/hero.json` |
| Property listings (detail pages, payment plans, specs) | `src/data/properties.json` |
| Construction services, process, projects | `src/data/projects.json` |
| Government works, registration details | `src/data/tenders.json` |
| Stats counters | `src/data/stats.json` (set `"sample": false` to remove the `*`) |
| Testimonials / blog / gallery / careers | `src/data/testimonials.json`, `posts.json`, `gallery.json`, `careers.json` |
| Brand colours & fonts | `tailwind.config.js` (`navy`, `bronze`, `ivory`) + Google Fonts link in `index.html` |
| Navigation labels (English / Urdu) | `src/context/Lang.jsx` |
| SEO meta, Open Graph, JSON-LD schema | `index.html` (each page also sets its title in its page file) |
| Sitemap / robots | `public/sitemap.xml`, `public/robots.txt` |
| Company profile PDF | `public/docs/company-profile.pdf` (placeholder: replace with the real file) |

Everything marked **Sample** or with `*` (listings, stats, testimonials, works, posts, jobs) is
placeholder content: replace it before launch.

## Swapping the logo

The logo files in `public/logo/` are **placeholders**. Drop the official SVGs in with the same names:
`kv-monogram.svg`, `kv-monogram-navy.svg`, `logo-light.svg`, `logo-navy.svg`. They are shown with
fixed height and `object-contain`, so they never stretch.
The preloader and page transition draw the monogram from an inline SVG in
`src/components/Monogram.jsx`: paste the official monogram paths there too (keep the
`data-draw` / `data-slash` attributes so the stroke animation still works).

## Swapping images

All photos are Unsplash URLs stored in the JSON files above. Replace a URL with your own
(any absolute URL, or a file in `public/` such as `/images/home.jpg`). Unsplash URLs get automatic
responsive `srcset`s; other URLs are used as-is.

## Forms

There is no backend. The "Book a Site Visit" form validates, then opens WhatsApp
(`wa.me/923342222661`) with the details pre-filled. To also receive emails, connect a form service
(e.g. Formspree) in `src/components/ContactForm.jsx`.

## Motion & accessibility

Preloader (monogram stroke draw, slash drop, curtain split), page-transition panel, split-line
headings, bronze line draws, clip-path image reveals, count-up stats, magnetic + fill-sweep buttons,
Ken Burns hero. Everything is disabled or reduced with `prefers-reduced-motion`. Menus, tabs,
lightbox and sliders are keyboard accessible.
