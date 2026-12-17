import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { en, type Content } from "../content/en";
import { ar } from "../content/ar";

export type Lang = "en" | "ar";
const dictionaries: Record<Lang, Content> = { en, ar };

interface Ctx {
  lang: Lang;
  t: Content;
  isRtl: boolean;
  /** Prefix an English path with /ar when the Arabic site is active. */
  path: (p: string) => string;
  /** Same page in another language. */
  switchPath: (to: Lang) => string;
}

const LangContext = createContext<Ctx | null>(null);

export const stripLang = (pathname: string) => {
  const stripped = pathname.replace(/^\/ar(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
};
const withLang = (lang: Lang, p: string) => (lang === "ar" ? (p === "/" ? "/ar" : `/ar${p}`) : p);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { pathname, search } = useLocation();
  const value = useMemo<Ctx>(
    () => ({
      lang,
      t: dictionaries[lang],
      isRtl: lang === "ar",
      path: (p) => withLang(lang, p),
      switchPath: (to) => withLang(to, stripLang(pathname)) + search,
    }),
    [lang, pathname, search],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
