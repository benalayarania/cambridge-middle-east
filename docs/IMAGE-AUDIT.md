# Image audit (every image shown on the site, desktop 1440 px)

Method: every page (EN) was loaded and scrolled; for each image the real file size in pixels was compared with the size it is shown at. `px per CSS px` below 1 means the browser has to enlarge the photo (soft); 1–1.5 is acceptable on a normal screen but soft on retina; 2+ is sharp on retina. No image was enlarged or re-sampled to make it look better.

| Status | File | File size (px) | Shown at (px) | px per CSS px | First page |
|---|---|---|---|---|---|
| LOW | `health.webp` | 250×375 | 1440×384 | 0.17 | /study-abroad/programmes (+2 more) |
| LOW | `arts.webp` | 288×360 | 1440×384 | 0.2 | /study-abroad/programmes (+2 more) |
| LOW | `dual.webp` | 360×241 | 1440×384 | 0.25 | /study-abroad/programmes (+2 more) |
| LOW | `doha-skyline.webp` | 805×381 | 1637×972 | 0.39 | / (+2 more) |
| LOW | `hero.webp` | 740×415 | 1440×304 | 0.51 | /partners (+1 more) |
| LOW | `computing.webp` | 751×501 | 1440×384 | 0.52 | /study-abroad/programmes (+2 more) |
| LOW | `business.webp` | 1157×771 | 1440×384 | 0.8 | /study-abroad/programmes (+2 more) |
| LOW | `about-students.webp` | 1258×800 | 1440×832 | 0.87 | /about |
| LOW | `graduate-portrait-640.webp` | 640×366 | 554×414 | 0.88 | / (+3 more) |
| LOW | `hub-hr.webp` | 343×229 | 338×233 | 0.98 | /training |
| limit | `hub-leadership.webp` | 306×204 | 271×168 | 1.13 | /training |
| limit | `berlin-640.webp` | 640×480 | 554×359 | 1.16 | / (+2 more) |
| limit | `berlin.webp` | 767×575 | 634×337 | 1.21 | /destinations |
| limit | `cambridge.webp` | 285×84 | 217×64 | 1.31 | /partners |
| limit | `furth.webp` | 363×547 | 270×152 | 1.34 | /study-abroad (+1 more) |
| limit | `bonn.webp` | 365×548 | 270×152 | 1.35 | /study-abroad (+1 more) |
| limit | `hero-graduate.webp` | 1600×1066 | 979×780 | 1.37 | / |
| limit | `doha-skyline-640.webp` | 640×303 | 222×218 | 1.39 | / |
| limit | `map.webp` | 678×452 | 478×319 | 1.42 | /contact |
| good | `nrw-640.webp` | 640×403 | 420×252 | 1.52 | / |
| good | `gera.webp` | 411×548 | 270×152 | 1.52 | /study-abroad (+1 more) |
| good | `cologne.webp` | 990×554 | 634×337 | 1.56 | /destinations |
| good | `geilenkirchen.webp` | 547×259 | 270×152 | 1.7 | /study-abroad (+1 more) |
| good | `nrw.webp` | 1400×882 | 800×430 | 1.75 | /destinations |
| good | `cologne-640.webp` | 640×358 | 322×194 | 1.85 | / |
| good | `logo-ielts.webp` | 480×181 | 255×96 | 1.88 | /language-courses/english |
| good | `logo-duolingo.webp` | 480×123 | 256×66 | 1.88 | /language-courses/english |
| good | `banner-graduates.webp` | 1600×914 | 720×480 | 1.9 | /study-abroad (+1 more) |
| good | `hub-office.webp` | 686×457 | 338×233 | 1.96 | /training |
| good | `british-council.webp` | 324×159 | 163×80 | 1.99 | /partners |
| good | `cbs.webp` | 313×160 | 157×80 | 1.99 | /partners |
| good | `berlin-city.webp` | 548×365 | 270×152 | 2.03 | /study-abroad (+1 more) |
| good | `bremen.webp` | 547×308 | 270×152 | 2.03 | /study-abroad (+1 more) |
| good | `dresden.webp` | 547×366 | 270×152 | 2.03 | /study-abroad (+1 more) |
| good | `dusseldorf.webp` | 547×314 | 270×152 | 2.03 | /study-abroad (+1 more) |
| good | `hamburg.webp` | 548×438 | 270×152 | 2.03 | /study-abroad (+1 more) |
| good | `psychology.webp` | 750×598 | 363×204 | 2.07 | /study-abroad/programmes (+1 more) |
| good | `banner-globe.webp` | 1600×1067 | 720×480 | 2.22 | /study-abroad (+1 more) |
| good | `card-business.webp` | 1158×767 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `card-tablet.webp` | 1157×772 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `card-hands.webp` | 1158×773 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `card-colleagues.webp` | 1158×772 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `card-businessman.webp` | 1157×771 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `card-cafe.webp` | 1157×772 | 494×185 | 2.34 | /training/business-workplace-skills (+4 more) |
| good | `conversational.webp` | 856×546 | 361×225 | 2.37 | /language-courses/english |
| good | `ielts-academic.webp` | 858×572 | 361×225 | 2.38 | /language-courses/english |
| good | `celta.webp` | 858×568 | 361×225 | 2.38 | /language-courses/english |
| good | `srh.webp` | 296×229 | 124×96 | 2.39 | /partners |
| good | `ielts.webp` | 480×181 | 191×72 | 2.51 | /partners |
| good | `hub-business.webp` | 1157×771 | 440×303 | 2.54 | /training |
| good | `graduate-celebration.webp` | 1600×914 | 538×359 | 2.55 | /services |
| good | `atlas.webp` | 320×318 | 113×112 | 2.83 | /partners |
| good | `plane-only.webp` | 840×478 | 280×169 | 3.0 | /destinations |
| good | `unesco.webp` | 425×317 | 129×96 | 3.29 | /partners |
| good | `aydin.webp` | 386×386 | 112×112 | 3.45 | /partners |
| good | `duolingo.webp` | 333×396 | 94×112 | 3.54 | /partners |
| good | `cologne-city.webp` | 1030×1269 | 270×152 | 3.81 | /study-abroad (+1 more) |
| good | `hub-project.webp` | 1158×772 | 271×168 | 4.27 | /training |
| good | `logo-600.webp` | 600×237 | 101×40 | 5.94 | / (+31 more) |
| good | `logo.webp` | 1496×591 | 206×80 | 7.26 | /confirmation |

## Low or limited images and what is needed (no unrelated stand-ins are used)

| Image | Problem | What is needed |
|---|---|---|
| `programmes/health.webp` (250×375), `arts.webp` (288×360), `dual.webp` (360×241), `computing.webp` (751×501) | Small Figma originals stretched across a wide hero band | Wider original photos (at least 1920 px) for Health, Arts/Design/Media/Music, Dual-Study and Computing/Engineering heroes. |
| `doha-skyline.webp` (805×381) | Original 036 is only 805 px, used as a large Home hero background | A Doha skyline photo of at least 1920 px. |
| `about-students.webp` (1258×800) | Temporary crop; the clean About hero photo is not among the 105 originals | The original About hero photograph (couple in front of the Doha skyline), at least 1920 px. |
| `partners/hero.webp` (740×415) | Contact/Partners hero stand-in from original 098 | The hero photo used in the Figma Partners and Contact frames. |
| City photos: Bonn 365, Fürth 363, Gera 411 px wide (portrait originals), Geilenkirchen 547, Berlin 548, Bremen/Dresden/Düsseldorf 547, Hamburg 548 | Figma originals are small | Landscape originals of at least 1000 px for each city. Hamm, Heide, Heidelberg, Karlsruhe, Leipzig, Leverkusen, Munich, Stuttgart and Tübingen have no photo in Figma (gold block, as in the design). |
| `training/hub-hr.webp` (343×229), `hub-leadership.webp` (306×204) | Small originals | Larger originals of the HR and Leadership training photos. |
| `partners/*` logos: SRH 296×229, Cambridge 285×84, Atlas 320×318, UNESCO 425×317, Aydin 386×386, Duolingo 333×396 | Small logo files | Vector (SVG) or 2× PNG logos from the partners. |
| `contact/map.webp` (678×452) | Small original map picture | A larger map image, or an embedded live map once you approve it. |
| FAQ hero photo (man and woman) | Not among the 105 originals | The original FAQ hero photograph. Currently the Doha skyline original is used. |
| ~~Language-courses hero photo~~ | **Resolved (Pack 5):** the Figma banner is original `014` (English course card) and `041` (German course card) side by side, cropped to their lower band. Now placed from the originals (1280 px wide each, WebP). | – |
| Health undergraduate hero | Not among the 105 originals | The original Health hero photo. |

Large originals that are good quality: `banner-globe` (1600×1067), `banner-graduates` (1600×914), `graduate-celebration` (1600×914), `hero-graduate` (1600×1066), `nrw` (1400×882), training card photos (≈1157×770), language photos (≈858×560).

Originals in `src/assets/figma/` that are not placed yet and may belong to Figma frames not read in detail: `050-graduation-hat-toss-large.jpg` (2499×1666, the only original above Full HD), `027-poster-where-learning-leads-further.png` (1254×1254). They will be placed only once the matching Figma frame is confirmed.

## Pack 5 additions

| Item | Status |
|---|---|
| `lang/banner-english.webp`, `lang/banner-german.webp` (1280×480 each, cropped from originals 014 and 041, no upscaling) | New, on both language-course pages |
| About (EN) hero photo (young man and hijab-wearing woman seen from the front, Doha skyline, "Education Consultancy Doha" sign) | **Still missing.** Not among the 105 originals. The page keeps the temporary crop of poster `027` |
| About (EN) Language tab: English and German card banners (Union Jack/Cologne bridge/Qatar-flag collage; globe/cap/dhow collage) | **Missing** (composite artwork, not among the originals). The cards are shown without a banner |
| Destinations carousel photo | Figma uses original `089` (Cologne bridge at night, 474×315, low-res for a 770 px card). The site uses a higher-resolution Cologne photo instead. **Your decision**, see VERIFY-BEFORE-PUBLISH |
| `050-graduation-hat-toss-large.jpg` | Not placed: none of the frames read so far uses it. It will be placed only when its frame is found |

