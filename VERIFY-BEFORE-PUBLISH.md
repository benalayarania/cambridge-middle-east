# Items to verify before publishing (all TEMPORARY)

| Item | Where in code | Source | Status |
|---|---|---|---|
| Phone `+974 7750 0232` | `src/lib/siteConfig.ts` (`phone`) | Confirmed by the client (replaces the 0212 number seen in Figma frames) | CONFIRMED |
| Email `info@cme-qatar.com` | `src/lib/siteConfig.ts` (`email`) | Given by the client | CONFIRMED |
| WhatsApp `https://wa.me/97477500232` | `src/lib/siteConfig.ts` (`whatsapp`) | Given by the client | CONFIRMED |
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
| FAQ | Four placeholder rows ("WHAT ....ETC?") with lorem ipsum | Keeps the real questions and answers; Figma's layout and icons; the "more questions" box sends the typed question to the contact form (nothing is sent by email) |
| FAQ icons | 3 round icons (cap, briefcase, language) | Same 3 plus one for general questions, with the category name shown below |
| Contact | "Study Aboard Program" (typo) | Written "Study Abroad Program". Service is now a radio list (one choice, still required); button text "Confirm" |
| Contact hero | Photo is not among the 105 assets | Closest original (`098`) used |
| Partners | Logo strip runs past the frame edge | Two slow-moving logo rows (still when "reduce motion" is on); only the 9 logos visible in Figma. Freshman Program logo (#64) is not shown in Figma, so it is not used |
| All Arabic text | Arabic frames for Services overlays, Partners, FAQ and Contact not read yet | My own Arabic translation of the English Figma text; needs a native review |
| Phone | Figma frames show +974 7750 0212 | Site uses the confirmed +974 7750 0232 everywhere |
| Arabic Contact labels | Arabic Contact frame (497:1706) | Email, service question and 'language courses' labels copy the Arabic Figma wording; phone keeps standard Arabic 'رقم الهاتف' (Figma: 'رقم التليفون') |
