import { ArrowLeft, ChevronDown, Check, GraduationCap } from "lucide-react";
import { Navigate, useParams } from "react-router-dom";
import { GoldWave } from "../components/GoldWave";
import { StudyAbroadTop } from "../components/StudyAbroadTop";
import { CTA, Heading, PageHero, Section } from "../components/ui";
import { areaImage, areaKey, areasFor, findArea, mbaImages, mbaPrograms, pgPsychology, ugPsychology, type ProgrammeArea, type ProgrammeItem } from "../data/programmes";
import { programmeName } from "../data/programmeNamesAr";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { programmePath, R, type Level } from "../lib/routes";

const Rule = () => <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />;

/** Card from the Figma programme catalogue: navy, photo, white uppercase title, red button (a gold block only if a photo is missing). */
function ProgrammeCard({ title, image, to, cta, pos }: { title: string; image?: string; to: string; cta: string; pos?: string }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-[1.6rem] border-2 border-gold-400 bg-navy-900 text-white shadow-[0_8px_22px_rgba(0,18,47,.25)]">
      {image ? (
        <div className="relative aspect-[16/9] shrink-0 overflow-hidden">
          <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={pos ? { objectPosition: pos } : undefined} />
        </div>
      ) : (
        <div className="aspect-[16/9] shrink-0 bg-[#d6bb7e]" aria-hidden />
      )}
      <div className="flex flex-1 flex-col items-center gap-4 p-4 text-center">
        <h3 className="flex min-h-[2.75rem] flex-1 items-center font-display text-base font-bold uppercase leading-snug text-white md:text-lg">{title}</h3>
        <CTA to={to} className="w-full max-w-[14rem]">{cta}</CTA>
      </div>
    </li>
  );
}

function LevelCards({ level }: { level: Level }) {
  const { t } = useLang();
  const p = t.programmes;
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {areasFor(level).map((a) => (
        <ProgrammeCard
          key={a.slug}
          title={p.areas[areaKey(a.level, a.slug)].title}
          image={areaImage(a.level, a.slug)}
          pos={a.slug === "health-education-social-sciences" ? "50% 88%" : undefined}
          to={programmePath(a.level, a.slug)}
          cta={p.page.explore}
        />
      ))}
      {level === "undergraduate" && <ProgrammeCard title={p.psychology} image={ugPsychology} to={R.contact} cta={t.buttons.enquire} />}
      {level === "postgraduate" && <ProgrammeCard title={p.psychology} image={pgPsychology} to={R.contact} cta={t.buttons.enquire} />}
    </ul>
  );
}

/** /study-abroad/programmes – Figma 03.02 "Study Abroad Consultancy – Programs" */
export function ProgrammesHub() {
  const { t } = useLang();
  const p = t.programmes;
  const g = p.page;
  usePageTitle(p.heroTitle);
  return (
    <>
      <StudyAbroadTop active="programmes">
        <div className="mt-14 md:mt-16">
          <Heading a={g.titleA} hi={g.titleRed} b={g.titleB} className="md:text-[2.5rem]" />
          <Rule />
          <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{g.intro}</p>
        </div>

        <div className="mt-14 md:mt-16">
          <Heading a={g.pathTitleA} hi={g.pathTitleRed} className="md:text-[2.5rem]" />
          <Rule />
          <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{g.pathIntro}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {g.pathways.map((x) => (
              <li key={x.title} className="relative mt-9 flex">
                <span className="icon-orb absolute -top-9 start-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 text-white shadow-lg rtl:translate-x-1/2">
                  <GraduationCap className="h-8 w-8" aria-hidden />
                </span>
                <div className="gold-frame relative flex w-full flex-col overflow-hidden rounded-[1.6rem] bg-white px-6 pt-14 text-center">
                  <h3 className="font-display text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.45rem]">{x.title}</h3>
                  <p className="mt-3 flex-1 pb-6 text-[0.95rem] leading-relaxed text-navy-900/85">{x.text}</p>
                  <GoldWave className="-mx-6 mt-auto block h-12 w-[calc(100%+3rem)]" />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 md:mt-16">
          <Heading a={g.degreesTitleA} hi={g.degreesTitleRed} className="md:text-[2.5rem]" />
          <Rule />
          <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{g.degreesText}</p>
        </div>

        <div className="mt-14 md:mt-16">
          <h2 className="text-balance text-xl font-extrabold uppercase leading-tight text-navy-900 md:text-3xl">{p.levels.undergraduate.title}</h2>
          <Rule />
          <LevelCards level="undergraduate" />
        </div>

        <div className="mt-14 md:mt-16">
          <h2 className="text-balance text-xl font-extrabold uppercase leading-tight text-navy-900 md:text-3xl">{p.levels.postgraduate.title}</h2>
          <Rule />
          <LevelCards level="postgraduate" />
        </div>
      </StudyAbroadTop>

      <Section tone="navy">
        <h2 className="text-balance text-center text-2xl font-extrabold uppercase text-gold-300 md:text-4xl">{g.mbaTitle}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mbaPrograms.map((m, i) => (
            <ProgrammeCard key={m} title={programmeName(m, t.lang)} image={mbaImages[i]} to={R.contact} cta={t.buttons.enquire} />
          ))}
        </ul>
      </Section>

      <Section className="pattern-soft">
        <Heading a="" hi={g.foundationTitleRed} b={g.foundationTitleB} className="md:text-[2.5rem]" />
        <Rule />
        <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{g.foundationText}</p>

        <div className="mt-14 md:mt-16">
          <Heading a="" hi={g.guaranteeTitleRed} b={g.guaranteeTitleB} className="md:text-[2.5rem]" />
          <Rule />
          <div className="mt-6 max-w-[62rem] space-y-4 text-sm leading-relaxed text-navy-900 md:text-base">
            {g.guarantee.map((x) => <p key={x}>{x}</p>)}
          </div>
        </div>
      </Section>
    </>
  );
}

/** /study-abroad/programmes/undergraduate | postgraduate – the level's card grid */
export function ProgrammeLevel({ level }: { level: Level }) {
  const { t } = useLang();
  const p = t.programmes;
  usePageTitle(p.levels[level].title);
  return (
    <>
      <PageHero title={p.levels[level].title} />
      <Section className="!pt-4">
        <LevelCards level={level} />
        <div className="mt-8"><CTA to={R.programmes} variant="outline" icon={false}>{t.buttons.back}</CTA></div>
      </Section>
    </>
  );
}

function SubjectCard({ item, label }: { item: ProgrammeItem; label: string }) {
  const { t } = useLang();
  const name = programmeName(item.label, t.lang);
  const head = (
    <>
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-red text-brand-red">
        <Check className="h-3.5 w-3.5" aria-hidden />
      </span>
      <span className="flex-1 text-sm font-bold leading-snug text-navy-900">{name}</span>
    </>
  );
  const frame = "rounded-xl border border-gold-500/70 bg-white shadow-[0_2px_6px_rgba(168,134,63,.25)]";
  if (!item.sub) return <li className={`${frame} flex items-center gap-3 px-4 py-3`}>{head}</li>;
  return (
    <li className={`${frame} group`}>
      <details open className="group/d">
        <summary aria-label={`${name} – ${label}`} className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
          {head}
          <ChevronDown className="h-4 w-4 shrink-0 text-gold-600 transition-transform group-open/d:rotate-180" aria-hidden />
        </summary>
        <ul className="list-disc space-y-1 pb-3 ps-14 pe-4 text-sm text-navy-900/90 marker:text-navy-900">
          {item.sub.map((x) => <li key={x}>{programmeName(x, t.lang)}</li>)}
        </ul>
      </details>
    </li>
  );
}

/** Subject-area detail page (Figma 03.02.01.xx / 03.02.02.xx): hero band with the title, two columns of subject cards, Back. */
export function ProgrammeDetail({ level }: { level: Level }) {
  const { slug = "" } = useParams();
  const { t } = useLang();
  const p = t.programmes;
  const area: ProgrammeArea | undefined = findArea(level, slug);
  const title = area ? p.areas[areaKey(level, slug)]?.title : undefined;
  usePageTitle(title && `${title} – ${p.levels[level].short}`); // the same subject exists at both levels
  if (!area || !title) return <Navigate to={`${t.lang === "ar" ? "/ar" : ""}/404`} replace />;

  const heroImage = areaImage(level, slug);
  const half = Math.ceil(area.items.length / 2);
  const cols = [area.items.slice(0, half), area.items.slice(half)];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-center">
        {heroImage ? (
          <>
            <img src={heroImage} alt="" loading="eager" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,18,47,.15),rgba(0,18,47,.35)_45%,rgba(0,27,74,.96)_85%)]" />
          </>
        ) : (
          <div className="pattern-bg absolute inset-0 -z-10" />
        )}
        <div className={`container-cme flex items-end justify-center ${heroImage ? "min-h-[17rem] pb-16 pt-28 md:min-h-[24rem] md:pb-24" : "pb-16 pt-14 md:pb-24 md:pt-20"}`}>
          <h1 className="max-w-4xl text-balance font-display text-2xl font-bold uppercase leading-tight text-gold-300 sm:text-3xl md:text-4xl">{title}</h1>
        </div>
        <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full md:h-20">
          <path d="M0,120 L0,22 Q720,132 1440,22 L1440,120 Z" fill="#ffffff" />
        </svg>
      </section>

      <Section className="pattern-soft !pt-6 md:!pt-10">
        <div className="grid items-start gap-3 md:grid-cols-2 md:gap-x-6">
          {cols.map((col, i) => (
            <ul key={i} className="space-y-3">
              {col.map((it) => <SubjectCard key={it.label} item={it} label={p.common.expand} />)}
            </ul>
          ))}
        </div>
        <div className="mt-8">
          <CTA to={R.programmes} icon={false} className="!px-4 !py-2 text-xs"><span className="inline-flex items-center gap-2"><ArrowLeft className="rtl-flip h-4 w-4" aria-hidden />{t.buttons.back}</span></CTA>
        </div>
      </Section>
    </>
  );
}
