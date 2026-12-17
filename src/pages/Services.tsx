import { useState } from "react";
import { Check } from "lucide-react";
import { CTA, PageHero, Section } from "../components/ui";
import { Dialog } from "../components/Dialog";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { serviceImage, wh } from "../lib/images";
import { R } from "../lib/routes";

const target: Record<string, string> = { studyAbroad: R.studyAbroad, training: R.training, english: R.english, german: R.german };

export default function Services() {
  const { t } = useLang();
  const s = t.services;
  usePageTitle(s.heroTitle);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const active = s.cards.find((c) => c.key === openKey);

  return (
    <>
      <PageHero title={s.heroTitle} subtitle={s.intro} />
      <Section className="!pt-4">
        <div className="grid gap-6 md:grid-cols-2">
          {s.cards.map((c) => (
            <article key={c.key} className="gold-frame flex flex-col overflow-hidden rounded-3xl bg-white">
              <img src={serviceImage[c.key]} {...wh(serviceImage[c.key])} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col items-start p-6">
                <h2 className="text-xl font-extrabold text-navy-900">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm text-navy-900/75">{c.text}</p>
                <CTA type="button" onClick={() => setOpenKey(c.key)} className="mt-5" aria-haspopup="dialog">{s.viewMore}</CTA>
              </div>
            </article>
          ))}
        </div>
      </Section>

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
                <CTA to={R.contact} variant="outline" icon={false}>{t.buttons.requestConsult}</CTA>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </>
  );
}
