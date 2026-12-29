import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { LangProvider, useLang, type Lang } from "../lib/i18n";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { startAutoReveal } from "../lib/autoReveal";
import { useSeo } from "../lib/seo";

// The assistant is loaded after the page itself, so it never slows the first paint.
const ChatWidget = lazy(() => import("./chat/ChatWidget"));

function Shell() {
  const { t, lang, isRtl } = useLang();
  const { pathname, hash, key } = useLocation();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [lang, isRtl]);
  const mainRef = useRef<HTMLElement>(null);
  const lastPath = useRef<string | null>(null);
  // New page: back to the top, and move keyboard / screen-reader focus to the page content (not on first load).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const changed = lastPath.current !== null && lastPath.current !== pathname;
    lastPath.current = pathname;
    if (changed) mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);
  // Address with a #section (e.g. /study-abroad#destinations): pages load on demand, so wait for the section, then keep it
  // in place while images and the carousel above and around it settle. Any scroll by the visitor stops this at once.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    let until = performance.now() + 20000; // slow connection: time for the page to arrive
    let found = false;
    let timer = 0;
    const stop = () => window.clearTimeout(timer);
    const tick = () => {
      const el = document.getElementById(id);
      if (el && !found) { found = true; until = performance.now() + 2500; }
      const margin = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
      if (el && Math.abs(el.getBoundingClientRect().top - margin) > 4) el.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
      if (performance.now() < until) timer = window.setTimeout(tick, 80);
    };
    tick();
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    return () => { stop(); events.forEach((e) => window.removeEventListener(e, stop)); };
  }, [hash, key]);
  useEffect(() => {
    const root = document.getElementById("main");
    return root ? startAutoReveal(root) : undefined;
  }, []);
  useSeo();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-white px-4 py-2 font-bold text-navy-900 focus:not-sr-only focus:fixed focus:start-3 focus:top-3">{t.skip}</a>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <div key={pathname} className="page-enter">
        <Suspense fallback={<div className="min-h-[100svh]" role="status" aria-live="polite"><span className="sr-only">{t.nav.loading}</span></div>}>
          <Outlet />
        </Suspense>
        </div>
      </main>
      <Footer />
      {import.meta.env.VITE_DISABLE_CHAT !== "true" && <Suspense fallback={null}><ChatWidget /></Suspense>}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          aria-label={t.nav.backToTop}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-[max(1.25rem,env(safe-area-inset-right))] ltr:bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.5rem)] z-40 grid h-12 w-12 place-items-center rounded-full border border-gold-400 bg-navy-900 text-gold-400 shadow-lg hover:bg-brand-red hover:text-white"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}

export default function Layout({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell />
    </LangProvider>
  );
}
