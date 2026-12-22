import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Globe } from "lucide-react";
import { LLink } from "./ui";
import { useLang, stripLang } from "../lib/i18n";
import { R } from "../lib/routes";
import logo from "../assets/images/logo-600.webp";

export function Navbar() {
  const { t, lang, path, switchPath } = useLang();
  const { pathname } = useLocation();
  const current = stripLang(pathname);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // close everything on navigation
  useEffect(() => { setServicesOpen(false); setLangOpen(false); setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setServicesOpen(false); setLangOpen(false); setMobileOpen(false); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);

  const serviceLinks = [
    { to: R.services, label: t.serviceMenu.overview },
    { to: R.studyAbroad, label: t.serviceMenu.studyAbroad },
    { to: R.destinations, label: t.serviceMenu.destinations },
    { to: R.english, label: t.serviceMenu.english },
    { to: R.german, label: t.serviceMenu.german },
    { to: R.training, label: t.serviceMenu.training },
  ];
  const isActive = (to: string) => (to === R.home ? current === "/" : current === to || current.startsWith(to + "/"));
  const servicesActive = [R.services, R.studyAbroad, R.languages, R.training].some(isActive); // Destinations has its own menu item

  const frame = <svg className="frame-svg" aria-hidden focusable="false"><rect className="frame-rect" pathLength={1} rx="18" ry="18" /></svg>;
  const link = (to: string, label: string) => (
    <LLink
      key={to}
      to={to}
      aria-current={isActive(to) ? "page" : undefined}
      className={`frame-host frame-tight relative inline-flex min-h-11 items-center rounded-full px-2.5 py-2 text-xs font-bold uppercase tracking-wide transition-colors xl:px-4 ${isActive(to) ? "nav-active bg-white/15 text-gold-400" : "text-white hover:bg-white/10"}`}
    >
      <span className="frame-inner">{label}</span>
      <i className="nav-dot" aria-hidden />
      {frame}
    </LLink>
  );

  const pill = "flex min-h-11 items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2.5 text-xs font-bold uppercase text-white hover:bg-navy-800";

  return (
    <header className={`hdr sticky top-0 z-50 border-b border-gold-400/40 pt-[env(safe-area-inset-top)] ${scrolled ? "is-scrolled" : "bg-white shadow-sm"}`}>
      <div className="hdr-inner container-cme flex items-center justify-between gap-3 py-2.5">
        <LLink to={R.home} aria-label={t.siteName} className="inline-flex min-h-11 shrink-0 items-center">
          <img src={logo} alt={t.legalName} width={120} height={47} className="hdr-logo h-11 w-auto md:h-[3.75rem]" />
        </LLink>

        <nav aria-label={t.nav.main} className="hidden items-center gap-0.5 rounded-full bg-navy-900 p-1.5 lg:flex">
          {link(R.home, t.nav.home)}
          {link(R.about, t.nav.about)}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false); }}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen(true)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setServicesOpen((o) => !o); } }}
              className={`frame-host frame-tight relative flex min-h-11 items-center gap-1 rounded-full px-2.5 py-2 text-xs font-bold uppercase tracking-wide xl:px-4 ${servicesActive ? "nav-active bg-white/15 text-gold-400" : "text-white hover:bg-white/10"}`}
            >
              <span className="frame-inner">{t.nav.services}</span> <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden /><i className="nav-dot" aria-hidden />{frame}
            </button>
            {servicesOpen && (
              <div className="menu-in absolute start-0 top-full z-50 w-72 pt-2">
                <ul className="gold-frame overflow-hidden rounded-2xl bg-white py-2">
                  {serviceLinks.map((s) => (
                    <li key={s.to}>
                      <LLink to={s.to} className={`block px-4 py-2.5 text-sm font-semibold hover:bg-cream ${isActive(s.to) ? "text-brand-red" : "text-navy-900"}`}>
                        {s.label}
                      </LLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {link(R.partners, t.nav.partners)}
          {link(R.destinations, t.nav.destinations)}
          {link(R.faq, t.nav.faq)}
          {link(R.contact, t.nav.contact)}
        </nav>

        <div className="flex items-center gap-2">
          <div ref={langRef} className="relative">
            <button type="button" aria-expanded={langOpen} aria-haspopup="true" aria-label={t.nav.language} onClick={() => setLangOpen((o) => !o)} className={pill}>
              <Globe className="h-4 w-4" aria-hidden /> {lang === "en" ? "EN" : "ع"} <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            {langOpen && (
              <ul className="menu-in gold-frame absolute end-0 top-full z-50 mt-2 w-36 overflow-hidden rounded-xl bg-white py-1">
                <li><Link lang="en" hrefLang="en" to={switchPath("en")} className={`block px-4 py-3 text-sm font-semibold hover:bg-cream ${lang === "en" ? "text-brand-red" : "text-navy-900"}`}>English</Link></li>
                <li><Link lang="ar" hrefLang="ar" to={switchPath("ar")} className={`block px-4 py-3 text-sm font-semibold hover:bg-cream ${lang === "ar" ? "text-brand-red" : "text-navy-900"}`}>العربية</Link></li>
              </ul>
            )}
          </div>
          <button
            type="button"
            className="burger grid h-11 w-11 place-content-center rounded-full bg-navy-900 text-gold-400 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label={t.nav.main} className="drawer-in max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gold-400/40 bg-navy-900 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 text-white lg:hidden">
          <ul className="space-y-1">
            {[
              { to: R.home, label: t.nav.home },
              { to: R.about, label: t.nav.about },
            ].map((l) => (
              <li key={l.to}><LLink to={l.to} className={`flex min-h-11 items-center rounded-lg px-3 py-3 text-sm font-bold uppercase ${isActive(l.to) ? "bg-white/15 text-gold-400" : ""}`}>{l.label}</LLink></li>
            ))}
            <li className="px-3 pt-3 text-xs font-bold uppercase tracking-wide text-gold-400">{t.nav.services}</li>
            {serviceLinks.map((s) => (
              <li key={s.to}><LLink to={s.to} className={`flex min-h-11 items-center rounded-lg px-6 py-2.5 text-sm font-medium ${isActive(s.to) ? "bg-white/15 text-gold-400" : ""}`}>{s.label}</LLink></li>
            ))}
            {[
              { to: R.partners, label: t.nav.partners },
              { to: R.destinations, label: t.nav.destinations },
              { to: R.faq, label: t.nav.faq },
              { to: R.contact, label: t.nav.contact },
            ].map((l) => (
              <li key={l.to}><LLink to={l.to} className={`flex min-h-11 items-center rounded-lg px-3 py-3 text-sm font-bold uppercase ${isActive(l.to) ? "bg-white/15 text-gold-400" : ""}`}>{l.label}</LLink></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
