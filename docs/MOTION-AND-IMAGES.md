# Motion layer and image quality – what was done and how to tune it

## Background atmosphere (every `Section`)
`src/components/Ambient.tsx` + the `.amb*` block at the end of `src/index.css`.

* Four calm variants (soft light + dust, dust, floating circles, thin rings). Each section picks one automatically, so neighbouring sections differ slightly but share the same gold-on-cream / gold-on-navy identity.
* Pure decoration: `aria-hidden`, `pointer-events: none`, behind the content (`z-index: -10`, clipped to the section). Nothing can block a click or a scroll (checked: buttons stay clickable under the layer).
* Cheap: only `transform` and `opacity`, no blur filters, no JavaScript animation loop. An IntersectionObserver pauses a section's animations while it is off screen.
* Scroll depth: in Chrome/Edge the shapes drift slightly as a section passes through the screen, using the browser's native **scroll-driven animations** (`animation-timeline: view()`), so there is no scroll listener. Other browsers simply show the slow floating without the scroll link.
* Off switches: `prefers-reduced-motion` stops everything and hides the particles; phones show fewer shapes (`.amb-md` hidden) and smaller glows; devices with ≤ 2 CPU cores, ≤ 2 GB memory or "data saver" get `data-lite` on `<html>` (no particles, no motion).
* Tuning: strengths are the CSS variables at the top of `.amb` (`--amb-glow-o`, `--amb-orb-o`, `--amb-ring-o`, `--amb-dust-a`); positions/sizes/speeds are the `SHAPES` table in `Ambient.tsx`. A page can opt out with `<Section ambient={false}>`.
* Existing motion kept as it was: hero glow/dust/sweep, hero parallax, scroll reveals (each element reveals once and is then left alone), page fade-in, gold frames, card tilt.

## Paper plane (Home, "Explore destinations")
`src/components/FlyingPlane.tsx`.
* About 35 % smaller than before (artwork, colours and position unchanged; slightly larger inside the drawing on phones so it stays legible).
* It flies the curved route **once**, when it scrolls into view, then rests at the end of the route (as in the design) and floats there with a slow bob and a slight tilt (10 s loop, CSS transform only). No fade-out/restart, no per-frame JavaScript after the flight.
* The flight starts just after the part of the route that runs under the headline, so the plane never crosses the text; on phones the drawing has a right margin so the plane stays inside the screen.
* Plays once per browser session (revisiting Home shows it already at rest); reduced-motion visitors see it at rest.

## Images
* Where the Figma export contains a larger version of a picture the site was using at a reduced size, the site now uses the larger original (same crop, WebP re-encode): globe and graduates banners, graduation/graduate-hero cards, the Cologne/NRW photo, the Cologne city card, and the six Training photos. Nothing was upscaled or generated.
* **Honest limit:** the Figma file only contains these pixels. Several originals are small (the city photos are 363–720 px wide, Programme photos for Arts/Dual-study/Health are 250–360 px, the Training hub HR/Leadership photos 306–343 px). They are shown at their best size but will look soft on very large or high-density screens. Real "Full HD" versions would have to come from the photographers / the designer; drop them into `src/assets/images/…` under the same file name.
* Layout shifts (CLS) were measured on 10 key pages × EN/AR × desktop/phone; the worst page was 0.08 (Google's "good" limit is 0.10). Fixed on the way: the footer jumping while a page chunk loads, the partner-logo strip, and the destination carousel's first-paint size.
