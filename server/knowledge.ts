/**
 * Website knowledge base.
 *
 * The documents are generated from the SAME files that render the site (src/content/en.ts, ar.ts, src/data/programmes.ts,
 * src/lib/siteConfig.ts), so the assistant can never drift from what visitors read. Nothing is hand-copied.
 * Each chunk is one short passage with its page, so answers can link back to the source page.
 */
import { en } from "../src/content/en";
import { ar } from "../src/content/ar";
import { areasFor, mbaPrograms, programmeAreas, areaKey } from "../src/data/programmeAreas";
import { programmeName } from "../src/data/programmeNamesAr";
import { contactInfo as siteConfig } from "../src/lib/contactInfo";
import { R, programmePath, trainingPath } from "../src/lib/routes";

export type KbLang = "en" | "ar";
export interface Chunk {
  id: string;
  lang: KbLang;
  /** Index of the content item the passage comes from. The same item has the same `src` in English and Arabic. */
  src: number;
  /** Canonical English path of the page (the Arabic page is the same path under /ar). */
  page: string;
  /** Page label shown to visitors as the source name. */
  pageTitle: string;
  heading: string;
  text: string;
  kind: "page" | "faq" | "contact" | "programme" | "course" | "city";
  /** Passage ends with "…" in the design source: the assistant must not guess the missing part. */
  incomplete?: boolean;
  /** FAQ answers: the complete text with its line breaks, because the searchable passages are cut into parts. */
  full?: string;
}

type Content = typeof en;
const MAX = 650;

const clean = (s: string) => s.replace(/\s+/g, " ").replace(/\|/g, " ").trim();
const isIncomplete = (s: string) => /…\s*$/.test(s.trim());

function split(text: string): string[] {
  const t = clean(text);
  if (t.length <= MAX) return [t];
  const sentences = t.match(/[^.!؟?]+[.!؟?]+["')\]]?\s*|[^.!؟?]+$/g) ?? [t];
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if ((cur + s).length > MAX && cur) { out.push(cur.trim()); cur = ""; }
    cur += s;
  }
  if (cur.trim()) out.push(cur.trim());
  // Long semicolon lists (programme subjects) are cut at the semicolons.
  return out.flatMap((part) => {
    if (part.length <= MAX * 1.3) return [part];
    const pieces: string[] = [];
    let buf = "";
    const sep = part.includes("؛ ") ? "؛ " : "; ";
    for (const seg of part.split(sep)) {
      if ((buf + seg).length > MAX && buf) { pieces.push(buf.replace(/[;؛]\s*$/, "")); buf = ""; }
      buf += seg + sep;
    }
    if (buf.trim()) pieces.push(buf.replace(/[;؛]\s*$/, "").trim());
    return pieces;
  });
}

function build(lang: KbLang, c: Content): Chunk[] {
  const chunks: Chunk[] = [];
  const [semi, comma] = lang === "ar" ? ["؛ ", "، "] : ["; ", ", "]; // list punctuation of the language
  const name = (n: string) => programmeName(n, lang);
  const titles: Record<string, string> = {
    [R.home]: c.nav.home,
    [R.about]: c.nav.about,
    [R.services]: c.services.heroTitle,
    [R.studyAbroad]: c.serviceMenu.studyAbroad,
    [R.programmes]: c.programmes.heroTitle,
    [R.undergraduate]: c.programmes.levels.undergraduate.title,
    [R.postgraduate]: c.programmes.levels.postgraduate.title,
    [R.languages]: c.languages.heroTitle,
    [R.english]: c.serviceMenu.english,
    [R.german]: c.serviceMenu.german,
    [R.training]: c.serviceMenu.training,
    [R.partners]: c.nav.partners,
    [R.faq]: c.nav.faq,
    [R.contact]: c.nav.contact,
  };
  let n = 0;
  let srcN = 0;
  const add = (page: string, heading: string, text: string | undefined, kind: Chunk["kind"] = "page", pageTitle?: string) => {
    const src = srcN++; // counted before any early return, so both languages stay in step
    if (!text) return;
    const t = clean(text);
    if (t.length < 12) return;
    for (const part of split(t)) {
      chunks.push({
        id: `${lang}:${n++}`, lang, src, page, pageTitle: pageTitle ?? titles[page] ?? c.siteName, heading: clean(heading), text: part, kind,
        incomplete: isIncomplete(part) || undefined,
        full: kind === "faq" ? text : undefined,
      });
    }
  };
  const bullets = (page: string, heading: string, items: string[] | undefined, kind: Chunk["kind"] = "page", pageTitle?: string) =>
    add(page, heading, items?.length ? items.join(semi) : undefined, kind, pageTitle);

  // ---------------- Company, home
  add(R.home, c.siteName, `${c.legalName}. ${c.home.text}`);
  c.home.cards.forEach((x) => add(R.home, x.title, x.text));
  c.home.why.forEach((x) => add(R.home, `${c.home.whyTitle}: ${x.title}`, x.text));
  c.home.features.forEach((x) => add(R.home, x.title, x.text));
  add(R.home, c.home.partnersTitle, c.home.partnersText);

  // ---------------- About
  add(R.about, c.about.heroTitle, c.about.heroText);
  // one passage: the Arabic text is the client's own wording, with fewer paragraphs than the English one
  add(R.about, `${c.about.consult.titleA} ${c.about.consult.titleRed}`, c.about.consult.paragraphs.join(" "));
  c.about.cards.forEach((x) => add(R.about, x.title, x.text));
  c.about.values.forEach((x) => add(R.about, `${c.about.valuesTitle}: ${x.title}`, x.text));
  bullets(R.about, c.about.advantagesTitle, c.about.advantages as unknown as string[]);
  bullets(R.about, lang === "ar" ? "مجالات العمل" : "Areas of work", c.about.tabs.map((t) => t.label));

  // ---------------- Services
  add(R.services, c.services.heroTitle, c.services.intro);
  c.services.cards.forEach((x) => {
    add(R.services, x.title, `${x.text} ${x.points.join(semi)}`);
  });

  // ---------------- Study abroad
  const s = c.studyAbroad;
  add(R.studyAbroad, s.heroTitle, `${s.heroText} ${s.intro} ${s.introBold} ${s.stages.join(semi)}.`);
  s.stages.forEach((st, i) => { if (s.stageText?.[i]) add(R.studyAbroad, st, s.stageText[i]); });
  add(R.studyAbroad, s.heroTitle, s.notice);
  add(R.studyAbroad, `${s.destTitleA} ${s.destTitleRed} ${s.destTitleB}`, s.destIntro);
  add(R.studyAbroad, `${s.chooseTitleA} ${s.chooseTitleRed}`, s.chooseText);
  add(R.studyAbroad, s.applicationTitle, s.applicationText);
  add(R.studyAbroad, s.programmesTitle, s.programmesIntro);
  const d = c.destinations;
  add(R.studyAbroad, `${s.destTitleA} ${s.destTitleRed} ${s.destTitleB}`, d.text);
  d.featured.forEach((x) => add(R.studyAbroad, x.title, x.text));
  add(R.studyAbroad, d.optionsTitle, d.optionsText);
  c.cities.forEach((x) => add(R.studyAbroad, x.name, `${x.name}: ${x.text}`, "city"));

  // ---------------- Programmes hub + levels + subject areas
  const g = c.programmes.page;
  add(R.programmes, c.programmes.heroTitle, g.intro);
  add(R.programmes, `${g.pathTitleA} ${g.pathTitleRed}`, `${g.pathIntro} ${g.pathways.map((x) => `${x.title}: ${x.text}`).join(" ")}`);
  add(R.programmes, `${g.degreesTitleA} ${g.degreesTitleRed}`, g.degreesText);
  add(R.programmes, g.foundationTitleRed + " " + g.foundationTitleB, g.foundationText);
  add(R.programmes, `${g.guaranteeTitleRed} ${g.guaranteeTitleB}`, g.guarantee.join(" "));
  bullets(R.programmes, g.mbaTitle, mbaPrograms.map(name), "programme");
  add(R.programmes, c.programmes.levels.undergraduate.title, `${areasFor("undergraduate").map((a) => c.programmes.areas[areaKey(a.level, a.slug)].title).join(semi)}${semi}${c.programmes.psychology}`, "programme");
  add(R.programmes, c.programmes.levels.postgraduate.title, `${areasFor("postgraduate").map((a) => c.programmes.areas[areaKey(a.level, a.slug)].title).join(semi)}${semi}${c.programmes.psychology}`, "programme");
  for (const a of programmeAreas) {
    const title = c.programmes.areas[areaKey(a.level, a.slug)].title;
    const page = programmePath(a.level, a.slug);
    const level = c.programmes.levels[a.level].title;
    const list = a.items.map((it) => (it.sub ? `${name(it.label)} (${it.sub.map(name).join(comma)})` : name(it.label))).join(semi);
    add(page, `${level} – ${title}`, list, "programme", title);
  }

  // ---------------- Languages
  const l = c.languages;
  add(R.languages, l.heroTitle, l.intro);
  add(R.languages, l.english.title, l.english.text);
  add(R.languages, l.german.title, l.german.text);
  bullets(R.languages, l.benefitsTitle, l.benefits);
  bullets(R.languages, l.audienceTitle, l.audience);
  add(R.languages, l.infoTitle, l.infoText);
  const e = l.englishPage;
  add(R.english, c.serviceMenu.english, `${l.page.intro} ${e.paragraphs.join(" ")}`);
  add(R.english, `${e.programmesTitleA} ${e.programmesTitleGold}`, e.programmesIntro);
  e.programmes.forEach((x) => add(R.english, x.title, x.text));
  add(R.english, `${e.instructorsTitleA} ${e.instructorsTitleRed}`, e.instructorsText);
  add(R.english, `${e.testsTitleA} ${e.testsTitleRed}`, e.testsText);
  e.tests.forEach((x) => add(R.english, x.lead, x.text));
  add(R.english, `${e.testsTitleA} ${e.testsTitleRed}`, e.testsNote);
  const ge = l.germanPage;
  add(R.german, c.serviceMenu.german, `${l.page.intro} ${ge.paragraphs.join(" ")}`);
  add(R.german, `${ge.instructorsTitleGold} ${ge.instructorsTitleWhite}`, ge.instructorsText);

  // ---------------- Training
  const t = c.training;
  add(R.training, t.heroTitle, t.paragraphs.join(" "));
  add(R.training, `${t.deliveryTitleA} ${t.deliveryTitleRed}`, `${t.deliveryText} ${t.requestLabel} ${t.delivery.map((x) => `${x.title}: ${x.text}`).join(" ")}`);
  for (const [slug, it] of Object.entries(t.items)) {
    const page = trainingPath(slug);
    const pageTitle = clean(it.title);
    for (const card of it.cards as { title: string; skills?: string; value?: string; audience?: string }[]) {
      add(page, `${pageTitle} – ${card.title}`, [card.skills && `${t.skillsLabel} ${card.skills}`, card.value && `${t.valueLabel} ${card.value}`, card.audience && `${t.audienceLabel} ${card.audience}`].filter(Boolean).join(" ") || card.title, "course", pageTitle);
    }
    bullets(page, pageTitle, (it.cards as { title: string }[]).map((x) => x.title), "course", pageTitle);
  }

  // ---------------- Partners
  add(R.partners, c.partners.heroTitle, c.partners.text);

  // ---------------- FAQ
  c.faq.categories.forEach((cat) => cat.items.forEach((it) => add(R.faq, it.q, it.a, "faq")));

  // ---------------- Contact (from siteConfig, never invented)
  const contactBits = [
    `${c.contact.phoneLabel} ${siteConfig.footerPhones[lang === "ar" ? "ar" : "en"].join(" | ")}`,
    siteConfig.whatsapp && `${lang === "ar" ? "واتساب" : "WhatsApp"}: ${siteConfig.whatsapp}`,
    siteConfig.email && `${c.contact.emailLabel} ${siteConfig.email}`,
    `${c.footer.address}`,
    siteConfig.mapsUrl && `${lang === "ar" ? "خرائط جوجل" : "Google Maps"}: ${siteConfig.mapsUrl}`,
  ].filter(Boolean) as string[];
  add(R.contact, c.footer.contactTitle, `${c.legalName}. ${contactBits.join(". ")}. ${c.contact.infoText}`, "contact");
  add(R.contact, c.contact.sendA + " " + c.contact.sendRed, `${c.contact.heroText} ${c.contact.sendText} ${Object.values(c.contact.form.services).join(semi)}.`, "contact");
  return chunks;
}

let cache: Chunk[] | null = null;
export function getKnowledge(): Chunk[] {
  if (!cache) cache = [...build("en", en), ...build("ar", ar as unknown as Content)];
  return cache;
}
export function resetKnowledge() { cache = null; }

/** The same passages in the other site language (all parts of each source item, in order, no duplicates). */
export function inLanguage(chunks: Chunk[], lang: KbLang): Chunk[] {
  const out: Chunk[] = [];
  const seen = new Set<string>();
  for (const c of chunks) {
    const twins = c.lang === lang ? [c] : getKnowledge().filter((x) => x.lang === lang && x.src === c.src);
    for (const t of twins) if (!seen.has(t.id)) { seen.add(t.id); out.push(t); }
  }
  return out;
}

export function contactChunk(lang: KbLang): Chunk | undefined {
  return getKnowledge().find((x) => x.lang === lang && x.kind === "contact");
}

/** Page name shown on the link under an answer. */
export function pageTitleOf(page: string, lang: KbLang): string | undefined {
  return getKnowledge().find((x) => x.lang === lang && x.page === page)?.pageTitle;
}

/** Every path the assistant is allowed to link to (English paths; Arabic is the same under /ar). */
export function knownPaths(): Set<string> {
  const set = new Set<string>(Object.values(R));
  for (const a of programmeAreas) set.add(programmePath(a.level, a.slug));
  for (const slug of Object.keys(en.training.items)) set.add(trainingPath(slug));
  return set;
}
