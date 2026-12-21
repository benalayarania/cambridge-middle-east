import { Navigate, useParams } from "react-router-dom";
import { ChevronDown, ChevronLeft, CircleCheck } from "lucide-react";
import { ConsultCard, CTA, DraftBadge, Section } from "../components/ui";
import { DestinationCarousel } from "../components/DestinationCarousel";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { trainingCards, trainingHub, wh } from "../lib/images";
import { trainingSlugs } from "../data/programmes";
import { R, trainingPath } from "../lib/routes";
import { siteConfig } from "../lib/siteConfig";

/** **bold** segments inside a content string. */
function Rich({ text }: { text: string }) {
  return <>{text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-navy-900">{part}</strong> : part))}</>;
}

function Title({ a, red, b, as: Tag = "h1" }: { a?: string; red?: string; b?: string; as?: "h1" | "h2" }) {
  return (
    <>
      <Tag className="font-display text-[1.7rem] font-extrabold uppercase leading-tight text-navy-900 sm:text-4xl md:text-[2.6rem]">
        {a && <>{a} </>}<span className="text-brand-red">{red}</span>{b && <> {b}</>}
      </Tag>
      <span className="mt-3 block h-px w-48 bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
    </>
  );
}

// carousel order: Business sits in the centre first, with Office on its left and HR on its right, as in the Figma frame
const hubOrder = [
  "business-workplace-skills",
  "hr-business-operations",
  "leadership-management",
  "project-management-career-development",
  "office-administration-digital-skills",
];

export function TrainingHub() {
  const { t } = useLang();
  const tr = t.training;
  usePageTitle(tr.heroTitle);
  const items = hubOrder.map((slug) => ({ key: slug, label: tr.items[slug].title, text: "" }));
  return (
    <>
      <Section className="pattern-soft !pb-4 !pt-8 md:!pt-12">
        <Title a={tr.heroA} red={tr.heroRed} />
        <div className="mt-6 max-w-5xl space-y-5 text-pretty leading-relaxed text-navy-900/90 md:text-justify md:text-[0.95rem]">
          {tr.paragraphs.map((x) => <p key={x} data-seo-description={x === tr.paragraphs[0] ? "" : undefined}><Rich text={x} /></p>)}
        </div>
        <div className="mt-8">
          <DestinationCarousel
            variant="training"
            items={items}
            title={tr.heroTitle}
            imageOf={(k) => trainingHub[k]}
            hrefOf={(k) => trainingPath(k)}
            ctaLabel={tr.explore}
          />
        </div>
      </Section>

      <Section className="!pt-6">
        <Title a={tr.deliveryTitleA} red={tr.deliveryTitleRed} as="h2" />
        <p className="mt-5 max-w-5xl text-pretty text-navy-900/90 md:text-justify md:text-[0.95rem]">{tr.deliveryText}</p>
        <p className="mt-5 text-sm font-bold text-navy-900">{tr.requestLabel}</p>
        <ul className="mt-3 max-w-4xl divide-y divide-gold-400/30">
          {tr.delivery.map((d) => (
            <li key={d.title}>
              <details open className="group py-4">
                <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
                  <CircleCheck className="h-6 w-6 shrink-0 text-brand-red" strokeWidth={1.6} aria-hidden />
                  <span className="flex-1 font-display text-lg font-bold uppercase text-navy-900 md:text-2xl">{d.title}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-gold-500 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-1 ps-10 text-sm text-navy-900/85 md:text-[0.95rem]">{d.text}</p>
              </details>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-4xl text-sm font-semibold text-navy-900 md:text-[0.95rem]">{tr.deliveryOutro}</p>
      </Section>
      <Section className="!pt-0"><ConsultCard title={tr.common.ctaTitle} text={tr.common.ctaText} /></Section>
    </>
  );
}

export function TrainingDetail() {
  const { slug = "" } = useParams();
  const { t } = useLang();
  const tr = t.training;
  const idx = trainingSlugs.indexOf(slug as (typeof trainingSlugs)[number]);
  const c = idx >= 0 ? tr.items[slug] : undefined;
  usePageTitle(c?.title);
  if (!c) return <Navigate to={`${t.lang === "ar" ? "/ar" : ""}/404`} replace />;
  const pending = c.cards.some((x) => !x.skills);

  return (
    <>
      <Section className="pattern-soft !pb-6 !pt-8 md:!pt-12">
        <Title a={c.titleA} red={c.titleRed} b={c.titleB} />
        {pending && siteConfig.showDraftNotices && <div className="mt-4 flex flex-wrap items-center gap-x-3"><DraftBadge /><span className="mb-4 text-xs text-navy-900/70">{tr.cardsPending}</span></div>}
        <ul className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-9">
          {c.cards.map((card, i) => {
            const photo = trainingCards[i];
            return (
              <li key={card.title} className="gold-frame flex flex-col overflow-hidden rounded-[1.25rem] bg-navy-900 text-white">
                <div className="relative aspect-[3/1] w-full shrink-0 overflow-hidden md:aspect-[16/6]">
                  <img src={photo} {...wh(photo)} sizes="(min-width:768px) 480px, 90vw" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-4 md:px-6">
                  <h2 className="font-display text-base font-bold uppercase leading-snug md:text-[1.05rem]">{card.title}</h2>
                  {card.skills && (
                    <p className="mt-3 text-sm leading-relaxed text-white/90"><strong className="font-bold text-gold-300">{tr.skillsLabel}</strong> {card.skills}</p>
                  )}
                  {card.value && (
                    <p className="mt-4 text-sm leading-relaxed text-white/90"><strong className="font-bold text-gold-300">{tr.valueLabel}</strong> {card.value}</p>
                  )}
                  {card.audience && (
                    <p className="mt-4 text-sm leading-relaxed text-white/90"><strong className="font-bold text-gold-300">{tr.audienceLabel}</strong> {card.audience}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 text-center"><CTA to={R.training} icon={false} className="!px-6"><ChevronLeft className="rtl-flip h-4 w-4" aria-hidden />{tr.back}</CTA></div>
      </Section>
      <Section className="!pt-0"><ConsultCard title={tr.common.ctaTitle} text={tr.common.ctaText} /></Section>
    </>
  );
}
