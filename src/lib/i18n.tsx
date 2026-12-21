import { useContext, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { en, type Content } from "../content/en";
import { ar } from "../content/ar";
import { LangContext, type Ctx, type Lang } from "./langContext";

export type { Lang };
const dictionaries: Record<Lang, Content> = { en, ar };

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
