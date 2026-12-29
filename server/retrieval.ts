/**
 * Retrieval: BM25 over the website passages with
 *  - Arabic normalisation + light stemming, English light stemming,
 *  - a small French→English glossary (the site has no French pages, so French questions are matched against the English text),
 *  - typo tolerance (edit distance 1–2 against the site's own vocabulary),
 *  - an "idf-weighted coverage" score so unrelated questions ("capital of France") are recognised as NOT on the website.
 * For ~300 short passages this is fast, free, deterministic and testable. The Retriever interface lets a vector store replace it later.
 */
import { getKnowledge, type Chunk, type KbLang } from "./knowledge";

export type QueryLang = "en" | "fr" | "ar";

const EN_STOP = new Set("a an the and or of to in on at for from with by is are was were be been it its this that these those i you we our your my me do does did can could would should will what which who whom how when where why about into as if so than then there their they them his her he she not no yes please tell show give need want like also any some more most very just have has had get got let us am".split(" "));
const FR_STOP = new Set("le la les un une des du de d l et ou en au aux à a est sont été être je tu il elle nous vous ils elles on ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs que qui quoi quel quelle quels quelles quand où comment pourquoi pour par sur sous dans avec sans chez ne pas plus se si y est-ce quelle peux puis peut pouvez pouvons veux voudrais souhaite aimerais faire fait avez avons ai as ont merci svp s'il plaît bonjour salut".split(" "));
const AR_STOP = new Set("معكم معك معنا لكم لك لنا لدي لديكم عندكم عندك عندي بكم بك بنا فيكم فيها فيه منكم منه منها عنكم ممكن هل ما هي هو هذي هاي كيف في من الى إلى على عن مع هذا هذه ذلك تلك هو هي هم نحن انا أنا انت أنت ما ماذا من متى اين أين كيف لماذا هل كم أي اي التي الذي الذين كان كانت يكون تكون او أو و ثم لا نعم لم لن قد كل بعض غير مثل حتى عند عندما إذا اذا يمكن يمكنني اريد أريد اود أود لو من فضلك".split(" "));

// French → English search terms (domain words only; unknown French words simply do not match).
const FR_EN: Record<string, string> = {
  etude: "study", etudes: "study", etudier: "study", etudiant: "student", etudiants: "student", etranger: "abroad", etrangere: "abroad", allemagne: "germany", allemand: "german", allemande: "german", anglais: "english", anglaise: "english",
  cours: "course", langue: "language", langues: "language", formation: "training", formations: "training", entreprise: "corporate company", entreprises: "corporate company", professionnel: "professional", professionnelle: "professional",
  contact: "contact", contacter: "contact", joindre: "contact", telephone: "phone", appeler: "phone call", numero: "phone number", adresse: "address office", bureau: "office", localisation: "location office", situe: "office location", basee: "office based", mail: "email", courriel: "email",
  universite: "university", universites: "university", programme: "program programme", programmes: "program programme", licence: "undergraduate bachelor", bachelor: "bachelor undergraduate", master: "master postgraduate", masters: "master postgraduate", doctorat: "postgraduate",
  visa: "visa", admission: "admission", admissions: "admission", inscription: "registration enrol", inscrire: "registration enrol", candidature: "application", candidatures: "application", dossier: "application",
  frais: "fees cost", prix: "price fees cost", tarif: "fees price", tarifs: "fees price", cout: "cost fees", gratuit: "free", gratuite: "free",
  partenaire: "partner", partenaires: "partner", accreditation: "accreditation", accreditations: "accreditation", ville: "city", villes: "city", pays: "country", destination: "destination", destinations: "destination",
  gestion: "management", ingenieur: "engineering", ingenierie: "engineering", sante: "health", droit: "law", informatique: "computer science computing", musique: "music", infirmier: "nursing", infirmiere: "nursing", psychologie: "psychology", architecture: "architecture", commerce: "business", affaires: "business", finance: "finance", marketing: "marketing", logistique: "logistics",
  enseignant: "instructor teacher", enseignants: "instructor teacher", professeur: "instructor teacher", professeurs: "instructor teacher", formateur: "instructor trainer", formateurs: "instructor trainer",
  consultation: "consultation", conseil: "counselling consultation", conseils: "counselling consultation", rendez: "consultation appointment", service: "service", services: "service", proposez: "offer services", proposer: "offer services", offrez: "offer services", offrir: "offer services", propose: "offer services",
  horaires: "hours", ouvert: "hours open", presentation: "about", propos: "about", qui: "about", societe: "company about", equipe: "team", mission: "mission", vision: "vision", valeurs: "values",
  test: "test", tests: "test", examen: "exam test", examens: "exam test", niveau: "level", debutant: "beginner", conversation: "conversation", ecriture: "writing", preparation: "preparation", bourse: "scholarship", logement: "accommodation", sejour: "stay", depart: "pre-departure",
  fondation: "foundation", preparatoire: "preparatory foundation", annee: "year", garantie: "guaranteed", garanti: "guaranteed", publique: "public", publiques: "public", privee: "private", privees: "private", mba: "mba",
  qatar: "qatar", doha: "doha", durée: "duration", duree: "duration", question: "question", questions: "question faq", faq: "faq", reponse: "answer",
  leadership: "leadership", communication: "communication", projet: "project", projets: "project", carriere: "career", bureautique: "office administration", excel: "excel", ressources: "resources", humaines: "human resources", rh: "human resources",
};

/** Words that say "tell me about your offer" but carry no topic; they help ranking but not the relevance judgement. */
const WEAK = new Set(["offer", "servic", "provid", "help", "ar:خدم", "ar:تقدم"]);

// English query words that the website expresses with another word.
const EN_SYN: Record<string, string> = {
  cost: "fees", costs: "fees", price: "fees", prices: "fees", pricing: "fees", fee: "fees", tuition: "tuition fees", cheap: "fees", expensive: "fees", payment: "fees",
  uni: "university", unis: "university", college: "university", colleges: "university", degree: "degree program", degrees: "degree program",
  teacher: "instructor", teachers: "instructor", tutor: "instructor", tutors: "instructor", lecturers: "instructor",
  class: "course", classes: "course", lessons: "course", lesson: "course", courses: "course",
  job: "career employment", jobs: "career employment", abroad: "abroad study", scholarships: "scholarship", located: "location office", locate: "location office",
};

const stripDiacritics = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const AR_DIAC = /[\u064B-\u065F\u0670\u0640]/g;

export function normaliseArabic(w: string): string {
  return w.replace(AR_DIAC, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه");
}

function stemAr(w: string): string {
  let x = normaliseArabic(w);
  for (const p of ["وال", "بال", "كال", "فال", "لل", "ال"]) if (x.startsWith(p) && x.length - p.length >= 3) { x = x.slice(p.length); break; }
  if (x.length > 4 && /^[وفبلك]/.test(x) && !x.startsWith("ال")) x = x.slice(1);
  if (x.length >= 6 && /^[اني]/.test(x)) x = x.slice(1); // verb prefixes (اتواصل → تواصل)
  for (const group of [["كم", "هم", "هن", "نا", "ها"], ["ات", "ون", "ين", "ان", "ية", "ي", "ه"]]) {
    for (const sfx of group) {
      if (x.endsWith(sfx) && x.length - sfx.length >= 3) { x = x.slice(0, -sfx.length); break; }
    }
  }
  return x;
}

function stemEn(w: string): string {
  let x = w;
  if (x.length > 4 && x.endsWith("ies")) return x.slice(0, -3) + "y";
  if (x.length > 5 && x.endsWith("ing")) x = x.slice(0, -3);
  else if (x.length > 4 && x.endsWith("ed")) x = x.slice(0, -2);
  else if (x.length > 4 && x.endsWith("es") && /(s|x|ch|sh)es$/.test(x)) x = x.slice(0, -2);
  else if (x.length > 3 && x.endsWith("s") && !x.endsWith("ss")) x = x.slice(0, -1);
  if (x.length > 4 && x.endsWith("e")) x = x.slice(0, -1);
  if (x.length > 5 && x.endsWith("ly")) x = x.slice(0, -2);
  if (x.length > 6 && x.endsWith("ment")) x = x.slice(0, -4);
  return x;
}

const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’+#.-]*[\p{L}\p{N}]|[\p{L}\p{N}]/gu;

/** Tokens for a passage or query. `fr` queries are folded through the glossary. */
export function tokenize(text: string, lang: "en" | "ar" | "fr"): string[] {
  const raw = ((lang === "fr" ? text.replace(/-/g, " ") : text).toLowerCase().match(WORD) ?? []).map((w) => w.replace(/^[-.'’]+|[-.'’]+$/g, "")).filter(Boolean);
  const out: string[] = [];
  for (const w0 of raw) {
    if (/[\u0600-\u06FF]/.test(w0)) {
      const w = normaliseArabic(w0);
      if (AR_STOP.has(w0) || AR_STOP.has(w) || w.length < 2) continue;
      // "وما", "فهل", "وكيف": a stop word with the conjunction و / ف attached is still a stop word
      if (/^[وف]/.test(w) && (AR_STOP.has(w0.slice(1)) || AR_STOP.has(w.slice(1)))) continue;
      const st = stemAr(w0);
      if (AR_STOP.has(st)) continue;
      out.push("ar:" + st);
      continue;
    }
    const w = stripDiacritics(w0).replace(/'/g, "").replace(/’/g, "");
    if (lang === "fr") {
      const w1 = w0.replace(/^(l|d|j|n|s|c|qu)['’]/, "");
      const f = stripDiacritics(w1);
      if (FR_STOP.has(w1) || FR_STOP.has(f) || f.length < 2) continue;
      const m = FR_EN[f] ?? FR_EN[f.replace(/s$/, "")];
      if (m) { for (const e of m.split(" ")) out.push(stemEn(e)); continue; }
      if (EN_STOP.has(f)) continue;
      out.push(stemEn(f));
      continue;
    }
    if (EN_STOP.has(w) || w.length < 2) continue;
    for (const e of (EN_SYN[w] ?? w).split(" ")) out.push(stemEn(e));
  }
  return out;
}

function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
    prev.splice(0, prev.length, ...cur);
  }
  return prev[b.length];
}

interface Index {
  chunks: Chunk[];
  tf: Map<string, number>[];
  len: number[];
  avg: number;
  df: Map<string, number>;
  titleTokens: Set<string>[];
}

const indexes = new Map<KbLang, Index>();
export function resetIndex() { indexes.clear(); }

function indexFor(lang: KbLang): Index {
  let idx = indexes.get(lang);
  if (idx) return idx;
  const chunks = getKnowledge().filter((c) => c.lang === lang);
  const tf: Map<string, number>[] = [];
  const len: number[] = [];
  const df = new Map<string, number>();
  const titleTokens: Set<string>[] = [];
  for (const c of chunks) {
    const head = tokenize(`${c.heading} ${c.pageTitle}`, lang);
    const toks = [...tokenize(c.text, lang), ...head, ...head]; // heading words count triple
    const m = new Map<string, number>();
    for (const t of toks) m.set(t, (m.get(t) ?? 0) + 1);
    tf.push(m);
    len.push(toks.length);
    for (const t of m.keys()) df.set(t, (df.get(t) ?? 0) + 1);
    titleTokens.push(new Set(head));
  }
  idx = { chunks, tf, len, avg: len.reduce((a, b) => a + b, 0) / Math.max(1, len.length), df, titleTokens };
  indexes.set(lang, idx);
  return idx;
}

export interface Hit { chunk: Chunk; score: number; coverage: number }

export interface SearchOptions { lang: QueryLang; k?: number; context?: string[] }

/** Replace out-of-vocabulary tokens by their closest in-vocabulary spelling (typo tolerance). */
function fixTypos(tokens: string[], idx: Index): string[] {
  const vocab = [...idx.df.keys()];
  return tokens.map((t) => {
    if (idx.df.has(t) || t.replace(/^ar:/, "").length < 4 || /\d/.test(t)) return t;
    const isAr = t.startsWith("ar:");
    const max = isAr ? 1 : t.length >= 7 ? 2 : 1;
    let best = t, bd = max + 1;
    for (const v of vocab) {
      if (v.startsWith("ar:") !== isAr) continue;
      const d = editDistance(t, v, max);
      if (d < bd || (d === bd && (idx.df.get(v) ?? 0) > (idx.df.get(best) ?? 0))) { bd = d; best = v; }
    }
    return bd <= max ? best : t;
  });
}

export function search(query: string, { lang, k = 5, context = [] }: SearchOptions): Hit[] {
  const kbLang: KbLang = lang === "ar" ? "ar" : "en";
  const idx = indexFor(kbLang);
  const qLang = lang;
  let terms = fixTypos(tokenize(query, qLang), idx);
  // A very short follow-up ("and the fees?") borrows the topic words of the previous question.
  if (terms.length < 2 && context.length) terms = [...terms, ...fixTypos(tokenize(context.join(" "), qLang), idx)];
  terms = [...new Set(terms)];
  // Short words the website never uses ("won", "cup") are not searched for, but they still count as unanswered parts of the
  // question, at half weight: otherwise "Who won the world cup?" would look fully answered by a passage about "World Music".
  const shortUnknown = terms.filter((t) => !idx.df.has(t) && t.replace(/^ar:/, "").length === 3).length;
  terms = terms.filter((t) => idx.df.has(t) || t.replace(/^ar:/, "").length > 3);
  if (!terms.length) return [];
  const N = idx.chunks.length;
  const idf = (t: string) => Math.log(1 + (N - (idx.df.get(t) ?? 0) + 0.5) / ((idx.df.get(t) ?? 0) + 0.5));
  const unknownIdf = Math.log(1 + N + 0.5);
  const countable = terms.filter((t) => !WEAK.has(t));
  const totalIdf = (countable.length ? countable : terms).reduce((a, t) => a + (idx.df.has(t) ? idf(t) : unknownIdf), 0) + shortUnknown * unknownIdf * 0.5;
  const k1 = 1.4, b = 0.7;
  const hits: Hit[] = [];
  idx.chunks.forEach((chunk, i) => {
    let score = 0, matched = 0;
    const m = idx.tf[i];
    for (const t of terms) {
      const f = m.get(t);
      if (!f) continue;
      const w = idf(t);
      if (!WEAK.has(t) || !countable.length) matched += w;
      score += (WEAK.has(t) ? 0.3 : 1) * w * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * idx.len[i]) / idx.avg)));
      if (idx.titleTokens[i].has(t)) score += w * 0.6;
    }
    if (score > 0) hits.push({ chunk, score, coverage: totalIdf ? matched / totalIdf : 0 });
  });
  hits.sort((a, b2) => b2.score - a.score);
  return hits.slice(0, k);
}

/** Relevance judgement: is the top passage really about the question? */
export function isRelevant(hits: Hit[], min = 0.55): boolean {
  return !!hits[0] && hits[0].coverage >= min;
}
