import { useId, useState } from "react";
import { Eye, Target, Handshake, Check, CircleCheckBig } from "lucide-react";
import { CTA, Heading, LLink, Section, Wave } from "../components/ui";
import { GoldWave } from "../components/GoldWave";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { img, wh } from "../lib/images";
import { R, STUDY_DESTINATIONS } from "../lib/routes";

const icons = [Eye, Target, Handshake];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  usePageTitle(a.heroTitle, { full: a.seoTitle });
  const hasTabs = a.tabs.length > 0;
  const photoHero = a.heroTitleB !== ""; // the Arabic design has its own hero, with the title on one line
  return (
    <>
      {photoHero ? <HeroPhoto /> : <HeroSplit />}

      {hasTabs && <ConsultancyTabs />}

      {a.extra ? <MissionVision /> : (
      <section className={`relative z-10 pb-14 ${hasTabs ? "pt-16 md:pt-24" : "-mt-6 pt-0 md:-mt-24"}`}>
        <div className="container-cme grid gap-x-6 gap-y-14 md:grid-cols-3">
          {a.cards.map((c, i) => (
            <InfoCard key={c.title} Icon={icons[i]} title={c.title} text={c.text} className="" />
          ))}
        </div>
      </section>
      )}

      {a.values.length > 0 && <Section tone="cream">
        <h2 className="text-center text-2xl font-extrabold text-navy-900 md:text-4xl">{a.valuesTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-gold-400/70 bg-white p-6">
              <h3 className="font-extrabold text-brand-red">{v.title}</h3>
              <p className="mt-2 text-sm text-navy-900/75">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>}

      {a.advantages.length > 0 && <Section>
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
      </Section>}

      <Section className="!pt-0">
        <div className="pattern-bg relative overflow-hidden rounded-3xl border border-gold-400/60 bg-navy-900 p-8 text-center text-white md:p-12">
          <h2 className="text-2xl font-extrabold text-gold-400 md:text-3xl">{a.speak.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">{a.speak.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CTA to={R.contact}>{a.speak.cta1}</CTA>
            <CTA to={R.services} variant="outlineLight" icon={false}>{a.speak.cta2}</CTA>
          </div>
        </div>
      </Section>
    </>
  );
}

function InfoCard({ Icon, title, text, className = "" }: { Icon: typeof Eye; title: string; text: string; className?: string }) {
  return (
    <article className={`gold-frame relative flex flex-col overflow-visible rounded-[1.6rem] bg-white text-center ${className}`}>
      <span className="icon-orb absolute -top-9 start-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 text-white shadow-lg rtl:translate-x-1/2">
        <Icon className="h-8 w-8" aria-hidden />
      </span>
      <div className="flex flex-1 flex-col items-center px-7 pb-24 pt-14">
        <h2 className="text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.6rem]">{title}</h2>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-navy-900/85">{text}</p>
      </div>
      <GoldWave className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full overflow-hidden rounded-b-[1.6rem]" />
    </article>
  );
}

/** English frames 02.01-02.03: Our Mission and Our Vision side by side, then the wide Our Approach card. */
function MissionVision() {
  const { t } = useLang();
  const x = t.about.extra!;
  return (
    <section className="relative z-10 pb-14 pt-20 md:pt-28">
      <div className="container-cme">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          <InfoCard Icon={Target} title={x.mission.title} text={x.mission.text} />
          <InfoCard Icon={Eye} title={x.vision.title} text={x.vision.text} />
        </div>
        <article className="gold-frame relative mt-20 overflow-visible rounded-[1.6rem] bg-white md:mt-24">
          <span className="icon-orb absolute -top-9 start-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 text-white shadow-lg rtl:translate-x-1/2">
            <Handshake className="h-8 w-8" aria-hidden />
          </span>
          <div className="px-6 pb-28 pt-14 md:px-14">
            <h2 className="text-center text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.6rem]">{x.approach.title}</h2>
            {x.approach.intro && <p className="mt-6 text-pretty leading-relaxed text-navy-900/90 md:text-justify">{x.approach.intro}</p>}
            <div className="mt-6 space-y-6">
              {x.approach.items.map((it) => (
                <div key={it.title}>
                  <h3 className="font-bold text-navy-900">{it.title}</h3>
                  <p className="mt-1 text-pretty leading-relaxed text-navy-900/90 md:text-justify">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
          <GoldWave className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full overflow-hidden rounded-b-[1.6rem]" />
        </article>
      </div>
    </section>
  );
}

function TrainingPanel() {
  const { t } = useLang();
  const x = t.about.extra!.training;
  return (
    <>
      <Heading a={x.titleA} hi={x.titleRed} className="md:text-[2.5rem]" />
      <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
      <h3 className="mt-8 text-2xl font-medium text-navy-900 md:text-[1.9rem]">{x.subtitle}</h3>
      <div className="mt-4 max-w-[62rem] space-y-5 leading-[1.7] text-navy-900 md:text-[1.05rem]">
        {x.intro.map((p) => <p key={p}>{p}</p>)}
      </div>
      <ul className="mt-6 space-y-5">
        {x.items.map((it) => (
          <li key={it.title} className="flex items-start gap-3">
            <CircleCheckBig className="mt-1 h-6 w-6 shrink-0 text-brand-red" aria-hidden />
            <div>
              <h4 className="text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.5rem]">{it.title}</h4>
              <p className="mt-1 max-w-[60rem] leading-relaxed text-navy-900/90">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 max-w-[62rem] space-y-5 leading-[1.7] text-navy-900 md:text-[1.05rem]">
        {x.outro.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <CTA to={R.training}>{x.cta1}</CTA>
        <CTA to={R.contact} variant="goldOutline" icon={false}>{x.cta2}</CTA>
      </div>
    </>
  );
}

function LanguagePanel() {
  const { t } = useLang();
  const x = t.about.extra!.language;
  const card = (c: { title: string; paragraphs: string[] }) => (
    <article key={c.title} className="gold-frame flex flex-col rounded-[1.6rem] bg-navy-900 p-7 md:p-8">
      <h3 className="font-display text-lg font-bold uppercase text-white">{c.title}</h3>
      <div className="mt-3 space-y-5 text-[0.98rem] leading-relaxed text-gold-300">
        {c.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
    </article>
  );
  return (
    <>
      <Heading a={x.titleA} hi={x.titleRed} className="md:text-[2.5rem]" />
      <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
      <h3 className="mt-8 text-2xl font-medium text-navy-900 md:text-[1.9rem]">{x.subtitle}</h3>
      <div className="mt-4 max-w-[62rem] space-y-5 leading-[1.7] text-navy-900 md:text-[1.05rem]">
        {x.intro.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
        {card(x.english)}
        {card(x.german)}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <CTA to={R.contact}>{x.cta1}</CTA>
        <CTA to={R.english} variant="goldOutline" icon={false}>{x.cta2}</CTA>
      </div>
    </>
  );
}

/** English frame: full-width photograph of the two students with the Qatar-flag shape, title over a navy fade, white curve below. */
function HeroPhoto() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="relative isolate overflow-hidden rounded-b-[50%_clamp(2.5rem,7vw,6rem)] bg-navy-950 text-white">
      <img
        src={img.aboutStudents}
        {...wh(img.aboutStudents)}
        sizes="100vw"
        alt=""
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,18,47,.05)_0%,rgba(0,18,47,.1)_28%,rgba(0,27,74,.82)_66%,#001b4a_100%)]" />
      <div className="container-cme flex min-h-[34rem] flex-col justify-end pb-24 pt-52 text-center md:min-h-[min(58vw,52rem)] md:pb-28">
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
                  <CTA to={STUDY_DESTINATIONS}>{a.consult.cta1}</CTA>
                  <CTA to={R.contact} variant="goldOutline" icon={false}>{a.consult.cta2}</CTA>
                </div>
              </>
            ) : a.extra && tab.key === "training" ? (
              <TrainingPanel />
            ) : a.extra && tab.key === "language" ? (
              <LanguagePanel />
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
