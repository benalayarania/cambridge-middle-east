> **Portfolio build.** This is a front-end website I built for Cambridge Middle East (education consultancy, Doha) from a Figma design. This GitHub Pages copy is a portfolio demo, not the company's official site, and is marked `noindex`. The contact form needs a form endpoint to send anything, so on this demo it shows an error instead of sending. The chat assistant runs in the visitor's browser on this copy: it answers in English or Arabic from prepared conversational replies and the site's own facts, without an AI model, a key or a server. Answers phrased by an AI model need the Node.js server (`npm start`) and a key.
>
> Live demo: https://benalayarania.github.io/cambridge-middle-east/

# Cambridge Middle East – website

React + Vite + TypeScript + Tailwind CSS v4 + React Router + Lucide.
English at `/`, full Arabic (RTL) site at `/ar`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally (static only – no assistant API; use `npm start` for that)
```

## AI assistant (chat widget)

Every page has a chat button (bottom-right). It answers questions about the services, programmes, courses, FAQ and contact details **using only this website's content** (EN / FR / AR, RTL for Arabic) and links to the pages it used. Out of the box it runs **without any API key** (prepared replies plus the site's own facts); add a key in `.env` to let an AI model phrase the answers.

```bash
cp .env.example .env     # then edit .env yourself: AI_PROVIDER, key, model
npm run dev              # site + assistant API together
npm run test:ai          # 27 automated tests (no key needed)
npm run build && npm start   # production server (site + API)
```
Full documentation – architecture, providers, deployment, security, limits: [`docs/AI-ASSISTANT.md`](docs/AI-ASSISTANT.md).

Motion layer (background atmosphere, paper plane) and image notes: [`docs/MOTION-AND-IMAGES.md`](docs/MOTION-AND-IMAGES.md).

## What is in the site (32 routes × 2 languages = 64 pages)

| Area | Routes |
|---|---|
| Home, About, Services (with detail overlays) | `/`, `/about`, `/services` |
| Study Abroad Consultancy, including the study destinations | `/study-abroad` (section `#destinations`; the old `/destinations` address redirects there) |
| Programmes | `/study-abroad/programmes`, `…/undergraduate`, `…/postgraduate` + **5 undergraduate** and **6 postgraduate** subject pages |
| Language courses | `/language-courses`, `…/english`, `…/german` |
| Corporate training | `/training` + **5 sub-pages** |
| Partners, FAQ, Contact, Confirmation, 404 | `/partners`, `/faq`, `/contact`, `/confirmation` |

Every route also exists under `/ar/…` with its own Arabic text and RTL layout
(mirrored nav, arrows, plane, hero gradient, form alignment). The language
switcher keeps you on the same page.

## Where things live

- `src/content/en.ts`, `src/content/ar.ts` – ALL text. `ar.ts` is type-checked against `en.ts`, so a missing key fails the build.
- `src/index.css` – design tokens (`@theme`): navy `#001B4A`, gold `#D9BF82`, red `#A90D1A`, fonts, radii.
- `src/lib/siteConfig.ts` – phone, e-mail, WhatsApp/Facebook/YouTube, form endpoint. **Empty values are simply not rendered** (no dead links).
- `src/data/programmes.ts` – programme areas and training slugs.
- `src/assets/images/` – your supplied images, converted to optimised WebP.

## Contact form

The form validates (name, phone, e-mail, service, date not in the past) and posts JSON to
`VITE_FORM_ENDPOINT`. Without an endpoint:

- `npm run dev` lets you walk through the flow, and the confirmation page says plainly that the enquiry was **not sent**.
- A production build shows an error and does **not** go to the confirmation page.

## Honest status – read before launch

The Figma file could only be viewed read-only in a browser (the Figma connector was denied access),
at low zoom. So:

1. **Verified from Figma:** page structure, navigation, homepage/about layout, the 6 study-abroad stages, corporate delivery options,
   the "Health, Education and Social Sciences" and "Engineering and Architecture" subject lists, the confirmation wording, FAQ layout, partner names (UNESCO, Cambridge Training College Britain, SRH).
2. **Draft text** (no notice is shown to visitors): the other 9 programme subject lists, training topics,
   FAQ answers, About/vision/mission copy, the 20 German study-city tiles, language-course descriptions.
   Nothing invented as an admission requirement, university partnership or accreditation.
3. **Not available:** exact Design System values (fonts/sizes/spacing were approximated), partner logos, real phone/e-mail/social links,
   Terms/Privacy/Disclaimer text (links omitted rather than pointing nowhere), the Doha skyline image is only 805 px wide (looks soft on very large screens).


## Accessibility and UX checks (ui-ux-pro-max pass)

The site keeps the Figma brand (navy / gold / red); the skill's rules were applied on top of it:

- Focus ring is a two-tone navy + white halo that stays visible on white, cream, navy and photo backgrounds. Focus moves to the page content after navigating, the dialogs return focus to their opener.
- Touch targets are at least 44 px on phones (buttons, FAQ tabs, mobile menu, language switch, footer logo).
- Muted text raised to at least 4.5:1 contrast; no text below 12 px.
- Every photo declares its width and height (no layout shift); pages are code-split by route.
- `prefers-reduced-motion` disables transitions, fade-ins and smooth scrolling.
- Forms: visible labels, errors next to fields with `aria-describedby`, `role="alert"` summary, values kept on error.

## Premium redesign (motion layer)
- **No new dependencies.** All motion is hand-written CSS plus small `requestAnimationFrame` / `IntersectionObserver` code, and it all respects `prefers-reduced-motion`.
- `src/components/FlyingPlane.tsx`: paper plane that flies a curved loop path with a progressive trail (mirrored in Arabic).
- `src/components/DestinationCarousel.tsx`: infinite carousel with a sharp centre card and blurred, smaller side cards. It has autoplay, drag/swipe, arrows, dots and a pause button, and pauses on hover and focus.
- `src/components/motion.tsx`: `FrameWord` (gold frame that draws itself on hover or tap), `SplitWords` (staggered headline), `TiltCard` (3D hover).
- `src/components/LocationCard.tsx`: the clickable address, which opens `siteConfig.mapsUrl` (`https://maps.app.goo.gl/nL3Kcp6zHGFBoGbv9`) in a new tab. The map drawing on the card is decorative, not a real map. For a real embedded map, add an iframe using Google Maps "Share → Embed a map".
- **SEO:** page titles and descriptions are set per page. `canonical`, `hreflang` and `og:image` are emitted only when you set `VITE_SITE_URL` (e.g. `VITE_SITE_URL=https://your-domain.com npm run build`).
- Hero photo: `src/assets/images/hero-graduate.webp`. Replace it with a transparent cut-out PNG/WebP for an even cleaner blend if you have one.
