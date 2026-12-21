import { useEffect } from "react";
import { useLang } from "./i18n";

/** "Education Consultancy in Doha for Admission to German Universities" – built from the hero lines (the `|` marks a line break). */
const sentence = (s: string) => s.replace(/\|/g, " ").replace(/\s+/g, " ").trim().toLowerCase().replace(/(^|\s)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase()).replace(/\b(In|For|To|Of|And)\b(?!$)/g, (w) => w.toLowerCase());

export function usePageTitle(title?: string) {
  const { t } = useLang();
  useEffect(() => {
    const h = t.home;
    const home = sentence([h.titleA, h.titleGold, h.titleB].filter(Boolean).join(" "));
    document.title = title ? `${title} | ${t.siteName}` : `${t.siteName} | ${home}`;
  }, [title, t]);
}
