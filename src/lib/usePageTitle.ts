import { useEffect } from "react";
import { useLang } from "./i18n";

/** "Education Consultancy in Doha for Admission to German Universities" – built from the hero lines (the `|` marks a line break). */
const sentence = (s: string) => s.replace(/\|/g, " ").replace(/\s+/g, " ").trim().toLowerCase().replace(/(^|\s)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase()).replace(/\b(In|For|To|Of|And)\b(?!$)/g, (w) => w.toLowerCase());

/**
 * Sets the tab title. `full` replaces the whole title (the client's own title tag); `description`, when given,
 * becomes the page's meta description (read by useSeo) instead of the first paragraph of the page.
 */
export function usePageTitle(title?: string, opts: { full?: string; description?: string } = {}) {
  const { t } = useLang();
  const { full, description } = opts;
  useEffect(() => {
    const h = t.home;
    const home = sentence([h.titleA, h.titleGold, h.titleB].filter(Boolean).join(" "));
    document.title = full || (title ? `${title} | ${t.siteName}` : `${t.siteName} | ${home}`);
    const root = document.documentElement;
    if (description) root.dataset.seoDescription = description;
    else delete root.dataset.seoDescription;
  }, [title, full, description, t]);
}
