import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BannerHero, CTA, Heading, Section } from "./ui";
import { useLang } from "../lib/i18n";
import { R, STUDY_DESTINATIONS } from "../lib/routes";

/** Banner + "STUDY ABROAD" intro + the two tab buttons shared by Study Abroad (destinations tab) and Study Programs (programs tab). */
export function StudyAbroadTop({ active, children }: { active: "destinations" | "programmes"; children?: ReactNode }) {
  const { t } = useLang();
  const s = t.studyAbroad;
  return (
    <>
      <BannerHero titleA={s.heroTitleA} gold={s.heroGold} subtitle={s.heroText} linkText={s.heroLink} linkHref="#stages" />

      <Section className="pattern-soft !pt-10 md:!pt-14">
        <div id="stages" className="scroll-mt-28">
          <Heading a={s.titleA} hi={s.titleRed} className="md:text-[2.5rem]" />
          <span className="mt-3 block h-0.5 w-44 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
          {/* paragraphs are separated by a blank line; the bold line follows the last one */}
          <div className="mt-6 max-w-[62rem] space-y-4 text-base leading-relaxed text-navy-900 md:text-lg">
            {s.intro.split("\n\n").map((p, i, all) => (
              <p key={i}>{p}{i === all.length - 1 && <> <strong>{s.introBold}</strong></>}</p>
            ))}
          </div>
          <ul className="mt-6 space-y-5 md:space-y-6">
            {s.stages.map((x, i) => (
              <li key={x} className="flex items-start gap-4">
                <CircleCheck className="mt-0.5 h-7 w-7 shrink-0 text-brand-red md:h-8 md:w-8" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="font-display text-lg font-bold uppercase leading-tight text-navy-900 md:text-[1.75rem]">{x}</h3>
                  {s.stageText?.[i] && <p className="mt-2 max-w-[60rem] text-sm leading-relaxed text-navy-900/85 md:text-base">{s.stageText[i]}</p>}
                </div>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-4xl text-center text-[0.7rem] font-bold uppercase tracking-wide text-brand-red underline underline-offset-4 md:text-xs">{s.notice}</p>
          <div className="mx-auto mt-6 grid max-w-[62rem] gap-3 sm:grid-cols-2">
            <CTA to={STUDY_DESTINATIONS} variant={active === "destinations" ? "red" : "goldOutline"} icon={active === "destinations"} className="w-full" aria-current={active === "destinations" ? "page" : undefined}>{s.destinationsCta}</CTA>
            <CTA to={R.programmes} variant={active === "programmes" ? "red" : "goldOutline"} icon={active === "programmes"} className="w-full" aria-current={active === "programmes" ? "page" : undefined}>{s.programmesCta}</CTA>
          </div>
        </div>

        {children}
      </Section>
    </>
  );
}
