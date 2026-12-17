import { useId, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, Check, Mail, Phone } from "lucide-react";
import { LocationCard } from "../components/LocationCard";
import { CTA } from "../components/ui";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { siteConfig } from "../lib/siteConfig";
import { submitEnquiry, type Enquiry } from "../lib/submit";
import heroImg from "../assets/images/contact/hero.webp";
import mapImg from "../assets/images/contact/map.webp";
import { R } from "../lib/routes";

type Errors = Partial<Record<keyof Enquiry, string>>;
const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function Contact() {
  const { t, lang, path } = useLang();
  const c = t.contact;
  usePageTitle(c.title);
  const navigate = useNavigate();
  const prefill = (useLocation().state as { message?: string } | null)?.message ?? "";
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<Enquiry>({ fullName: "", phone: "", email: "", service: "", date: "", message: prefill });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  const validate = (v: Enquiry): Errors => {
    const e: Errors = {};
    if (v.fullName.trim().length < 2) e.fullName = c.errors.fullName;
    const digits = v.phone.replace(/\D/g, "");
    if (!/^\+?[0-9 ()\-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = c.errors.phone;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = c.errors.email;
    if (!v.service) e.service = c.errors.service;
    if (v.date && v.date < todayISO()) e.date = c.errors.date;
    return e;
  };

  const set = (k: keyof Enquiry) => (ev: { target: { value: string } }) => {
    const next = { ...values, [k]: ev.target.value };
    setValues(next);
    if (errors[k]) setErrors(validate(next) as Errors);
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setFormError("");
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
      setFormError(res.reason === "notConfigured" ? c.errors.notConfigured : c.errors.failed);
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

      <section className="pattern-soft bg-white py-10 md:py-14">
        <div className="container-cme grid items-start gap-10 lg:grid-cols-[1fr_27rem] xl:grid-cols-[1fr_30rem]">
          <form ref={formRef} onSubmit={onSubmit} noValidate>
            <h2 className="text-balance text-2xl font-extrabold uppercase leading-tight text-navy-900 md:text-[2.5rem]">
              {c.sendA} <span className="text-brand-red">{c.sendRed}</span>
            </h2>
            <span className="mt-3 block h-0.5 w-full max-w-md bg-gradient-to-r from-gold-500 to-transparent rtl:bg-gradient-to-l" aria-hidden />
            <p className="mb-6 mt-4 max-w-md text-sm text-navy-900 md:text-base">{c.sendText}</p>

            {formError && (
              <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-brand-red bg-brand-red/5 p-3 text-sm font-semibold text-brand-red">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{formError}
              </div>
            )}

            <div className="space-y-5">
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
              <div>
                <label htmlFor={`${uid}-email`} className={label}>{c.form.email}</label>
                <input id={`${uid}-email`} name="email" type="email" dir="ltr" autoComplete="email" value={values.email} onChange={set("email")} className={`${input("email")} text-start`} {...aria("email")} />
                {err("email")}
              </div>
              <fieldset aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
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
              <div>
                <label htmlFor={`${uid}-date`} className={label}>{c.form.date} <span className="font-normal text-navy-900/70">({c.form.optional})</span></label>
                <input id={`${uid}-date`} name="date" type="date" min={todayISO()} value={values.date} onChange={set("date")} className={`${input("date")} md:max-w-xs`} {...aria("date")} />
                {err("date")}
              </div>
              <div>
                <label htmlFor={`${uid}-message`} className={label}>{c.form.message} <span className="font-normal text-navy-900/70">({c.form.optional})</span></label>
                <textarea id={`${uid}-message`} name="message" rows={4} placeholder={c.form.messagePlaceholder} value={values.message} onChange={set("message")} className={input("message")} />
              </div>
            </div>

            <div className="mt-6">
              <CTA type="submit" icon={false} disabled={sending} className="min-w-32">{sending ? t.buttons.sending : t.buttons.submit}</CTA>
            </div>
          </form>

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
                {siteConfig.phone && <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-gold-300" aria-hidden /><span>{c.phoneLabel}</span> <a dir="ltr" className="inline-flex min-h-9 items-center hover:text-gold-300" href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a></li>}
              </ul>
              <div className="mt-3"><LocationCard variant="inline" /></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
