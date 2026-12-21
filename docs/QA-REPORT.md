# QA report (updated 19 Dec 2026)

## Pages rebuilt to follow their Figma frame in this round
Services (EN+AR), FAQ (EN layout from Figma 07; AR layout from Arabic frame), Contact Arabic (Arabic frame 07), Confirmation (640×520 modal), 404 (no Figma frame exists).

## Automated results (test copy of the project, same files as `Desktop\cambridge-middle-east`)
| Check | Result |
|---|---|
| Page loads at 390 / 768 / 1440 px, all 33 routes, EN + AR (198 loads): console errors, broken images, sideways scrolling, wrong `dir`, missing `h1` | 0 issues |
| 11 main pages × 1366 / 1024 / 768 / 390 / 375 px, EN + AR (110 loads) | 0 issues |
| Layout shift (CLS) on 10 routes, 1440 / 1366 / 1024 / 768 / 390 / 375 px, EN + AR | worst 0.045 (limit for "good" is 0.1) |
| Ambient animations running at once | at most 46 (desktop) / 36 (mobile); paused when off-screen; off with reduced motion |
| Arabic contact form: empty submit shows error; filled form + calendar date → Arabic confirmation page | works |
| AI assistant tests | 27 / 27 pass |

## `useLang must be used inside LangProvider`
Seen once in the browser console of the real localhost, labelled "from an earlier page load". It appears only in the development server when many files are replaced while a page is open (hot reload re-evaluates `i18n.tsx` while `Layout.tsx` still holds the old context). Fresh page loads on the real localhost and on the test copy show no error, and a live edit of a content file did not reproduce it. It cannot happen in the built site. Fix if you ever see it: reload the page.

## Bug found and fixed
The Home page browser-tab title was "Cambridge Middle East | education consultancy|in doha for" (it was built from the hero line break marker). It is now "Cambridge Middle East | Education Consultancy in Doha for Admission to German Universities" (Arabic equivalent too).

## Not yet done
Figma comparisons of About (3), Undergraduate / Postgraduate programmes, Training, Partners, German course, Arabic About / Destinations / Partners / service overlays; side-by-side screenshot pairs; real-localhost re-check of the last changes. Reason: the Figma frames can only be read through the browser pane on your computer, and the computer went offline.

## Update (Pack 5): the `useLang must be used inside LangProvider` error is now explained and fixed

* **When it appeared:** only in the development server (`npm run dev`), after several source files were replaced while a page was open (for example when a batch of files was copied into the project). The page could turn blank until reloaded. It could not happen in the built site.
* **Cause:** `src/lib/i18n.tsx` created the language context object and also imported the content files. When a content file or `Layout.tsx` was hot-updated, the context object was created a second time, so the provider and the `useLang` hook referred to two different objects.
* **Reproduced** in a test: open `/about`, then rewrite `en.ts`, `ar.ts`, `About.tsx` and `Layout.tsx` at the same time, three rounds. Before the fix: 12 errors and an empty page. After the fix: 0 errors, page intact.
* **Fix:** the context now lives in its own file `src/lib/langContext.ts` (imports no content, no components). `i18n.tsx` imports it. Nothing else changed; every page still imports `useLang` from `lib/i18n`.
* Old entries may remain in the browser console list "from an earlier page load" until you reload the tab.

