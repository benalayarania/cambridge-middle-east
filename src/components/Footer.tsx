import { Mail, Phone } from "lucide-react";
import { LocationCard } from "./LocationCard";
import type { SVGProps } from "react";
import { CTA, LLink, Wave } from "./ui";
import { FrameWord } from "./motion";
import { useLang } from "../lib/i18n";
import { siteConfig as c } from "../lib/siteConfig";
import { R } from "../lib/routes";
import logo from "../assets/images/logo-600.webp";


const svg = (d: string) => (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d={d} /></svg>
);
const Facebook = svg("M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z");
const Youtube = svg("M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z");
const MessageCircle = svg("M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.100 1.300 2.400 1.500.3.100.5.100.600-.1l.9-1.100c.2-.3.4-.2.7-.1l1.900.9c.3.1.5.2.6.3.1.2.1.7-.1 1.300z");

export function Footer() {
  const { t, lang } = useLang();
  const f = t.footer;
  const socials = [
    { href: c.whatsapp, label: lang === "ar" ? "واتساب" : "WhatsApp", Icon: MessageCircle },
    { href: c.facebook, label: lang === "ar" ? "فيسبوك" : "Facebook", Icon: Facebook },
    { href: c.youtube, label: lang === "ar" ? "يوتيوب" : "YouTube", Icon: Youtube },
  ];
  const iconCls = "grid h-12 w-12 place-items-center text-white transition-all duration-300";

  return (
    <footer className="bg-white">
      <Wave />
      <div className="pattern-bg relative -mt-px overflow-hidden bg-navy-900 pb-14 pt-8 text-white">
        <div className="container-cme grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          <div className="lg:pe-10">
            <h2 className="mb-5 text-2xl font-bold uppercase"><FrameWord>{f.contactTitle}</FrameWord></h2>
            <ul className="space-y-1 text-sm text-white/90">
              {c.phone && (
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden /><a href={`tel:${c.phone.replace(/\s/g, "")}`} dir="ltr" className="foot-link inline-flex min-h-11 items-center">{c.phone}</a></li>
              )}
              {c.email && (
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden /><a href={`mailto:${c.email}`} className="foot-link inline-flex min-h-11 items-center">{c.email}</a></li>
              )}
              <li><LocationCard variant="inline" /></li>
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 border-gold-400/50 lg:border-x lg:px-8">
            <ul className="flex items-center justify-center gap-5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${iconCls} hover:-translate-y-1 hover:text-gold-400`}>
                      <Icon className="h-9 w-9" />
                    </a>
                  ) : (
                    <span role="img" aria-label={label} className={`${iconCls} opacity-90`}><Icon className="h-9 w-9" /></span>
                  )}
                </li>
              ))}
            </ul>
            <ul className="flex items-center justify-center gap-6 text-sm font-semibold text-white/95">
              {f.legal.map((l: string) => <li key={l}>{l}</li>)}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-1 lg:ps-10 lg:text-end">
            <h2 className="text-2xl font-bold uppercase leading-tight">
              {f.requestA} <span className="text-gold-400">{f.consultation}</span>
            </h2>
            <span className="mt-3 block h-px w-28 bg-gradient-to-r from-gold-400 to-transparent rtl:bg-gradient-to-l lg:ms-auto lg:bg-gradient-to-l lg:rtl:bg-gradient-to-r" aria-hidden />
            <p className="mt-3 max-w-sm text-sm text-white/85 lg:ms-auto">{f.requestText}</p>
            <div className="mt-5"><CTA to={R.contact}>{t.buttons.enquire}</CTA></div>
          </div>
        </div>
      </div>
      <div className="border-t border-gold-400/40 bg-white pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <div className="container-cme flex flex-col items-center justify-between gap-3 text-center text-xs text-navy-900/80 sm:flex-row sm:text-start">
          <LLink to={R.home} aria-label={t.siteName} className="inline-flex min-h-11 items-center"><img src={logo} alt="" width={102} height={40} className="h-10 w-auto" /></LLink>
          <p className="max-w-sm sm:text-end">© {new Date().getFullYear()} {t.legalName}. {f.rights}</p>
        </div>
      </div>
    </footer>
  );
}
