import { useId, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, Check, ChevronLeft, ChevronRight, Mail, MessageCircle, Phone } from "lucide-react";
import { LocationCard } from "../components/LocationCard";
import { CTA } from "../components/ui";
import { Ambient } from "../components/Ambient";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { siteConfig } from "../lib/siteConfig";
import { submitEnquiry, type Enquiry } from "../lib/submit";
import heroImg from "../assets/images/contact/hero.webp";
import mapImg from "../assets/images/contact/map.webp";
import gradImg from "../assets/images/graduate-celebration.webp";
import { R } from "../lib/routes";

type Errors = Partial<Record<keyof Enquiry, string>>;
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);


function MiniCalendar({ value, onChange, lang, label }: { value: string; onChange: (v: string) => void; lang: string; label: string }) {
  const min = todayISO();
  const base = value ? new Date(value + "T00:00:00") : new Date(min + "T00:00:00");
  const [view, setView] = useState({ y: base.getFullYear(), m: base.getMonth() });
  const locale = lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB";
  const monthName = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(view.y, view.m, 1));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: "narrow" }).format(new Date(2024, 0, 7 + i)));
  const lead = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const iso = (d: number) => `${view.y}-${String(view.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const move = (n: number) => setView(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  return (
    <div role="group" aria-label={label} className="w-full max-w-[17.5rem] rounded-xl border-2 border-navy-900/80 bg-white p-3 shadow-[0_8px_20px_-10px_rgba(0,27,74,.35)]">
      <div className="mb-2 flex items-center justify-between text-navy-900">
        <button type="button" onClick={() => move(-1)} aria-label="Previous month" className="grid h-8 w-8 place-items-center rounded-full hover:bg-gold-300/40"><ChevronRight className="h-4 w-4 ltr:hidden" aria-hidden /><ChevronLeft className="h-4 w-4 rtl:hidden" aria-hidden /></button>
        <span className="text-sm font-bold" aria-live="polite">{monthName}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next month" className="grid h-8 w-8 place-items-center rounded-full hover:bg-gold-300/40"><ChevronLeft className="h-4 w-4 ltr:hidden" aria-hidden /><ChevronRight className="h-4 w-4 rtl:hidden" aria-hidden /></button>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-gold-600" aria-hidden>{weekdays.map((w, i) => <span key={i} className="py-1">{w}</span>)}</div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center text-xs text-navy-900">
        {Array.from({ length: lead }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1, v = iso(d), past = v < min, sel = v === value;
          return (
            <button key={d} type="button" disabled={past} aria-pressed={sel} onClick={() => onChange(sel ? "" : v)}
              className={`mx-auto grid h-8 w-8 place-items-center rounded-full font-semibold transition-colors ${sel ? "bg-brand-red text-white" : past ? "text-navy-900/30" : "hover:bg-gold-300/40"}`}>{d}</button>
          );
        })}
      </div>
    </div>
  );
}

export default function Contact() {
  const { t, lang, path } = useLang();
  const phones = siteConfig.footerPhones[lang === "ar" ? "ar" : "en"];
  const phonePairs = Array.from({ length: Math.ceil(phones.length / 2) }, (_, i) => phones.slice(i * 2, i * 2 + 2)); // two per line, as in the footer
  const c = t.contact;
  const isAr = lang === "ar";
  usePageTitle(c.title);
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = (location.state as { message?: string } | null)?.message ?? "";
  // ?service=languages (links from the assistant and the destination cards) pre-selects that service
  const askedService = new URLSearchParams(location.search).get("service") ?? "";
  const initialService = Object.prototype.hasOwnProperty.call(c.form.services, askedService) ? askedService : "";
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<Enquiry>({ fullName: "", phone: "", email: "", service: initialService, date: "", message: prefill });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  /** Online sending is not set up (static hosting without a form endpoint): offer to send the same request by WhatsApp or email. */
  const [manual, setManual] = useState<{ whatsapp: string; email: string } | null>(null);

  const validate = (v: Enquiry): Errors => {
    const e: Errors = {};
    if (v.fullName.trim().length < 2) e.fullName = c.errors.fullName;
    const digits = v.phone.replace(/\D/g, "");
    if (!/^\+?[0-9 ()\-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = c.errors.phone;
    // email is optional (the client's form asks for name, phone and area of interest); when given it must be valid
    if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = c.errors.email;
    if (!v.service) e.service = c.errors.service;
    if (v.date && v.date < todayISO()) e.date = c.errors.date;
    return e;
  };

  const set = (k: keyof Enquiry) => (ev: { target: { value: string } }) => {
    const next = { ...values, [k]: ev.target.value };
    setValues(next);
    setManual(null);
    if (errors[k]) setErrors(validate(next) as Errors);
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setFormError("");
    setManual(null);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setFormError(c.errors.summary);
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    const res = await submitEnquiry({ ...values, fullName: values.fullName.trim(), email: values.email.trim(), phone: values.phone.trim() }, lang);
    setSending(false);
    if (!res.ok) {
      if (res.reason === "notConfigured") {
        const lines = [
          c.manual.heading,
          `${c.form.fullName}: ${values.fullName.trim()}`,
          `${c.form.phone}: ${values.phone.trim()}`,
          values.email.trim() ? `${c.form.email}: ${values.email.trim()}` : "",
          `${c.form.service}: ${c.form.services[values.service as keyof typeof c.form.services] ?? values.service}`,
          values.date ? `${c.form.date}: ${values.date}` : "",
          values.message.trim() ? `${c.form.message}: ${values.message.trim()}` : "",
        ].filter(Boolean).join("\n");
        const waNumber = siteConfig.whatsapp.replace(/\D/g, "");
        setManual({
          whatsapp: `https://wa.me/${waNumber}?text=${encodeURIComponent(lines)}`,
          email: `mailto:${siteConfig.email}?subject=${encodeURIComponent(c.manual.heading)}&body=${encodeURIComponent(lines)}`,
        });
      } else setFormError(c.errors.failed);
      return;
    }
    navigate(path(R.confirmation), { state: { name: values.fullName.trim().split(/\s+/)[0], date: values.date, delivered: res.delivered } });
  };

  const field = "w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-gold-600/70 focus:border-navy-900";
  const input = (k: keyof Enquiry) => `${field} ${errors[k] ? "border-brand-red" : "border-navy-900/70"}`;
  const err = (k: keyof Enquiry) =>
    errors[k] ? <p id={`${uid}-${k}-err`} className="mt-1 flex items-center gap-1 text-xs font-semibold text-brand-red"><AlertCircle className="h-3.5 w-3.5" aria-hidden />{errors[k]}</p> : null;
  const aria = (k: keyof Enquiry) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });
  const label = "mb-1.5 block text-sm font-bold text-navy-900";

  const formEl = (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="w-full">
            {isAr ? (
              <h1 className="text-balance font-display text-3xl font-extrabold leading-tight text-navy-900 md:text-5xl">{c.sendA} {c.sendRed}</h1>
            ) : (
              <h2 className="text-balance text-2xl font-extrabold uppercase leading-tight text-navy-900 md:text-[2.5rem]">
                {c.sendA} <span className="text-brand-red">{c.sendRed}</span>
              </h2>
            )}
            <span className="mt-3 block h-0.5 w-full max-w-md bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
            {isAr && <p data-seo-description className="sr-only">{c.heroText}</p>}
            <p className="mb-6 mt-4 max-w-md text-sm text-navy-900 md:text-base">{c.sendText}</p>

            {manual && (
              <div role="status" className="mb-5 rounded-xl border border-gold-500 bg-cream p-4 text-sm text-navy-900">
                <p className="font-bold">{c.manual.title}</p>
                <p className="mt-1">{c.manual.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {siteConfig.whatsapp && (
                    <a href={manual.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-red px-4 py-2 font-bold text-white hover:bg-brand-red-dark">
                      <MessageCircle className="h-4 w-4" aria-hidden />{c.manual.whatsapp}
                    </a>
                  )}
                  {siteConfig.email && (
                    <a href={manual.email} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy-900 bg-white px-4 py-2 font-bold text-navy-900 hover:bg-navy-900 hover:text-white">
                      <Mail className="h-4 w-4" aria-hidden />{c.manual.email}
                    </a>
                  )}
                </div>
                <p className="mt-3 text-xs text-navy-900/75">{c.manual.note}</p>
              </div>
            )}
            {formError && (
              <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-brand-red bg-brand-red/5 p-3 text-sm font-semibold text-brand-red">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{formError}
              </div>
            )}

            <div className={isAr ? "grid gap-5 sm:grid-cols-2" : "space-y-5"}>
              <div>
                <label htmlFor={`${uid}-fullName`} className={label}>{c.form.fullName}</label>
                <input id={`${uid}-fullName`} name="fullName" autoComplete="name" placeholder={c.form.fullNamePlaceholder} value={values.fullName} onChange={set("fullName")} className={input("fullName")} {...aria("fullName")} />
                {err("fullName")}
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className={label}>{c.form.phone}</label>
                <input id={`${uid}-phone`} name="phone" type="tel" dir="ltr" autoComplete="tel" inputMode="tel" placeholder="+974 123 456 789" value={values.phone} onChange={set("phone")} className={`${input("phone")} text-start`} {...aria("phone")} />
                {err("phone")}
              </div>
              <div className={isAr ? "sm:col-span-2" : undefined}>
                <label htmlFor={`${uid}-email`} className={label}>{c.form.email} <span className="font-normal text-navy-900/70">({c.form.optional})</span></label>
                <input id={`${uid}-email`} name="email" type="email" dir="ltr" autoComplete="email" value={values.email} onChange={set("email")} className={`${input("email")} text-start`} {...aria("email")} />
                {err("email")}
              </div>
              <fieldset className={isAr ? "sm:col-span-2" : undefined} aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
                <legend className={label}>{c.form.service}</legend>
                <div className="space-y-2">
                  {Object.entries(c.form.services).map(([k, v]) => (
                    <label key={k} className="flex min-h-9 cursor-pointer items-center gap-3 text-sm text-navy-900">
                      <input type="radio" name="service" value={k} checked={values.service === k} onChange={set("service")} aria-invalid={!!errors.service} className="peer sr-only" />
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded border border-navy-900 bg-white text-transparent peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-900">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      {v}
                    </label>
                  ))}
                </div>
                {err("service")}
              </fieldset>
              {isAr ? (
                <div className="sm:col-span-2">
                  <span className={label}>{c.form.date} <span className="font-normal text-navy-900/70">({c.form.optional})</span></span>
                  <MiniCalendar value={values.date} onChange={(v) => { const next = { ...values, date: v }; setValues(next); if (errors.date) setErrors(validate(next)); }} lang={lang} label={c.form.date} />
                  <input type="hidden" name="date" value={values.date} />
                  {err("date")}
                </div>
              ) : (
              <div>
                <label htmlFor={`${uid}-date`} className={label}>{c.form.date} <span className="font-normal text-navy-900/70">({c.form.optional})</span></label>
                <input id={`${uid}-date`} name="date" type="date" min={todayISO()} value={values.date} onChange={set("date")} className={`${input("date")} md:max-w-xs`} {...aria("date")} />
                {err("date")}
              </div>
              )}
              <div className={isAr ? "sm:col-span-2" : undefined}>
                <label htmlFor={`${uid}-message`} className={label}>{c.form.message} <span className="font-normal text-navy-900/70">({c.form.optional})</span></label>
                <textarea id={`${uid}-message`} name="message" rows={4} placeholder={c.form.messagePlaceholder} value={values.message} onChange={set("message")} className={input("message")} />
              </div>
            </div>

            <div className="mt-6">
              <CTA type="submit" icon={false} disabled={sending} className="min-w-32">{sending ? t.buttons.sending : t.buttons.submit}</CTA>
            </div>
          </form>
  );
  const asideEl = (
          <aside className="overflow-hidden rounded-3xl border border-gold-500 bg-navy-900 shadow-[0_10px_30px_-12px_rgba(0,27,74,.45)]">
            <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="block">
              <img src={mapImg} alt="" loading="lazy" width={678} height={452} className="aspect-[3/2] w-full object-cover" />
            </a>
            <div className="pattern-bg p-6 text-white md:p-8">
              <h2 className="font-display text-2xl font-bold uppercase leading-tight md:text-[1.75rem]">
                {c.infoA} <span className="block text-gold-300">{c.infoGold}</span>
              </h2>
              <span className="mt-3 block h-px w-full bg-gradient-to-r from-gold-300 to-transparent rtl:bg-gradient-to-l" aria-hidden />
              <p className="mt-4 text-sm leading-relaxed text-white/90">{c.infoText}</p>
              <ul className="mt-5 space-y-1 text-sm">
                {siteConfig.email && <li className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-gold-300" aria-hidden /><span>{c.emailLabel}</span> <a className="inline-flex min-h-9 items-center hover:text-gold-300" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>}
                {phones.length > 0 && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-2.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                    <span className="min-h-9 py-2">{c.phoneLabel}</span>
                    <span className="flex flex-col">
                      {phonePairs.map((pair) => (
                        <span key={pair.join()} dir="ltr" className="flex items-center gap-x-2 self-start whitespace-nowrap">
                          {pair.map((n, i) => (
                            <span key={n} className="inline-flex items-center gap-x-2">
                              {i > 0 && <span className="text-gold-300" aria-hidden>|</span>}
                              <a className="inline-flex min-h-9 items-center hover:text-gold-300" href={`tel:${n.replace(/\s/g, "")}`}>{n}</a>
                            </span>
                          ))}
                        </span>
                      ))}
                    </span>
                  </li>
                )}
                {siteConfig.whatsapp && <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 shrink-0 text-gold-300" aria-hidden /><a className="inline-flex min-h-9 items-center font-semibold underline underline-offset-2 hover:text-gold-300" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">{t.footer.whatsappChat}</a></li>}
              </ul>
              <div className="mt-3"><LocationCard variant="inline" /></div>
            </div>
          </aside>
  );

  if (isAr) {
    return (
      <>
        <section className="pattern-soft relative isolate bg-white py-10 md:py-16">
          <Ambient kind="orbs" />
          <div className="container-cme grid items-center gap-10 lg:grid-cols-[1fr_21rem] xl:grid-cols-[1fr_23rem] lg:gap-16">
            {formEl}
            <div className="mx-auto hidden w-full max-w-sm overflow-hidden rounded-[2rem] border-[3px] border-gold-500 shadow-[0_18px_40px_-20px_rgba(0,27,74,.5)] lg:block">
              <img src={gradImg} alt="" loading="eager" width={1600} height={914} className="aspect-[9/16] w-full object-cover object-[58%_30%]" />
            </div>
          </div>
        </section>
        <section className="bg-white pb-14">
          <div className="container-cme"><div className="mx-auto max-w-xl">{asideEl}</div></div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-center text-white">
        <img src={heroImg} alt="" loading="eager" className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover object-[70%_35%] md:w-3/4" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,27,74,.97),rgba(0,27,74,.9)_45%,rgba(0,27,74,.7))] rtl:bg-[linear-gradient(270deg,rgba(0,27,74,.97),rgba(0,27,74,.9)_45%,rgba(0,27,74,.7))]" />
        <div className="container-cme py-10 md:py-14">
          <h1 className="mx-auto max-w-4xl text-balance font-display text-2xl font-bold uppercase leading-tight sm:text-3xl md:text-[2.6rem]">
            <span className="text-gold-300">{c.heroGold}</span> {c.heroWhite}
          </h1>
          <p data-seo-description className="mx-auto mt-4 max-w-3xl text-pretty text-sm text-white/90 md:text-base">{c.heroText}</p>
        </div>
      </section>

      <section className="pattern-soft relative isolate bg-white py-10 md:py-14">
        <Ambient kind="orbs" />
        <div className="container-cme grid items-start gap-10 lg:grid-cols-[1fr_27rem] xl:grid-cols-[1fr_30rem]">
          {formEl}
          {asideEl}
        </div>
      </section>
    </>
  );
}
