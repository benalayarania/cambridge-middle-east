import { StudyAbroadTop } from "../components/StudyAbroadTop";
import { CityCard, ConsultCard, Heading, LLink, PhotoCredits, Section } from "../components/ui";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { siteConfig } from "../lib/siteConfig";
import { R } from "../lib/routes";

export default function StudyAbroad() {
  const { t } = useLang();
  const s = t.studyAbroad;
  usePageTitle(s.heroTitle);
  return (
    <>
      <StudyAbroadTop active="destinations">
        <div className="mt-14 md:mt-16">
          <Heading a={s.destTitleA} hi={s.destTitleRed} b={s.destTitleB} className="md:text-[2.5rem]" />
          <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
          <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{s.destIntro}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-5">
            {t.cities.map((c) => <CityCard key={c.key} cityKey={c.key} name={c.name} text={c.text} />)}
          </ul>
          <div className="mt-6 text-center"><LLink to={R.destinations} className="font-bold text-brand-red hover:underline">{t.buttons.viewAll}</LLink></div>
          {siteConfig.showDraftNotices && <p className="mt-2 text-center text-xs text-navy-900/70">{t.draftNotice}</p>}
          <PhotoCredits />
        </div>

        <div className="mt-14 md:mt-16">
          <Heading a={s.chooseTitleA} hi={s.chooseTitleRed} className="md:text-[2.5rem]" />
          <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
          <p className="mt-6 max-w-[62rem] text-sm leading-relaxed text-navy-900 md:text-base">{s.chooseText}</p>
        </div>
      </StudyAbroadTop>

      <Section tone="cream">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900">{s.applicationTitle}</h2>
            <p className="mt-4 text-navy-900/80">{s.applicationText}</p>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-navy-900 md:text-3xl">{s.programmesTitle}</h2>
            <p className="mt-2 text-navy-900/75">{s.programmesIntro}</p>
            <div className="mt-5 grid gap-4">
              {(["undergraduate", "postgraduate"] as const).map((lvl) => (
                <LLink key={lvl} to={R[lvl]} className="gold-frame group flex items-center justify-between gap-4 rounded-2xl bg-white p-5 hover:bg-navy-900 hover:text-white">
                  <span>
                    <span className="block text-lg font-extrabold">{t.programmes.levels[lvl].title}</span>
                    <span className="mt-1 block text-sm opacity-75">{t.programmes.levels[lvl].short}</span>
                  </span>
                  <span className="font-bold text-brand-red group-hover:text-gold-400">{t.buttons.viewSubjects}</span>
                </LLink>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section><ConsultCard title={t.about.ctaTitle} text={t.about.ctaText} /></Section>
    </>
  );
}
