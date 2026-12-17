import { useLocation } from "react-router-dom";
import { CheckCircle2, Info } from "lucide-react";
import { CTA } from "../components/ui";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { R } from "../lib/routes";
import logo from "../assets/images/logo.webp";

interface State { name?: string; date?: string; delivered?: boolean }

export default function Confirmation() {
  const { t, lang } = useLang();
  const c = t.confirmation;
  usePageTitle(c.thanksGeneric);
  const state = (useLocation().state ?? {}) as State;

  const date = state.date
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(state.date + "T00:00:00Z"))
    : c.dateNone;

  return (
    <section className="bg-cream px-4 py-12 md:py-20">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] border-2 border-gold-400 shadow-xl">
        <div className="grid h-32 place-items-center bg-gold-400 sm:h-40">
          <img src={logo} alt={t.legalName} width={240} height={95} className="h-20 w-auto rounded-xl bg-white px-3 py-1 sm:h-24" />
        </div>
        <div className="pattern-bg bg-navy-900 px-6 py-10 text-center text-white sm:px-12">
          <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-gold-400" aria-hidden />
          <h1 className="text-3xl font-extrabold text-gold-400 sm:text-5xl">{state.name ? `${c.thanks} ${state.name}!` : c.thanksGeneric}</h1>
          <p className="mt-3 text-lg">{c.booked}</p>
          <p className="mx-auto mt-6 max-w-md text-sm text-white/85">{c.body1}<br />{c.body2}</p>
          <p className="mt-6 text-sm"><span className="text-gold-400">{c.dateLabel}:</span> {date}</p>
          {state.delivered === false && (
            <p role="status" className="mx-auto mt-6 flex max-w-md items-start gap-2 rounded-xl border border-gold-400/70 bg-white/10 p-3 text-start text-xs text-gold-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{c.devNotice}
            </p>
          )}
          <div className="mt-8"><CTA to={R.home} icon={false}>{c.close}</CTA></div>
        </div>
      </div>
    </section>
  );
}
