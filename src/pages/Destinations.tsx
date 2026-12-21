import { CityCard, ConsultCard, CTA, PhotoCredits, Section } from "../components/ui";
import { DestinationCarousel } from "../components/DestinationCarousel";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { img, wh } from "../lib/images";
import { siteConfig } from "../lib/siteConfig";
import { R } from "../lib/routes";

export default function Destinations() {
  const { t } = useLang();
  const d = t.destinations;
  const s = t.studyAbroad;
  usePageTitle(d.heroTitle);
  return (
    <>
      <Section className="pattern-soft overflow-hidden !pb-6 !pt-8 md:!pt-12">
        <div className="relative">
          <div className="relative z-10 max-w-3xl">
            <h1 className="font-display text-[1.7rem] font-bold uppercase leading-tight text-navy-900 sm:text-4xl md:text-[2.5rem]">
              <span className="block">{d.titleA}</span>
              <span className="block text-brand-red md:ps-[11rem]">{d.titleB}</span>
            </h1>
            <p data-seo-description className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-navy-900/85 md:text-base">{d.intro}</p>
          </div>
          <div className="pointer-events-none absolute top-2 end-0 hidden w-[14%] md:block" aria-hidden>
            <img src={img.plane} {...wh(img.plane)} sizes="25vw" alt="" className="w-full -rotate-3 rtl:-scale-x-100" />
            <svg viewBox="0 0 200 90" className="absolute -bottom-6 -start-28 w-36 text-navy-900/70 rtl:scale-x-[-1]" fill="none"><path d="M200 8 C150 10 120 60 80 62 C40 64 40 20 70 26 C100 32 70 80 10 76" stroke="currentColor" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" /></svg>
          </div>
        </div>
        <div className="mt-6 md:mt-4">
          <DestinationCarousel
            variant="detail"
            items={t.home.destCards.map((card) => {
              const f = d.featured.find((x) => x.key === card.key);
              const name = f?.title ?? card.label;
              return { ...card, intro: f?.text, ask: { label: s.askCity.replace("{city}", name), message: s.cityMessage.replace("{city}", name) } };
            })}
            title={`${d.titleA} ${d.titleB}`}
            uniLabel={d.uniLabel}
            uniPending={d.uniPending}
          />
        </div>
        {siteConfig.showDraftNotices && <p className="mt-1 text-center text-xs text-navy-900/70">{t.draftNotice}</p>}
      </Section>

      <Section className="!pt-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-2xl font-bold uppercase text-navy-900 md:text-3xl">{d.optionsTitle}</h2>
          <span className="mx-auto mt-2 block h-px w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent" aria-hidden />
          <p className="mt-5 text-pretty text-navy-900/85 md:text-lg">{d.optionsText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTA to={R.services}>{t.buttons.explore}</CTA>
            <CTA variant="goldOutline" icon={false} onClick={() => window.dispatchEvent(new Event("cme-carousel-next"))}>{d.nextDest}</CTA>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <h2 className="mb-6 text-2xl font-extrabold text-navy-900 md:text-3xl">{d.allTitle}</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {t.cities.map((c) => <CityCard key={c.key} cityKey={c.key} name={c.name} text={c.text} />)}
        </ul>
        <PhotoCredits />
        <div className="mt-8 text-center"><CTA to={R.programmes} variant="goldOutline" icon={false}>{d.optionsCta}</CTA></div>
      </Section>
      <Section className="!pt-0"><ConsultCard title={t.about.ctaTitle} text={t.about.ctaText} /></Section>
    </>
  );
}
