// Single source of truth for English paths. The Arabic site mirrors every path under /ar.
export const R = {
  home: "/",
  about: "/about",
  services: "/services",
  studyAbroad: "/study-abroad",
  programmes: "/study-abroad/programmes",
  undergraduate: "/study-abroad/programmes/undergraduate",
  postgraduate: "/study-abroad/programmes/postgraduate",
  languages: "/language-courses",
  english: "/language-courses/english",
  german: "/language-courses/german",
  training: "/training",
  partners: "/partners",
  faq: "/faq",
  contact: "/contact",
  confirmation: "/confirmation",
} as const;

/** Study destinations are a section of the Study Abroad Consultancy page (the old /destinations address redirects here). */
export const STUDY_DESTINATIONS = `${R.studyAbroad}#destinations`;

export const programmePath = (level: Level, slug: string) => `${R.programmes}/${level}/${slug}`;
export const trainingPath = (slug: string) => `${R.training}/${slug}`;

export type Level = "undergraduate" | "postgraduate";
