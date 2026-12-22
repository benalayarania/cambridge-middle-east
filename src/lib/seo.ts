import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLang, stripLang } from "./i18n";
import { siteConfig } from "./siteConfig";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}
function setLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(sel);
  if (!el) { el = document.createElement("link"); el.rel = rel; if (hreflang) el.hreflang = hreflang; document.head.appendChild(el); }
  el.href = href;
}

/** Keeps meta description, Open Graph, canonical and hreflang in step with the current page and language. */
export function useSeo() {
  const { pathname } = useLocation();
  const { lang, t } = useLang();
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    const update = () => {
      const tagged = document.documentElement.dataset.seoDescription || main.querySelector<HTMLElement>("[data-seo-description]")?.textContent?.trim();
      const fallback = [...main.querySelectorAll("p")].map((p) => p.textContent?.trim() ?? "").find((x) => x.length >= 60);
      const description = (tagged || fallback || t.home.text).slice(0, 200);
      const title = document.title;
      setMeta("name", "description", description);
      setMeta("property", "og:title", title);
      setMeta("property", "og:description", description);
      setMeta("property", "og:type", "website");
      setMeta("property", "og:site_name", t.siteName);
      setMeta("property", "og:locale", lang === "ar" ? "ar_AR" : "en_US");
      setMeta("property", "og:locale:alternate", lang === "ar" ? "en_US" : "ar_AR");
      setMeta("name", "twitter:card", "summary_large_image");
      setMeta("name", "twitter:title", title);
      setMeta("name", "twitter:description", description);
      if (siteConfig.siteUrl) {
        const base = siteConfig.siteUrl;
        const rest = stripLang(pathname);
        const en = base + (rest === "/" ? "/" : rest);
        const ar = base + (rest === "/" ? "/ar" : `/ar${rest}`);
        setLink("canonical", lang === "ar" ? ar : en);
        setLink("alternate", en, "en");
        setLink("alternate", ar, "ar");
        setLink("alternate", en, "x-default");
        setMeta("property", "og:url", lang === "ar" ? ar : en);
        setMeta("property", "og:image", `${base}/og-image.jpg`);
        setMeta("name", "twitter:image", `${base}/og-image.jpg`);
      }
    };
    // pages are code-split, so wait for their content to appear
    let raf = 0;
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => window.setTimeout(update, 30)); };
    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(main, { childList: true, subtree: true });
    const stop = window.setTimeout(() => mo.disconnect(), 2500);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); window.clearTimeout(stop); };
  }, [pathname, lang, t]);
}
