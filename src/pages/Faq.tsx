import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Building2, ChevronDown, ChevronUp, CircleCheckBig, GraduationCap, Languages, MessageCircleQuestion } from "lucide-react";
import { CTA } from "../components/ui";
import { Ambient } from "../components/Ambient";
import { img } from "../lib/images";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { R } from "../lib/routes";

/** Category order and icons follow Figma 07 (cap, briefcase, language) – the general "Our services" group is shown last. */
const tabs = [
  { idx: 1, Icon: GraduationCap },
  { idx: 3, Icon: Briefcase },
  { idx: 2, Icon: Languages },
  { idx: 0, Icon: Building2 },
];

/** Answers may contain simple bullet lines ("• text"); everything else is a paragraph. */
function Answer({ text }: { text: string }) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(<ul key={`u${out.length}`} className="my-1 list-disc space-y-0.5 ps-6">{list.map((l) => <li key={l}>{l}</li>)}</ul>); list = []; } };
  lines.forEach((l, i) => { if (l.startsWith("• ")) list.push(l.slice(2)); else { flush(); out.push(<p key={`p${i}`}>{l}</p>); } });
  flush();
  return <div className="space-y-1">{out}</div>;
}

export default function Faq() {
  const { t, path, lang } = useLang();
  const f = t.faq;
  const nav = useNavigate();
  usePageTitle(f.heroTitle);
  const [cat, setCat] = useState(1);
  const [open, setOpen] = useState<number | null>(0);
  const [closed, setClosed] = useState<Set<string>>(new Set()); // English layout (Figma 07): every answer starts open
  const [question, setQuestion] = useState("");
  const uid = useId();
  const items = f.categories[cat].items;

  const ask = (e: FormEvent) => {
    e.preventDefault();
    nav(path(R.contact), { state: { message: question.trim() } });
  };

  if (lang === "en") {
    const words = f.heroTitle.split(" ");
    const subtitle = cat === 1 ? f.studyHeading : f.categories[cat].name;
    const toggle = (key: string) => setClosed((c) => { const n = new Set(c); if (n.has(key)) n.delete(key); else n.add(key); return n; });
    return (
      <>
        <section className="relative isolate overflow-hidden bg-navy-900 text-center text-white">
          <img src={img.skyline} alt="" width={805} height={381} className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover object-right opacity-80 md:w-3/5" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#001b4a_0%,rgba(0,27,74,.93)_38%,rgba(0,27,74,.72)_70%,rgba(0,27,74,.4)_100%)]" aria-hidden />
          <div className="container-cme pb-24 pt-9 md:pb-32 md:pt-11">
            <h1 className="text-balance text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-[2.75rem]">
              <span className="text-gold-400">{words[0]}</span> {words.slice(1).join(" ")}
            </h1>
            <p className="mt-3 text-xl text-gold-300 md:text-3xl" aria-live="polite">{subtitle}</p>
            <p data-seo-description className="sr-only">{f.subtitle}</p>
              <div role="tablist" aria-label={f.heroTitle} className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {tabs.map(({ idx, Icon }) => {
                  const on = cat === idx;
                  return (
                    <button
                      key={idx}
                      role="tab"
                      type="button"
                      id={`${uid}-tab-${idx}`}
                      aria-selected={on}
                      aria-controls={`${uid}-panel`}
                      aria-label={f.categories[idx].name}
                      title={f.categories[idx].name}
                      onClick={() => setCat(idx)}
                      className={`grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(145deg,#d9bf82,#c4a25c_55%,#a8863f)] text-white shadow-md transition ${on ? "ring-2 ring-white ring-offset-2 ring-offset-navy-900" : "opacity-85 hover:opacity-100"}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </button>
                  );
                })}
              </div>

          </div>
        </section>

        <section className="pattern-soft relative isolate z-10 -mt-24 bg-[linear-gradient(to_bottom,transparent_6rem,#fff_6rem)] pb-12 before:!top-24 md:-mt-28 md:pb-16">
          <div className="absolute inset-x-0 bottom-0 top-28"><Ambient kind="glow" /></div>
          <div className="container-cme">
            <div className="mx-auto max-w-[54rem]">
              <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${cat}`} className="space-y-3">
                {items.map((it, i) => {
                  const key = `${cat}-${i}`;
                  const isOpen = !closed.has(key);
                  return (
                    <div key={it.q} className="rounded-xl border border-gold-400 bg-white px-4 py-3 shadow-[0_6px_18px_-10px_rgba(0,27,74,.35)] md:px-5 md:py-3.5">
                      <h2>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${uid}-a-${key}`}
                          id={`${uid}-q-${key}`}
                          onClick={() => toggle(key)}
                          className="flex w-full items-center gap-3 text-start font-display text-[0.95rem] font-bold leading-snug text-navy-900 md:text-base"
                        >
                          <CircleCheckBig className="h-6 w-6 shrink-0 text-brand-red" strokeWidth={1.6} aria-hidden />
                          <span className="flex-1">{it.q}</span>
                          {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 text-gold-500" aria-hidden /> : <ChevronDown className="h-5 w-5 shrink-0 text-gold-500" aria-hidden />}
                        </button>
                      </h2>
                      {isOpen && (
                        <div id={`${uid}-a-${key}`} role="region" aria-labelledby={`${uid}-q-${key}`} className="mt-2 ps-9 text-sm leading-relaxed text-navy-900/90 sm:text-justify md:text-[0.95rem]">
                          <Answer text={it.a} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 text-center md:mt-14">
                <h2 className="text-balance text-2xl font-extrabold uppercase leading-tight text-navy-900 md:text-3xl">{f.ctaTitle}</h2>
                <p className="mt-4 text-sm text-navy-900/85 md:text-base">{f.ctaLead}</p>
                <form onSubmit={ask} className="mx-auto mt-3 flex max-w-3xl flex-col gap-3 rounded-lg border border-gold-400 bg-white p-2 sm:flex-row sm:items-center">
                  <label htmlFor={`${uid}-ask`} className="sr-only">{f.ctaPlaceholder}</label>
                  <input id={`${uid}-ask`} type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={f.ctaPlaceholder} className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-navy-900 placeholder:text-navy-900/45 focus:outline-none" />
                  <CTA type="submit" className="shrink-0 !py-2.5">{f.ctaButton}</CTA>
                </form>
                <p className="mt-4 text-sm text-navy-900/85 md:text-base">{f.ctaTail}</p>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section className="pattern-soft relative isolate bg-white py-10 md:py-14">
      <Ambient kind="glow" />
      <div className="container-cme">
        <h1 className="text-balance text-2xl font-extrabold uppercase leading-tight text-navy-900 md:text-[2.5rem]">{f.heroTitle}</h1>
        <span className="mt-3 block h-0.5 w-full max-w-[34rem] bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
        <p data-seo-description className="mt-5 text-lg text-navy-900 md:text-[1.75rem] md:leading-snug">{f.subtitle}</p>

        <div role="tablist" aria-label={f.heroTitle} className="mt-6 flex flex-wrap gap-4">
          {tabs.map(({ idx, Icon }) => {
            const on = cat === idx;
            return (
              <button
                key={idx}
                role="tab"
                type="button"
                id={`${uid}-tab-${idx}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                aria-label={f.categories[idx].name}
                title={f.categories[idx].name}
                onClick={() => { setCat(idx); setOpen(0); }}
                className={`grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(145deg,#d9bf82,#c4a25c_55%,#a8863f)] text-white shadow-md transition md:h-[4.5rem] md:w-[4.5rem] ${on ? "ring-4 ring-navy-900/80 ring-offset-2" : "opacity-90 hover:opacity-100"}`}
              >
                <Icon className="h-7 w-7 md:h-9 md:w-9" strokeWidth={1.5} aria-hidden />
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm font-semibold text-brand-red" aria-live="polite">{f.categories[cat].name}</p>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem] lg:gap-8">
          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${cat}`} className="space-y-4">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <div key={it.q} className="overflow-hidden rounded-xl bg-navy-900 text-white shadow-[0_6px_16px_-8px_rgba(0,18,47,.6)]">
                  <h2>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-a-${cat}-${i}`}
                      id={`${uid}-q-${cat}-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-bold uppercase leading-snug md:px-6 md:py-5 md:text-xl"
                    >
                      {it.q}
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-400 text-gold-400">
                        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                      </span>
                    </button>
                  </h2>
                  {isOpen && (
                    <div id={`${uid}-a-${cat}-${i}`} role="region" aria-labelledby={`${uid}-q-${cat}-${i}`} className="px-5 pb-6 text-sm leading-relaxed text-white/90 md:px-6 md:text-base">
                      <Answer text={it.a} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="pattern-bg h-fit rounded-3xl bg-navy-900 p-6 text-center text-white md:p-7">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(145deg,#ead9ad,#c4a25c)] text-navy-900">
              <MessageCircleQuestion className="h-8 w-8" strokeWidth={1.5} aria-hidden />
            </span>
            <h2 className="mt-4 text-balance font-display text-2xl font-bold uppercase leading-snug text-gold-300">{f.moreTitle}</h2>
            <form onSubmit={ask} className="mt-5">
              <label htmlFor={`${uid}-ask`} className="sr-only">{f.moreText}</label>
              <textarea
                id={`${uid}-ask`}
                rows={5}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={f.moreText}
                className="w-full resize-none rounded-2xl border border-gold-400 bg-transparent p-3 text-sm text-white placeholder:text-white/55 focus:outline-2 focus:outline-offset-2 focus:outline-gold-300"
              />
              <div className="mt-4"><CTA type="submit" className="w-full">{f.submit}</CTA></div>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}
