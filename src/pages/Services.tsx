import { useState } from "react";
import { Check } from "lucide-react";
import { CTA } from "../components/ui";
import { Ambient } from "../components/Ambient";
import { Dialog } from "../components/Dialog";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { serviceImage, wh } from "../lib/images";
import { R, STUDY_DESTINATIONS } from "../lib/routes";

const target: Record<string, string> = { studyAbroad: R.studyAbroad, training: R.training, english: R.english, german: R.german };

export default function Services() {
  const { t } = useLang();
  const s = t.services;
  usePageTitle(s.heroTitle);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const active = s.cards.find((c) => c.key === openKey);

  const card = (c: (typeof s.cards)[number], i: number) => {
    const wide = i < 2; // Figma 03: the first two services are full-width rows, the others sit side by side
    const Frame = (
      <div className="overflow-hidden rounded-[1.75rem] border-[3px] border-gold-500 bg-white shadow-card">
        <img src={serviceImage[c.key]} {...wh(serviceImage[c.key])} sizes={wide ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 40vw, 100vw"} alt="" loading={i < 2 ? "eager" : "lazy"} className={`w-full object-cover ${wide ? "aspect-[3/2] md:aspect-[3/2]" : "aspect-[3/2]"}`} />
      </div>
    );
    const Text = (
      <div className={wide ? "md:max-w-md" : "mt-6"}>
        <h2 className="text-balance text-2xl font-extrabold leading-tight text-navy-900 md:text-[2rem]">{c.title}</h2>
        <span className="mt-3 block h-0.5 w-full max-w-sm bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
        <p className="mt-4 text-navy-900/80 md:text-lg">{c.text}</p>
        <CTA type="button" onClick={() => setOpenKey(c.key)} className="mt-6" aria-haspopup="dialog">{s.viewMore}</CTA>
      </div>
    );
    return wide ? (
      <article key={c.key} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">{Frame}{Text}</article>
    ) : (
      <article key={c.key}>{Frame}{Text}</article>
    );
  };

  return (
    <>
      <section className="pattern-soft relative isolate bg-white py-10 md:py-14">
      <Ambient kind="dust" />
        <div className="container-cme">
          <h1 className="text-balance text-3xl font-extrabold uppercase leading-tight text-navy-900 md:text-5xl">{s.heroTitle}</h1>
          <span className="mt-4 block h-0.5 w-full max-w-md bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
          <p data-seo-description className="sr-only">{s.intro}</p>
          <div className="mt-10 space-y-12 md:space-y-16">
            {s.cards.slice(0, 2).map((c, i) => card(c, i))}
            <div className="grid gap-12 md:grid-cols-2 md:gap-12">{s.cards.slice(2).map((c, i) => card(c, i + 2))}</div>
          </div>
        </div>
      </section>

      <Dialog open={!!active} onClose={() => setOpenKey(null)} title={active?.title ?? ""}>
        {active && (
          <>
            <div className="relative">
              <img src={serviceImage[active.key]} {...wh(serviceImage[active.key])} alt="" className="h-44 w-full object-cover sm:h-56" />
              <div className="absolute inset-0 bg-white/60" />
              <h2 className="absolute inset-0 grid place-items-center px-10 text-center text-2xl font-extrabold text-navy-900 sm:text-3xl">{active.title}</h2>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-navy-900/80">{active.text}</p>
              <ul className="mt-4 space-y-3">
                {active.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-navy-900/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-brand-red text-brand-red"><Check className="h-3 w-3" aria-hidden /></span>{p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <CTA to={target[active.key]}>{s.overlayCta}</CTA>
                {active.key === "studyAbroad" && <CTA to={STUDY_DESTINATIONS} variant="goldOutline" icon={false}>{t.studyAbroad.destinationsCta}</CTA>}
                <CTA to={R.contact} variant="outline" icon={false}>{t.buttons.requestConsult}</CTA>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </>
  );
}
