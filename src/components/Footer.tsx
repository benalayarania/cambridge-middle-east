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
/** Brand glyphs (single colour, so they follow the footer's text colour). */
const Facebook = svg("M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z");
const Youtube = svg("M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z");
const WhatsApp = svg("M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z");
const TikTok = svg("M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z");
const LinkedIn = svg("M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z");
const Instagram = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5.2" />
    <circle cx="12" cy="12" r="4.1" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export function Footer() {
  const { t, lang } = useLang();
  const f = t.footer;
  const s = f.social;
  const phones = c.footerPhones[lang === "ar" ? "ar" : "en"];
  const phonePairs = Array.from({ length: Math.ceil(phones.length / 2) }, (_, i) => phones.slice(i * 2, i * 2 + 2)); // two numbers per line, as in the document
  const socials = [
    { href: c.whatsappCommunity, label: s.whatsapp, Icon: WhatsApp },
    { href: c.facebook, label: s.facebook, Icon: Facebook },
    { href: c.instagram, label: s.instagram, Icon: Instagram },
    { href: c.tiktok, label: s.tiktok, Icon: TikTok },
    { href: c.linkedin, label: s.linkedin, Icon: LinkedIn },
    { href: c.youtube, label: s.youtube, Icon: Youtube },
  ].filter((x) => x.href);
  const iconCls = "grid h-12 w-12 place-items-center rounded-full border border-gold-400/60 text-white transition-all duration-300";

  return (
    <footer className="bg-white">
      <Wave />
      <div className="pattern-bg relative -mt-px overflow-hidden bg-navy-900 pb-14 pt-8 text-white">
        <div className="container-cme grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          <div className="lg:pe-10">
            <h2 className="mb-5 text-2xl font-bold uppercase"><FrameWord>{f.contactTitle}</FrameWord></h2>
            <ul className="space-y-1 text-sm text-white/90">
              {phonePairs.length > 0 && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-3.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                  <span className="sr-only">{f.telephone}</span>
                  <span className="flex flex-col">
                    {phonePairs.map((pair) => (
                      <span key={pair.join()} dir="ltr" className="flex flex-wrap items-center gap-x-2 self-start">
                        {pair.map((n, i) => (
                          <span key={n} className="inline-flex items-center gap-x-2">
                            {i > 0 && <span className="text-gold-400" aria-hidden>|</span>}
                            <a href={`tel:${n.replace(/\s/g, "")}`} className="foot-link inline-flex min-h-11 items-center">{n}</a>
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                </li>
              )}
              {c.whatsapp && (
                <li className="flex items-center gap-3"><WhatsApp className="h-4 w-4 shrink-0 text-gold-400" /><a href={c.whatsapp} target="_blank" rel="noopener noreferrer" className="foot-link inline-flex min-h-11 items-center">{f.whatsappChat}</a></li>
              )}
              {c.email && (
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden /><a href={`mailto:${c.email}`} className="foot-link inline-flex min-h-11 items-center">{c.email}</a></li>
              )}
              <li><LocationCard variant="inline" /></li>
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 border-gold-400/50 text-center lg:border-x lg:px-8">
            <h2 className="text-2xl font-bold uppercase"><FrameWord>{f.followTitle}</FrameWord></h2>
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} ${f.opensNewTab}`}
                    title={label}
                    className={`${iconCls} hover:-translate-y-1 hover:border-gold-400 hover:bg-gold-400 hover:text-navy-900 focus-visible:-translate-y-1 focus-visible:bg-gold-400 focus-visible:text-navy-900`}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={c.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold-400 bg-gold-400/10 px-5 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gold-400 hover:text-navy-900 focus-visible:bg-gold-400 focus-visible:text-navy-900"
            >
              <WhatsApp className="h-5 w-5 shrink-0 text-gold-400 transition-colors group-hover:text-navy-900 group-focus-visible:text-navy-900" />
              <span>{f.whatsappCommunity}</span>
              <span className="sr-only">{f.opensNewTab}</span>
            </a>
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
