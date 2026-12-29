# Items to verify before publishing (all TEMPORARY)

| Item | Where in code | Source | Status |
|---|---|---|---|
| Phone `+974 7750 0252` | `src/lib/siteConfig.ts` (`phone`) | From the client's "Contact us" document, 21 Dec 2026 (earlier 0232; Figma frames showed 0212) | CONFIRMED |
| Email `info@cme-qatar.com` | `src/lib/siteConfig.ts` (`email`) | Given by the client | CONFIRMED |
| WhatsApp `https://wa.me/97477500252` | `src/lib/siteConfig.ts` (`whatsapp`) | Given by the client | CONFIRMED |
| Facebook / YouTube links | `src/lib/siteConfig.ts` (`facebook`, `youtube`) | Not provided. Icons are shown WITHOUT links. | WAITING FOR URLS |
| Arabic company name | `src/content/ar.ts` (`legalName`, hero text) | Whole Arabic site now uses "كامبريدج ميدل إيست"; Figma's Arabic footer uses "كامبريدج الشرق الأوسط" | NOT DECIDED |
| Terms / Privacy / Disclaimer | `src/content/*.ts` (`footer.legal`) | Labels only; the pages do not exist | NEEDS CONTENT |
| Google Maps link | `src/lib/siteConfig.ts` (`mapsUrl`) | Given by the client | OK |


## Figma content that was missing, placeholder or cut off (not invented; please review)

| Page | What Figma has | What the site does |
|---|---|---|
| Destinations carousel | Placeholder university names (Northbridge, Westford, Lakeside, Meridian) and lorem ipsum | Shows "University list to be confirmed" and the real study-option text |
| City cards, programme cards | Some descriptions are cut off with "…" | Finished with the minimum words needed (English-taught, English-to-German and the language programme cards); marked in the code |
| Language courses | Hero photo is not among the 105 assets | Navy strip with icons |
| Training sub-pages | Card texts are copied placeholders; only 05.01 is partly real; the "Time Management" card shows customer-service text | Titles for all; real "Key skills / Added value" only where Figma has them; "Course details to be supplied" notice elsewhere |
| Training hub | 4th delivery item cut off | Completed minimally |
| Study Programs | Psychology (undergraduate and postgraduate) and all 7 MBA cards have no detail frame | Cards link to the contact page with "Enquire Now" |
| Programme lists | Subject names are English/German official names | Arabic site shows my Arabic translation (`src/data/programmeNamesAr.ts`), with the official German name in brackets; needs a native review |
| FAQ (English) | Figma frame 07 F&Q has 13 real "Studying in Germany" questions and answers | Used word for word. **Check the wording: it says a foundation year "guarantees" direct admission to a public university and that CME "guarantees" a thorough visa-file review.** Services, Language and Training categories are still my own cautious text (Figma has no content for them). The chatbot also reads these answers |
| FAQ (Arabic) | Arabic FAQ frame is only "ماذا ...إلخ؟" placeholders | The Study-in-Germany answers are my own Arabic translation of the Figma English; needs a native review |
| FAQ icons | 3 round icons (cap, briefcase, language) | Same 3 plus one for general questions, with the category name shown below |
| Contact | "Study Aboard Program" (typo) | Written "Study Abroad Program". Service is now a radio list (one choice, still required); button text "Confirm" |
| Contact hero | Photo is not among the 105 assets | Closest original (`098`) used |
| Contact (Arabic) | Arabic frame is a white page with title "نموذج استفسار", graduate photo in a gold frame and a calendar; no hero, no map | Built like the frame (photo = crop of original `066`, inline calendar, same fields). The map and contact-info card are kept below the form as an extra (not in the frame) |
| Confirmation | Figma modal 640×520 has an empty gold band | Same proportions; the logo is kept in the gold band; the booked date and the "not sent" notice are kept |
| 404 page | No Figma frame exists | Styled in the site design; needs your approval |
| Tablet / mobile | Figma has desktop frames only (1440 px) | Responsive layouts are my own, following the desktop design |
| Partners | Logo strip runs past the frame edge | Two slow-moving logo rows (still when "reduce motion" is on); only the 9 logos visible in Figma. Freshman Program logo (#64) is not shown in Figma, so it is not used |
| All Arabic text | Arabic frames for Services overlays, Partners, FAQ and Contact not read yet | My own Arabic translation of the English Figma text; needs a native review |
| Phone | Figma frames show +974 7750 0212 | Site uses +974 7750 0252 everywhere (client document, 21 Dec 2026) |
| Arabic Contact labels | Arabic Contact frame (497:1706) | Email, service question and 'language courses' labels copy the Arabic Figma wording; phone keeps standard Arabic 'رقم الهاتف' (Figma: 'رقم التليفون') |
| About (EN) | Figma 02.01–02.03: hero with a large navy arc, three tab states, **Our Mission / Our Vision** cards and a wide **Our Approach** card | Built from the Figma text (word for word). The old three cards ("What is our vision / mission / how do we work") remain on the Arabic page, which matches its own frame. **Kept as extras, not in Figma:** "Our values", "What you can expect", the closing call-to-action. Tell me if you want them removed |
| About (EN) hero photo / Language tab banners | Figma photos are not among the 105 originals | Temporary crop of poster 027 in the hero; Language cards without banner. Please supply the originals |
| About (EN) tabs | Figma shows the three tab states as three separate frames | One page with working tabs (same content) |
| Language courses | Banner = originals 014 + 041 side by side | Placed. The icon strip is part of the original artwork, so the separate icon row was removed. The "Register your interest" box at the bottom is an extra (not in Figma) |
| Study Programs | Cards: white uppercase titles, flat gold blocks, gold orb icons on the language-pathway cards | Updated. **Not copied:** the small chevrons next to each "stage" (Figma shows them but gives no expanded text); the MBA cards have no button in Figma, ours keep "Enquire Now" (business function kept) |
| Destinations | Figma card photo is original 089 (night view of the Cologne bridge, 474×315) | Site keeps higher-resolution Cologne/Berlin/NRW photos. Say if you want the exact Figma photo (it will look softer). Plane is now the Figma size. University names in Figma ("Northbridge University", "Westford International University" …) look like placeholders, so "University list to be confirmed" is kept |
| Language switch (AR) | Figma Arabic header shows a **red** "ARAB" button | Site keeps the navy "AR" button used on every page |
| Phone in Figma footers | Mixed: 0212 | Site uses 0252 (client document, 21 Dec 2026) |


## Footer social links (added 21 Dec 2026)
- Five official links added to the footer under "Follow us" (AR: "تابعنا"): WhatsApp Community Group, Facebook, Instagram, TikTok, LinkedIn. URLs live in `src/lib/contactInfo.ts` (`social`), exposed through `src/lib/siteConfig.ts`.
- A "Join our WhatsApp Community" button sits under the icons (AR: "انضم إلى مجتمعنا على واتساب"). **Arabic wording needs a native-speaker check.**
- The old YouTube icon was removed from the display because no YouTube URL exists. Put one in `siteConfig.youtube` to bring it back.
- The sandbox cannot reach external sites: hrefs/targets were verified in the DOM, but please click each link once on the live site.

## Audit and Study Abroad / Destinations update (21 Dec 2026)
- **City descriptions**: replaced on 21 Dec 2026 by the client's own texts (see below).
- **9 city photos added** (Hamm, Heide, Heidelberg, Karlsruhe, Leipzig, Leverkusen, Munich, Stuttgart, Tübingen). Replaced on 21 Dec 2026 by public-domain / CC0 photos (see below). Replace them with your own photos at any time.
- **Confirmation page wording.** It said "Your appointment is booked", but the form only sends a request. It now says "Your request has been received" and that the advisor will contact the visitor to confirm. Opening /confirmation directly now leads to the contact form.
- **The live site has no form endpoint** (`VITE_FORM_ENDPOINT`). Until one is set, a valid form offers "Send on WhatsApp" / "Send by email" with the request filled in, and the visitor sends it from their own app. To receive submissions directly, set a form endpoint (e.g. Formspree or your own API) as a repository variable and use it in the deploy workflow.
- **"Draft content – to be confirmed"** still shows under the city and destination lists (`siteConfig.showDraftNotices`). Switch it off once the texts above are approved.
- **University lists** for NRW, Berlin and Cologne are still "to be confirmed". Figma's names looked like placeholders.

## Client documents applied (21 Dec 2026)
Source: the client's Word files "Contact us", "Frequently Asked Questions", "Study abroad consultancy", "Professional and Corporate Training" and "Language Courses".
- **Phone / WhatsApp is now +974 7750 0252** (was 0232) everywhere: header, footer, contact page, chat assistant, WhatsApp links.
- **City descriptions** now use the client's own texts (replacing the completions written earlier). Arabic translated to match.
- **Study Abroad stages** each show the client's description under the stage name.
- **All 30 training programmes** now show Key skills, Added value and Designed for, in English and Arabic. Before, only 5 had (cut-off) text.
- **Language courses**: full Specialized English program texts; German curriculum corrected from "bilingual" to "inlingua".
- **Contact form**: the service question is "Area of Interest"; email is optional (the document lists name, phone and area of interest).
- **Photo credits** removed from the pages at the client's request. Photos added by us are public domain / CC0 (no credit needed), except **Hamm and Heide**: no public-domain photo of these towns exists, and their licences (CC BY-SA 3.0, CC BY 4.0) require a credit, so a small line sits on those two photos only. Send your own photos of Hamm and Heide to remove it. Sources are listed in the audit report.
- **14 programme photos added**: the 7 postgraduate subject cards and the 7 MBA cards had empty gold blocks (as in Figma). All CC0.
- **Arabic** translations of the new texts (training details, stage descriptions, city texts) need a native-speaker check.

## Founder review (21 Dec 2026)
**Rule: the client's documents are the trusted source.** Where they decide a point, the site follows them without further approval.
Full list with explanations: `docs/Cambridge-Middle-East-Website-Deployment-and-Handover-Guide.pdf`, Part 2.
1. ~~Phone~~ SETTLED BY DOCUMENT: +974 7750 0252 ("Contact us").
2. ~~Guarantee wording~~ SETTLED BY DOCUMENT: home cards now say "Guaranteed direct admission to a public university through our preparation pathway" ("Study abroad consultancy").
3. Facebook (profile.php?id=) link looks like a personal profile, not a company page. LinkedIn now points to the company page (linkedin.com/company/cambridge-middle-east).
4. Partner and accreditation logos: confirm each relationship and permission to display the logo.
5. "Draft content – to be confirmed" notes and "University list to be confirmed": supply lists or approve removal.
6. Footer Terms / Privacy / Disclaimer are words without pages: supply texts or approve removal.
7. Office address shows only "Doha, Qatar".
8. ~~Form fields~~ SETTLED BY DOCUMENT: name, phone and area of interest required; email, date and message optional ("Contact us").
9. Form service and receiving inbox.
10. Replacing the current Manus website on cme-qatar.com.
11. Native Arabic review of the new texts.
12. Own photos for Hamm and Heide (to remove the small credit).

## 29 Dec 2026: placeholders removed, destinations moved

- "University list to be confirmed" and "Draft content – to be confirmed" are no longer shown anywhere. The notes above that mention them are history.
- Study Destinations is now part of Study Abroad Consultancy (`/study-abroad#destinations`).
- The homepage shows a three-card preview (NRW, Berlin, Cologne) again; the full list stays in Study Abroad Consultancy. No menu entry.
- Guaranteed admission applies ONLY to the cities of North Rhine-Westphalia (instruction of 29 Dec 2026; it replaces the wording of the client's documents). The NRW and Cologne cards show it, the Berlin card does not. The FAQ and the assistant give the conditions: completing the preparatory pathway and meeting its requirements.
