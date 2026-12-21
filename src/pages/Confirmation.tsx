import { Navigate, useLocation } from "react-router-dom";
import { Info } from "lucide-react";
import { CTA } from "../components/ui";
import { Ambient } from "../components/Ambient";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { R } from "../lib/routes";
import logo from "../assets/images/logo.webp";

interface State { name?: string; date?: string; delivered?: boolean }

export default function Confirmation() {
  const { t, lang, path } = useLang();
  const c = t.confirmation;
  usePageTitle(c.thanksGeneric);
  const state = (useLocation().state ?? {}) as State;

  // Opened directly (no form was sent): there is nothing to confirm, so go to the contact form instead.
  if (state.delivered === undefined) return <Navigate to={path(R.contact)} replace />;

  const date = state.date
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(state.date + "T00:00:00Z"))
    : c.dateNone;

  return (
    <section className="relative isolate bg-cream px-4 py-12 md:py-20">
      <Ambient kind="rings" />
      <div className="mx-auto flex min-h-[32.5rem] max-w-[640px] flex-col overflow-hidden rounded-[2.25rem] shadow-xl">
        <div className="grid basis-[36%] place-items-center bg-gold-400 py-8">
          <img src={logo} alt={t.legalName} width={240} height={95} className="h-16 w-auto rounded-xl bg-white px-3 py-1 sm:h-20" />
        </div>
        <div className="pattern-bg flex flex-1 flex-col items-center justify-center bg-navy-900 px-6 py-10 text-center sm:px-12">
          <h1 className="text-balance font-display text-3xl font-bold text-gold-400 sm:text-[2.5rem]">{state.name ? `${c.thanks} ${state.name}!` : c.thanksGeneric}</h1>
          <p className="mt-2 text-lg text-gold-300">{c.booked}</p>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-gold-300">{c.body1}<br />{c.body2}</p>
          <p className="mt-5 text-sm text-white/90"><span className="text-gold-400">{c.dateLabel}:</span> {date}</p>
          {state.delivered === false && (
            <p role="status" className="mx-auto mt-5 flex max-w-md items-start gap-2 rounded-xl border border-gold-400/70 bg-white/10 p-3 text-start text-xs text-gold-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{c.devNotice}
            </p>
          )}
          <div className="mt-8"><CTA to={R.home} icon={false}>{c.close}</CTA></div>
        </div>
      </div>
    </section>
  );
}
