import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Building2, ChevronDown, GraduationCap, Languages, MessageCircleQuestion } from "lucide-react";
import { CTA } from "../components/ui";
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

export default function Faq() {
  const { t, path } = useLang();
  const f = t.faq;
  const nav = useNavigate();
  usePageTitle(f.heroTitle);
  const [cat, setCat] = useState(1);
  const [open, setOpen] = useState<number | null>(0);
  const [question, setQuestion] = useState("");
  const uid = useId();
  const items = f.categories[cat].items;

  const ask = (e: FormEvent) => {
    e.preventDefault();
    nav(path(R.contact), { state: { message: question.trim() } });
  };

  return (
    <section className="pattern-soft bg-white py-10 md:py-14">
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
                      {it.a}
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
