import { useRef, type CSSProperties } from "react";
import { Briefcase, GraduationCap, Languages, ShieldCheck, UserRound, Globe2, MapPin, type LucideIcon } from "lucide-react";
import { CTA, Heading, LLink, Section, Wave } from "../components/ui";
import { FrameWord, SplitWords, TiltCard } from "../components/motion";
import { GoldWave } from "../components/GoldWave";
import { FlyingPlane } from "../components/FlyingPlane";
import { DestinationCarousel } from "../components/DestinationCarousel";
import { useLang } from "../lib/i18n";
import { useParallax } from "../lib/hooks";
import { usePageTitle } from "../lib/usePageTitle";
import { img, serviceImage, wh } from "../lib/images";
import { R, STUDY_DESTINATIONS } from "../lib/routes";

const cardIcons: Record<string, LucideIcon> = { studyAbroad: GraduationCap, training: Briefcase, languages: Languages };
const cardLinks: Record<string, string> = { studyAbroad: R.studyAbroad, training: R.training, languages: R.languages };
const whyIcons = [UserRound, ShieldCheck, Globe2, MapPin];
const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export default function Home() {
  const { t } = useLang();
  const h = t.home;
  const dest = t.destinations;
  const sa = t.studyAbroad;
  usePageTitle(undefined, { full: h.seoTitle, description: h.seoDescription });
  const bg = useRef<HTMLDivElement>(null);
  const person = useRef<HTMLDivElement>(null);
  useParallax(bg, 0.22);
  useParallax(person, 0.08);

  // headline words appear one after another; the gold word comes last-but-one
  const wordsA = h.titleA.replace("|", " ").split(" ").length;
  const goldDelay = 350 + wordsA * 90;

  return (
    <>
      <section className="hero relative isolate overflow-hidden bg-navy-950 text-white" data-no-reveal>
        {/* layer 1: Doha skyline, soft and slowly parallaxing */}
        <div ref={bg} className="parallax absolute -inset-x-6 -bottom-16 -top-10 -z-40">
          <img src={img.skyline} {...wh(img.skyline)} sizes="100vw" alt="" fetchPriority="high" className="h-full w-full scale-110 object-cover opacity-45 blur-[3px]" />
        </div>
        {/* layer 2: the graduate, blended into the scene (no frame, no cut-out edge) */}
        <div className="absolute inset-x-0 top-0 -z-30 h-[88vw] max-h-[620px] md:inset-y-0 md:start-auto md:end-0 md:h-auto md:max-h-none md:w-[68%]">
          <div ref={person} className="parallax h-full w-full">
            <img src={img.heroGraduate} {...wh(img.heroGraduate)} sizes="(max-width: 768px) 100vw, 68vw" alt="" fetchPriority="high" className="hero-person-img h-full w-full object-cover object-[52%_22%] md:object-[56%_30%]" />
          </div>
        </div>
        <div className="hero-tint absolute inset-0 -z-20" aria-hidden />
        {/* Doha skyline (original Figma photo) on the text side, as in the design */}
        <div className="hero-skyline pointer-events-none absolute bottom-0 start-0 -z-[5] h-[62%] w-full md:h-[72%] md:w-[46%]" aria-hidden>
          <img src={img.skyline} {...wh(img.skyline)} sizes="46vw" alt="" loading="eager" className="h-full w-full object-cover object-left-bottom" />
        </div>
        <div className="hero-glow absolute end-[8%] top-[6%] -z-20 hidden h-[75%] w-[42%] md:block" aria-hidden />
        <div className="hero-sweep absolute inset-0 -z-20" aria-hidden />
        <div className="hero-vignette absolute inset-0 -z-10" aria-hidden />
        <div className="hero-dust pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <i style={{ insetInlineStart: "46%", top: "62%", animationDelay: "0s" }} />
          <i style={{ insetInlineStart: "58%", top: "74%", animationDelay: "3s", width: 4, height: 4 }} />
          <i style={{ insetInlineStart: "70%", top: "58%", animationDelay: "5.5s" }} />
          <i style={{ insetInlineStart: "36%", top: "80%", animationDelay: "7s", width: 4, height: 4 }} />
        </div>

        <div className="container-cme relative pb-24 pt-[min(70vw,400px)] md:flex md:min-h-[min(88svh,780px)] md:items-center md:pb-40 md:pt-24">
          <div className="max-w-2xl md:max-w-[34rem] lg:max-w-[43rem]">
            <p className="in-up mb-4 text-xl font-normal text-gold-400 md:text-2xl" style={d(150)}>{h.kicker}</p>
            <h1 className="text-3xl font-bold uppercase leading-[1.22] drop-shadow-[0_4px_24px_rgba(0,18,47,.6)] sm:text-4xl lg:text-[2.85rem]">
              {h.titleA.split("|").map((line: string, i: number) => (
                <span key={i}>{i > 0 && <><br className="hidden md:block" />{" "}</>}<SplitWords text={line} delay={350 + i * 300} />{" "}</span>
              ))}
              <span className="word text-gold-400" style={d(goldDelay)}><FrameWord>{h.titleGold}</FrameWord></span>{" "}
              {h.titleB && <><br className="hidden md:block" /><SplitWords text={h.titleB} delay={goldDelay + 120} /></>}
            </h1>
            <span className="in-up mt-5 block h-0.5 w-full max-w-[24rem] bg-gradient-to-r from-gold-300 via-gold-400 to-transparent rtl:bg-gradient-to-l" style={d(goldDelay + 700)} aria-hidden />
            <p data-seo-description className="in-up mt-5 max-w-[42rem] text-pretty text-base leading-relaxed text-white/90" style={d(goldDelay + 850)}>{h.text}</p>
            <div className="in-up mt-7 flex flex-wrap gap-3" style={d(goldDelay + 1100)}>
              <CTA to={R.services}>{t.buttons.explore}</CTA>
              <CTA to={R.contact} variant="outlineLight" icon={false}>{h.contactCta ?? t.buttons.contact}</CTA>
            </div>
          </div>
        </div>
        <Wave fill="#ffffff" className="absolute inset-x-0 bottom-0 -mb-px" />
      </section>

      <section className="relative z-10 mt-0 pt-6 pb-12 md:-mt-28 md:pt-0" data-no-reveal>
        <div className="container-cme grid gap-x-6 gap-y-14 md:grid-cols-3 md:gap-y-6">
          {h.cards.map((c, i) => {
            const Icon = cardIcons[c.key];
            return (
              <div key={c.key} className="in-up" style={d(900 + i * 140)}>
                <TiltCard to={cardLinks[c.key]} className="group relative flex h-full flex-col overflow-visible rounded-[1.6rem] bg-white text-center">
                  <span className="icon-orb float-y absolute -top-9 start-1/2 z-10 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 text-white shadow-lg rtl:translate-x-1/2"><Icon className="h-8 w-8" aria-hidden /></span>
                  <div className="flex flex-1 flex-col items-center px-7 pb-24 pt-14">
                    <h2 className="text-xl font-bold uppercase leading-tight text-navy-900 md:text-[1.45rem]">{c.title}</h2>
                    <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-navy-900/85">{c.text}</p>
                  </div>
                  <GoldWave className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full overflow-hidden rounded-b-[1.6rem]" />
                  <span className="shine" aria-hidden />
                </TiltCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preview of the study destinations: three cards; every city is on the Study Abroad Consultancy page */}
      <Section className="overflow-hidden">
        <div className="relative">
          <div className="relative z-10 md:max-w-[66%]">
            <Heading a={h.destKickerA} hi={h.destKickerGold} b={h.destKickerB} className="md:whitespace-nowrap md:text-[2.5rem]" />
            <span className="mt-3 block h-0.5 w-full max-w-[22rem] bg-gradient-to-r from-gold-500 via-gold-300 to-transparent rtl:bg-gradient-to-l" aria-hidden />
            <p className="mt-4 text-2xl font-light text-navy-900 md:whitespace-nowrap md:text-[1.75rem]">{dest.subtitle}</p>
            <p className="mt-3 max-w-xl text-navy-900/85">{dest.text}</p>
          </div>
          <div className="pointer-events-none mt-5 max-md:pe-6 md:absolute md:-top-10 md:end-0 md:mt-0 md:w-[46%]" aria-hidden data-no-reveal>
            <FlyingPlane />
          </div>
        </div>
        <div className="mt-4 md:mt-2" data-no-reveal>
          <DestinationCarousel
            variant="home"
            items={dest.cards.map((c) => {
              const f = dest.featured.find((x) => x.key === c.key);
              return { ...c, intro: f?.text, ask: { label: "", message: sa.cityMessage.replace("{city}", f?.title ?? c.label) } };
            })}
            title={`${h.destKickerA} ${h.destKickerGold} ${h.destKickerB}`.trim()}
          />
          <div className="mt-6 text-center"><CTA to={STUDY_DESTINATIONS} variant="goldOutline" icon={false}>{t.buttons.viewAll}</CTA></div>
          <div className="mt-3 text-center">
            <LLink to={R.contact} className="inline-flex min-h-11 items-center font-bold text-brand-red underline-offset-4 hover:underline">{dest.beginCta}</LLink>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-navy-900 md:text-4xl">{h.whyTitle}</h2>
          <p className="mt-2 text-navy-900/75">{h.whySubtitle}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.map((w, i) => {
            const Icon = whyIcons[i];
            return (
              <div key={w.title} className="gold-frame group rounded-2xl bg-white p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 font-extrabold text-navy-900">{w.title}</h3>
                <p className="mt-2 text-sm text-navy-900/75">{w.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <h2 className="mb-8 text-center text-2xl font-extrabold text-navy-900 md:text-4xl">{h.featuresTitle}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {h.features.map((f) => (
            <article key={f.key} className="gold-frame overflow-hidden rounded-3xl bg-white sm:flex">
              <div className="h-48 overflow-hidden sm:h-auto sm:w-2/5">
                <img src={serviceImage[f.key]} {...wh(serviceImage[f.key])} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col items-start p-6">
                <h3 className="text-xl font-extrabold text-navy-900">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm text-navy-900/75">{f.text}</p>
                <CTA to={f.key === "languages" ? R.languages : R.training} className="mt-4">{f.cta}</CTA>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-navy-900 md:text-3xl">{h.partnersTitle}</h2>
          <p className="mt-3 text-navy-900/75">{h.partnersText}</p>
          <div className="mt-6"><CTA to={R.partners}>{h.partnersCta}</CTA></div>
        </div>
      </Section>
    </>
  );
}
