/** Language detection (Arabic script / French / English) – no model needed. */
export type Lang = "en" | "fr" | "ar";

const FR_HINT = /\b(bonjour|salut|merci|quels?|quelles?|comment|pourquoi|est-ce|je|vous|nous|puis-je|peux|voudrais|souhaite|cours|allemagne|allemand|anglais|formation|étudier|etudier|études|etudes|bureau|joindre|contacter|adresse|prix|frais|avez|proposez|propose|combien|où|ou est|sont|dans|pour|avec|une|des|les|du|au|aux|c'est|j'ai|qu'est|quel)\b|[àâçéèêëîïôûùüÿœ]/i;
const FR_STRONG = /\b(bonjour|salut|merci|quels?|quelles?|comment|pourquoi|est-ce|vous|nous|puis-je|voudrais|souhaite|proposez|avez-vous|combien|j'ai|qu'est|s'il)\b/i;
const EN_HINT = /\b(the|what|which|how|do|does|you|your|can|is|are|where|when|about|and|for|with|please|hello|hi)\b/i;

export function detectLanguage(text: string, hint?: string): Lang {
  const arabic = (text.match(/[\u0600-\u06FF]/g) ?? []).length;
  const latin = (text.match(/[A-Za-zÀ-ÿ]/g) ?? []).length;
  if (arabic > 0 && arabic >= latin * 0.5) return "ar";
  if (FR_STRONG.test(text)) return "fr";
  const frHits = (text.toLowerCase().match(new RegExp(FR_HINT.source, "gi")) ?? []).length;
  const enHits = (text.match(new RegExp(EN_HINT.source, "gi")) ?? []).length;
  if (frHits > enHits && frHits >= 1) return "fr";
  if (enHits > 0) return "en";
  // too short to tell (a single word such as "Visa?"): keep the language the visitor was already using / the page language
  if (hint === "fr" || hint === "en") return hint;
  // Latin letters only (e.g. "I want to study in Berlin" typed on the Arabic site): never search the Arabic texts with it.
  if (hint === "ar" && !latin) return "ar";
  return "en";
}
