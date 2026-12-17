# OPTION 01: HERITAGE PRESTIGE (Luxury, dark, real estate first)

Build a premium, fully animated, responsive website for KHARAL'S VENTURES (SMC-PRIVATE) LIMITED, an Islamabad company that does three things: (1) real estate buying, selling and renting, (2) construction and development, and (3) government and public-sector contracting (bidding on tenders). This design direction is called "Heritage Prestige". It should feel like a luxury property developer: dark, elegant, high-end.

## TECH STACK
- React + Vite (or Next.js 14 App Router) + Tailwind CSS
- GSAP + ScrollTrigger for animation, Lenis for smooth scrolling, Swiper for sliders
- All content (properties, projects, tenders) in JSON files so it is easy to edit later
- Fully responsive (mobile-first), Lighthouse 90+, lazy-loaded images, respect prefers-reduced-motion

## BRAND (do not change)
- Deep navy #082B36 (dominant background), lighter navy #0E3A47 (cards), bronze #AA784E (primary accent), light bronze #C99A6B (text accents), warm ivory #F6F1E7 (text and light panels)
- Headings: Cinzel (serif, uppercase feel). Body: Montserrat. Accent serif: Libre Baskerville.
- Use the uploaded logo files exactly as they are: never stretch, recolour or redraw. Header uses the KV monogram plus the wordmark "KHARAL'S" with "VENTURES" letter-spaced underneath.
- Style: thin bronze lines, generous spacing, square corners, uppercase letter-spaced labels (letter-spacing 0.3em), architectural feel.

## CONTACT DETAILS (use everywhere: header top bar, footer, contact page)
- Phone / WhatsApp: 0334-2222661
- Email: info@kharalsventures.com
- Offices: J Block, Gulberg Residencia, Islamabad | Main GT Road near Fresco Sweet, DHA-2, Islamabad
- CEO: Rai Mehtab Hussain Kharal | Director: Bilal Pervaiz Chatta
- SECP CUIN 0369729 | NTN K740698
- Values: Trust · Premium Quality · Progress · Relationships
- Tagline: INNOVATION | GROWTH | COMMUNITY | IMPACT

## HOMEPAGE: SECTION BY SECTION
1. Top utility bar (38px, thin bottom border): phone and email on the left; on the right "Tenders | Careers | اردو" (a language toggle).
2. Header (transparent over the hero, turns solid navy with blur on scroll, hides on scroll-down and shows on scroll-up). Logo on the left. Uppercase nav: Home, About, Properties, Construction, Govt. Projects, Gallery, Contact. On the right, an outlined bronze button "Book a Site Visit".
3. HERO, full screen:
   - Background: a slow-zooming (Ken Burns) night photo of an Islamabad skyline or luxury home, under a navy gradient overlay (left 96% opacity, fading to transparent on the right).
   - Eyebrow with a bronze line: "REAL ESTATE · CONSTRUCTION · CONTRACTING"
   - H1 in Cinzel, about 74px: "Where Vision / Becomes LANDMARK" (LANDMARK in bronze)
   - Paragraph: "Premium homes, trusted construction and public-sector projects — delivered with integrity by Kharal's Ventures, Islamabad."
   - Buttons: "Explore Properties →" (solid bronze) and "Our Projects" (outline)
   - A vertical slide counter "01 — 04" on the right edge; the hero is a 4-slide slider (homes, construction, government works, investment).
   - Property search panel docked at the bottom of the hero, ivory background, with tabs above it: BUY | SELL | RENT | CONSTRUCTION QUOTE. Fields: Location (DHA Phase 2, Gulberg Residencia, Bahria Enclave, B-17…), Property Type, Size (Marla/Kanal), Budget (PKR Lac/Crore). Then a navy "SEARCH →" block. The CONSTRUCTION QUOTE tab swaps the fields to: Plot Size, Covered Area, Grey Structure / Turnkey, City.
4. Featured Properties (navy section): eyebrow "CURATED LISTINGS", title "Featured Properties", "View All Properties →" button. Show 3 cards in a grid. Each card has an image, a bronze tag (FOR SALE / NEW BUILD), a name in Cinzel, location with a dot, a meta row (Beds, Marla/Kanal, "Verified ✓") and the price in bronze Cinzel ("PKR 6.5 Crore").
5. Divisions strip: 4 columns: 01 Buy & Sell Property · 02 Design & Construction · 03 Government Contracts · 04 Investment Advisory. Hovering a column reveals a short description and an arrow.
6. About teaser: split layout. On the left, an image revealed with a clip-path wipe. On the right, the company story and a CEO quote in italic Libre Baskerville.
7. Stats counters (they count up on scroll): Properties Sold, Homes Built, Public Works, Happy Clients. Use placeholder numbers marked with * for the client to replace.
8. Construction showcase: a horizontal Swiper of completed and ongoing projects, with a progress bar.
9. Government projects teaser: 3 recent public-sector works and a "View Tenders" link.
10. Testimonials slider (fade).
11. Contact / Book a Site Visit: a form (Name, Phone, Interest: Buy/Sell/Rent/Construction/Tender, Budget, Message) that also opens WhatsApp with a pre-filled message, plus an embedded map.
12. Footer (navy): full logo, quick links, divisions, both office addresses, phone, email, SECP/NTN numbers, social icons and the tagline row.
- A floating WhatsApp button (green circle, bottom right) on every page, linking to https://wa.me/923342222661

## INNER PAGES
- Properties: grid plus filters (purpose, type, area, price); property detail page with gallery, specs table, location map, payment plan, and "Enquire on WhatsApp" and "Book a Site Visit" buttons.
- Construction: services (grey structure, turnkey, renovation, commercial), process, and a gallery of projects.
- Govt. Projects & Tenders: a table of works (project, department, status pill: Ongoing / Completed / Bid Submitted), registration details, and a company profile PDF download.
- About (story, mission, vision, values, leadership), Gallery (masonry plus lightbox), Blog, Contact.

## ANIMATIONS
- Preloader: the KV monogram draws itself (SVG stroke), the bronze slash drops in, then a curtain splits to reveal the hero.
- Headings reveal line by line from a mask (split text). Bronze lines draw from 0 to full width.
- Images reveal with a clip-path wipe plus a scale from 1.15 to 1.
- Cards lift with a soft bronze glow on hover. Buttons have a fill-sweep hover and a magnetic pull.
- Hero slides cross-fade with a slow Ken Burns zoom. The slide counter animates.
- Page transitions: a navy panel with the monogram wipes across.

## MOBILE
- Full-screen navy menu with staggered links. The hero stacks: headline, then the search card (ivory). The WhatsApp button is always visible. Sliders become swipeable.

## QUALITY
- Semantic HTML, alt text, keyboard-accessible menus, SEO meta and Open Graph tags, schema.org RealEstateAgent + LocalBusiness, sitemap.xml. Use clean, component-based code with comments that say where to change text, images and colours.
