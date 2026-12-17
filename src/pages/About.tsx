import { useId, useState } from "react";
import { Eye, Target, Handshake, Check } from "lucide-react";
import { ConsultCard, CTA, Heading, LLink, Section, Wave } from "../components/ui";
import { GoldWave } from "../components/GoldWave";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { img, wh } from "../lib/images";
import { R } from "../lib/routes";

const icons = [Eye, Target, Handshake];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  usePageTitle(a.heroTitle);
  const hasTabs = a.tabs.length > 0;
  const photoHero = a.heroTitleB !== ""; // the Arabic design has its own hero, with the title on one line
  return (
    <>
      {photoHero ? <HeroPhoto /> : <HeroSplit />}

      {hasTabs && <ConsultancyTabs />}

      <section className={`relative z-10 pb-14 ${hasTabs ? "pt-16 md:pt-24" : "-mt-6 pt-0 md:-mt-24"}`}>
        <div className="container-cme grid gap-x-6 gap-y-14 md:grid-cols-3">
          {a.cards.map((c, i) => {
            const Icon = icons[i];
            return (
              <article key={c.title} className="gold-frame relative flex flex-col overflow-visible rounded-[1.6rem] bg-white text-center">
                <span className="icon-orb absolute -top-9 start-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 text-white shadow-lg rtl:translate-x-1/2">
                  <Icon className="h-8 w-8" aria-hidden />
                </span>
                <div className="flex flex-1 flex-col items-center px-7 pb-24 pt-14">
                  <h2 className="text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.6rem]">{c.title}</h2>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-navy-900/85">{c.text}</p>
                </div>
                <GoldWave className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full overflow-hidden rounded-b-[1.6rem]" />
              </article>
            );
          })}
        </div>
      </section>

      <Section tone="cream">
        <h2 className="text-center text-2xl font-extrabold text-navy-900 md:text-4xl">{a.valuesTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-gold-400/70 bg-white p-6">
              <h3 className="font-extrabold text-brand-red">{v.title}</h3>
              <p className="mt-2 text-sm text-navy-900/75">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <img src={img.portrait} {...wh(img.portrait)} alt="" loading="lazy" className="gold-frame aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 md:text-3xl">{a.advantagesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {a.advantages.map((x) => (
                <li key={x} className="flex items-start gap-3 text-navy-900/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-red text-brand-red"><Check className="h-3.5 w-3.5" aria-hidden /></span>{x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="!pt-0"><ConsultCard title={a.ctaTitle} text={a.ctaText} /></Section>
    </>
  );
}

/** English frame: full-width photograph of the two students with the Qatar-flag shape, title over a navy fade, white curve below. */
function HeroPhoto() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <img
        src={img.aboutStudents}
        {...wh(img.aboutStudents)}
        sizes="100vw"
        alt=""
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,18,47,.05)_0%,rgba(0,18,47,.1)_28%,rgba(0,27,74,.82)_66%,#001b4a_100%)]" />
      <div className="container-cme flex min-h-[34rem] flex-col justify-end pb-24 pt-52 text-center md:min-h-[min(58vw,52rem)] md:pb-36">
        <h1 className="mx-auto max-w-4xl text-balance text-3xl font-bold uppercase leading-tight sm:text-4xl md:text-[2.75rem]">
          <span className="in-up block" style={{ "--d": 150 } as React.CSSProperties}>
            {a.heroTitleA} <span className="text-gold-300">{a.heroTitleGold}</span>
          </span>
          <span className="in-up block" style={{ "--d": 300 } as React.CSSProperties}>{a.heroTitleB}</span>
        </h1>
        <span className="in-up mx-auto mt-3 block h-0.5 w-56 bg-gradient-to-r from-transparent via-gold-400 to-transparent" style={{ "--d": 450 } as React.CSSProperties} aria-hidden />
        <p data-seo-description className="in-up mx-auto mt-6 max-w-3xl text-pretty text-sm leading-relaxed text-white/90 md:text-lg" style={{ "--d": 600 } as React.CSSProperties}>
          {a.heroText}
        </p>
      </div>
      <Wave fill="#ffffff" className="absolute inset-x-0 bottom-0 -mb-px" />
    </section>
  );
}

/** Arabic frame: navy gradient with the consultant-and-globe photograph on the far side, text and red button on the reading side. */
function HeroSplit() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-x-0 top-0 -z-20 h-72 md:inset-y-0 md:end-0 md:h-auto md:w-[58%] md:inset-x-auto">
        <img src={img.aboutConsultant} {...wh(img.aboutConsultant)} sizes="55vw" alt="" loading="eager" className="h-full w-full object-cover object-center" />
      </div>
      <div className="hero-overlay-about absolute inset-0 -z-10" />
      <div className="container-cme grid min-h-[27rem] items-center pb-32 pt-56 md:min-h-[38rem] md:grid-cols-2 md:pb-44 md:pt-12">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-6xl">{a.heroTitleA}</h1>
          <span className="mt-4 block h-0.5 w-48 bg-gradient-to-r from-gold-400 to-transparent rtl:bg-gradient-to-l" aria-hidden />
          <p data-seo-description className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/90 md:text-lg">{a.heroText}</p>
          <div className="mt-7"><CTA to={R.services}>{a.heroCta}</CTA></div>
        </div>
      </div>
      <Wave fill="#ffffff" className="absolute inset-x-0 bottom-0 -mb-px" />
    </section>
  );
}

/** The three tabs under the hero, followed by the "Consultancy Service" copy. */
function ConsultancyTabs() {
  const { t, isRtl } = useLang();
  const a = t.about;
  const [active, setActive] = useState(a.tabs[0].key);
  const uid = useId();
  const cards = t.services.cards;
  const panelFor = (key: string) => {
    if (key === "training") return cards.filter((c) => c.key === "training").map((c) => ({ ...c, to: R.training }));
    if (key === "language") return cards.filter((c) => c.key === "english" || c.key === "german").map((c) => ({ ...c, to: c.key === "english" ? R.english : R.german }));
    return [];
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = a.tabs.length;
    const [forward, back] = isRtl ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"]; // the next tab is on the left in Arabic
    const next = e.key === forward ? (i + 1) % n : e.key === back ? (i + n - 1) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(a.tabs[next].key);
    document.getElementById(`${uid}-tab-${a.tabs[next].key}`)?.focus();
  };
  return (
    <section className="pt-10 md:pt-14">
      <div className="container-cme">
        <div role="tablist" aria-label={a.consult.titleA + " " + a.consult.titleRed} className="grid gap-3 md:grid-cols-3 md:gap-4">
          {a.tabs.map((tab, i) => {
            const on = tab.key === active;
            return (
              <button
                key={tab.key}
                id={`${uid}-tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${uid}-panel-${tab.key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(tab.key)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-14 rounded-lg border-[3px] px-5 py-3 text-center font-display text-[0.95rem] leading-snug transition-colors ${
                  on
                    ? "border-gold-400 bg-brand-red text-white shadow-md"
                    : "border-gold-400/80 bg-white text-navy-900 hover:bg-gold-300/30"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {a.tabs.map((tab) => (
          <div key={tab.key} role="tabpanel" id={`${uid}-panel-${tab.key}`} aria-labelledby={`${uid}-tab-${tab.key}`} hidden={tab.key !== active} className="mt-10 md:mt-12">
            {tab.key === "study" ? (
              <>
                <Heading a={a.consult.titleA} hi={a.consult.titleRed} className="md:text-[2.5rem]" />
                <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
                <div className="mt-8 max-w-[75rem] space-y-6 text-[1.02rem] leading-[1.7] text-navy-900 md:text-[1.15rem]">
                  {a.consult.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <CTA to={R.destinations}>{a.consult.cta1}</CTA>
                  <CTA to={R.contact} variant="goldOutline" icon={false}>{a.consult.cta2}</CTA>
                </div>
              </>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {panelFor(tab.key).map((c) => (
                  <article key={c.key} className="gold-frame rounded-2xl bg-white p-6">
                    <h2 className="text-xl font-extrabold uppercase text-navy-900">{c.title}</h2>
                    <p className="mt-3 text-navy-900/85">{c.text}</p>
                    <ul className="mt-4 space-y-2 text-sm text-navy-900/85">
                      {c.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden />{pt}</li>
                      ))}
                    </ul>
                    <div className="mt-5"><LLink to={c.to} className="font-bold text-brand-red underline-offset-4 hover:underline">{t.buttons.learnMore}</LLink></div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
