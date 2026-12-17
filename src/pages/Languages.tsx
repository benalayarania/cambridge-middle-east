import { BookOpen, Check, Headphones, MessageCircle, SignalHigh } from "lucide-react";
import { CheckItem, ConsultCard, CTA, PageHero, Section, Wave } from "../components/ui";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { img, lang, wh } from "../lib/images";
import { R } from "../lib/routes";

export function LanguagesHub() {
  const { t } = useLang();
  const l = t.languages;
  usePageTitle(l.heroTitle);
  const cards = [
    { to: R.english, title: l.english.title, text: l.english.text, image: img.portrait },
    { to: R.german, title: l.german.title, text: l.german.text, image: img.berlin },
  ];
  return (
    <>
      <PageHero title={l.heroTitle} subtitle={l.intro} />
      <Section className="!pt-4">
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <article key={c.to} className="gold-frame flex flex-col overflow-hidden rounded-3xl bg-white">
              <img src={c.image} {...wh(c.image)} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col items-start p-6">
                <h2 className="text-xl font-extrabold text-navy-900">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm text-navy-900/75">{c.text}</p>
                <CTA to={c.to} className="mt-5">{t.buttons.viewDetails}</CTA>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900">{l.benefitsTitle}</h2>
            <ul className="mt-4 space-y-3">
              {l.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-navy-900/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-red text-brand-red"><Check className="h-3.5 w-3.5" aria-hidden /></span>{b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900">{l.audienceTitle}</h2>
            <ul className="mt-4 space-y-3">{l.audience.map((a) => <CheckItem key={a}>{a}</CheckItem>)}</ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="gold-frame rounded-3xl bg-white p-8">
          <h2 className="text-2xl font-extrabold text-navy-900">{l.infoTitle}</h2>
          <p className="mt-3 max-w-3xl text-navy-900/80">{l.infoText}</p>
        </div>
      </Section>
      <Section className="!pt-0"><ConsultCard title={l.ctaTitle} text={l.ctaText} /></Section>
    </>
  );
}

/** Renders **bold** segments of a content string. */
function Rich({ text }: { text: string }) {
  return <>{text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-navy-900">{part}</strong> : part))}</>;
}

function RichLight({ text }: { text: string }) {
  return <>{text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold">{part}</strong> : part))}</>;
}

const heroIcons = [MessageCircle, BookOpen, Headphones, SignalHigh];

function SectionTitle({ a, red, gold, white, light = false }: { a?: string; red?: string; gold?: string; white?: string; light?: boolean }) {
  return (
    <>
      <h2 className={`font-display text-2xl font-extrabold uppercase leading-tight md:text-[2rem] ${light ? "text-white" : "text-navy-900"}`}>
        {a}{a && (red || gold) ? " " : ""}
        {red && <span className="text-brand-red">{red}</span>}
        {gold && <span className="text-gold-400">{gold}</span>}
        {white}
      </h2>
      <span className="mt-2 block h-px w-40 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
    </>
  );
}

export function LanguagePage({ which }: { which: "english" | "german" }) {
  const { t } = useLang();
  const l = t.languages;
  const pg = l.page;
  const isEn = which === "english";
  usePageTitle(`${pg.titleA} ${pg.titleRed}`);
  return (
    <>
      {/* hero strip: the Figma photo banner is not among the 105 exported assets, so this is a navy band with the four icons */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="pattern-bg container-cme flex flex-col items-center justify-between gap-6 py-7 md:flex-row md:py-9">
          <ul className="flex gap-5 md:ms-auto md:gap-8">
            {pg.icons.map((label, i) => {
              const Icon = heroIcons[i];
              return (
                <li key={label} className="flex w-20 flex-col items-center gap-2 text-center text-[0.7rem] font-semibold leading-tight md:w-24 md:text-xs">
                  <Icon className="h-7 w-7 text-gold-300 md:h-9 md:w-9" strokeWidth={1.5} aria-hidden />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Section className="pattern-soft !pb-8 !pt-8 md:!pt-12">
        <h1 className="font-display text-[1.7rem] font-extrabold uppercase leading-tight text-navy-900 sm:text-4xl md:text-[2.6rem]">
          {pg.titleA} <span className="text-brand-red">{pg.titleRed}</span>
        </h1>
        <p data-seo-description className="mt-4 max-w-4xl text-navy-900/90 md:text-lg">{pg.intro}</p>
        <nav className="mt-6 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2" aria-label={`${pg.titleA} ${pg.titleRed}`}>
          <CTA to={R.english} variant={isEn ? "red" : "goldOutline"} icon={false} className="w-full !font-medium">{pg.tabEnglish}</CTA>
          <CTA to={R.german} variant={isEn ? "goldOutline" : "red"} icon={false} className="w-full !font-medium">{pg.tabGerman}</CTA>
        </nav>
        <div className="mt-7 max-w-5xl space-y-5 text-pretty leading-relaxed text-navy-900/90 md:text-justify md:text-[0.95rem]">
          {(isEn ? l.englishPage : l.germanPage).paragraphs.map((x) => <p key={x}><Rich text={x} /></p>)}
        </div>
      </Section>

      {isEn ? <EnglishBody /> : <GermanBody />}

      <Section className="!pt-0"><ConsultCard title={l.ctaTitle} text={l.ctaText} /></Section>
    </>
  );
}

function EnglishBody() {
  const { t } = useLang();
  const e = t.languages.englishPage;
  const photo: Record<string, string> = { conversational: lang.conversational, ieltsAcademic: lang.ieltsAcademic, celta: lang.celta };
  return (
    <>
      <section className="bg-navy-900 pb-2 text-white">
        <div className="pattern-bg container-cme py-10 md:py-14">
          <SectionTitle a={e.programmesTitleA} gold={e.programmesTitleGold} light />
          <p className="mt-5 max-w-4xl text-white/90">{e.programmesIntro}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {e.programmes.map((x) => (
              <li key={x.key} className="gold-frame flex flex-col overflow-hidden rounded-[1.25rem] bg-navy-900">
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                  <img src={photo[x.key]} {...wh(photo[x.key])} sizes="(min-width:768px) 380px, 90vw" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-4 text-center">
                  <h3 className="font-display text-base font-bold uppercase text-white">{x.title}</h3>
                  <p className="mt-2 text-sm text-gold-300/95">{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Wave flip className="-mb-px" />
      </section>

      <Section className="!pb-6">
        <SectionTitle a={e.instructorsTitleA} red={e.instructorsTitleRed} />
        <p className="mt-5 max-w-5xl text-pretty leading-relaxed text-navy-900/90 md:text-justify md:text-[0.95rem]">{e.instructorsText}</p>
      </Section>

      <Section className="!pt-6">
        <SectionTitle a={e.testsTitleA} red={e.testsTitleRed} />
        <p className="mt-5 max-w-5xl text-pretty text-navy-900/90 md:text-[0.95rem]">{e.testsText}</p>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {e.tests.map((x) => (
            <article key={x.key} className="flex flex-col items-start gap-4">
              <div className="flex h-24 items-center">
                <img src={x.key === "ielts" ? lang.logoIelts : lang.logoDuolingo} alt={x.lead} loading="lazy" className="max-h-24 w-auto max-w-[16rem] object-contain" />
              </div>
              <p className="text-pretty text-sm leading-relaxed text-navy-900/90 md:text-justify md:text-[0.9rem]"><strong className="font-bold text-navy-900">{x.lead}</strong> – {x.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-5xl text-sm font-medium text-brand-red">{e.testsNote}</p>
      </Section>
    </>
  );
}

function GermanBody() {
  const { t } = useLang();
  const g = t.languages.germanPage;
  return (
    <section className="mt-2 bg-navy-900 pb-2 text-white">
      <div className="pattern-bg container-cme pt-10 md:pt-14">
        <h2 className="font-display text-2xl font-extrabold uppercase leading-tight md:text-[2rem]"><span className="text-gold-400">{g.instructorsTitleGold}</span> {g.instructorsTitleWhite}</h2>
        <span className="mt-2 block h-px w-40 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
        <p className="mt-5 max-w-5xl text-pretty leading-relaxed text-white/95 md:text-justify md:text-[0.95rem]"><RichLight text={g.instructorsText} /></p>
      </div>
      <Wave flip className="mt-8 -mb-px" />
    </section>
  );
}
