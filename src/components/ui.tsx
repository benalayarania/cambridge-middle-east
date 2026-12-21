import { useRef } from "react";
import { Ambient } from "./Ambient";
import { wh, banner, cityImages } from "../lib/images";
import { useParallax } from "../lib/hooks";
import { FrameWord, SplitWords } from "./motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Info } from "lucide-react";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { useLang } from "../lib/i18n";
import { siteConfig } from "../lib/siteConfig";
import { cityPhotoCredits } from "../data/photoCredits";

/** Router link that keeps the visitor inside the current language. */
export function LLink({ to, children, ...rest }: { to: string; children: ReactNode } & Omit<React.ComponentProps<typeof Link>, "to">) {
  const { path } = useLang();
  return (
    <Link to={path(to)} {...rest}>
      {children}
    </Link>
  );
}

type Variant = "red" | "gold" | "outline" | "goldOutline" | "outlineLight";
const variants: Record<Variant, string> = {
  red: "bg-brand-red text-white border-gold-400/70 hover:bg-brand-red-dark",
  gold: "bg-gold-400 text-navy-900 border-gold-400 hover:bg-gold-300",
  outline: "bg-white text-navy-900 border-navy-900/40 hover:bg-navy-900 hover:text-white",
  goldOutline: "bg-white text-navy-900 border-gold-500 hover:bg-gold-400 hover:border-gold-500",
  outlineLight: "bg-transparent text-white border-white/70 hover:bg-white hover:text-navy-900",
};

interface CTAProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  to?: string;
  href?: string;
  variant?: Variant;
  icon?: boolean;
  children: ReactNode;
}

/** Rounded call-to-action with the circled arrow from the Figma "Button red" component. */
export function CTA({ to, href, variant = "red", icon = true, children, className = "", ...rest }: CTAProps) {
  const cls = `cta inline-flex items-center justify-center gap-3 rounded-lg border px-5 py-3 min-h-11 font-display text-sm font-bold leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span aria-hidden className="cta-orb grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current">
          <ArrowRight className="rtl-flip h-3.5 w-3.5" />
        </span>
      )}
    </>
  );
  if (to) return <LLink to={to} className={cls}>{inner}</LLink>;
  if (href) return <a href={href} className={cls}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

/** Gold-edged navy wave used between white content and the footer / hero bands. */
export function Wave({ flip = false, fill = "#001b4a", className = "" }: { flip?: boolean; fill?: string; className?: string }) {
  const id = `g${flip ? "f" : "n"}${fill.replace("#", "")}`;
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-12 w-full md:h-24 ${flip ? "rotate-180" : ""} ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#a8863f" />
          <stop offset=".5" stopColor="#ead9ad" />
          <stop offset="1" stopColor="#a8863f" />
        </linearGradient>
      </defs>
      <path d="M0,70 C240,10 470,118 740,74 C990,34 1210,18 1440,62 L1440,120 L0,120 Z" fill={fill} />
      <path d="M0,60 C240,0 470,108 740,64 C990,24 1210,8 1440,52" fill="none" stroke={`url(#${id})`} strokeWidth="5" />
      <path d="M0,76 C240,16 470,124 740,80 C990,40 1210,24 1440,68" fill="none" stroke={`url(#${id})`} strokeWidth="2" opacity=".7" />
    </svg>
  );
}

export function DraftBadge({ show = true }: { show?: boolean }) {
  const { t } = useLang();
  if (!siteConfig.showDraftNotices || !show) return null;
  return (
    <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/60 bg-gold-300/30 px-3 py-1 text-xs font-medium text-navy-900">
      <Info className="h-3.5 w-3.5" aria-hidden /> {t.draftNotice}
    </p>
  );
}

export function PageHero({
  title, subtitle, image, tall = false,
}: { title: string; subtitle?: string; image?: string; tall?: boolean }) {
  const bg = useRef<HTMLDivElement>(null);
  useParallax(bg, 0.12);
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-center text-white">
      <div ref={bg} className="parallax absolute -bottom-10 -top-4 inset-x-0 -z-30">
        {image && <img src={image} {...wh(image)} sizes="100vw" alt="" className="h-full w-full scale-105 object-cover" />}
      </div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(0,18,47,.92),rgba(0,27,74,.78)_60%,rgba(0,18,47,.9))]" />
      <div className="hero-glow absolute -top-1/2 start-1/2 -z-10 h-[140%] w-[70%] -translate-x-1/2 opacity-60 rtl:translate-x-1/2" aria-hidden />
      <div className={`pattern-bg container-cme ${tall ? "py-20 md:py-28" : "py-14 md:py-20"}`}>
        <h1 className="mx-auto max-w-4xl text-balance text-3xl font-extrabold leading-tight text-gold-400 sm:text-4xl md:text-5xl"><SplitWords text={title} step={70} /></h1>
        <span className="in-up mx-auto mt-5 block h-[3px] w-24 rounded bg-gradient-to-r from-transparent via-gold-400 to-transparent" style={{ "--d": 500 } as React.CSSProperties} aria-hidden />
        {subtitle && <p data-seo-description className="in-up mx-auto mt-4 max-w-2xl text-pretty text-base text-white/85 md:text-lg" style={{ "--d": 650 } as React.CSSProperties}>{subtitle}</p>}
      </div>
      <Wave fill="#ffffff" className="-mb-px" />
    </section>
  );
}

/** Heading with optional red / gold highlighted word, as used throughout the design. */
export function Heading({
  a, hi, b, hiClass = "text-brand-red", as: Tag = "h2", className = "",
}: { a?: string; hi?: string; b?: string; hiClass?: string; as?: "h1" | "h2" | "h3"; className?: string }) {
  return (
    <Tag className={`text-balance text-2xl font-extrabold uppercase leading-tight text-navy-900 md:text-4xl ${className}`}>
      {a} {hi && <FrameWord className={hiClass}>{hi}</FrameWord>} {b}
    </Tag>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="gold-frame flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-navy-900">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-red text-brand-red">
        <Check className="h-3.5 w-3.5" aria-hidden />
      </span>
      {children}
    </li>
  );
}

export function Section({ children, className = "", tone = "white", ambient = true }: { children: ReactNode; className?: string; tone?: "white" | "cream" | "navy"; ambient?: boolean }) {
  const bg = tone === "cream" ? "bg-cream" : tone === "navy" ? "bg-navy-900 text-white pattern-bg" : "bg-white";
  return (
    <section className={`relative isolate ${bg} py-12 md:py-16 ${className}`}>
      {ambient && <Ambient tone={tone === "navy" ? "navy" : "light"} />}
      <div className="container-cme">{children}</div>
    </section>
  );
}

/** Consultation call-to-action card reused at the foot of content pages. */
export function ConsultCard({ title, text, cta }: { title: string; text: string; cta?: string }) {
  const { t } = useLang();
  return (
    <div className="pattern-bg relative overflow-hidden rounded-3xl border border-gold-400/60 bg-navy-900 p-8 text-center text-white md:p-12">
      <h2 className="text-2xl font-extrabold text-gold-400 md:text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-white/85">{text}</p>
      <div className="mt-6">
        <CTA to="/contact">{cta ?? t.buttons.requestConsult}</CTA>
      </div>
    </div>
  );
}

/** Compact photo banner used under the header of the study-abroad page: graduates on one side, a globe on the other, navy wash, centred title. */
export function BannerHero({
  titleA, gold, subtitle, linkText, linkHref,
}: { titleA: string; gold: string; subtitle: string; linkText?: string; linkHref?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-center text-white">
      <div className="absolute inset-0 -z-20 grid grid-cols-2" aria-hidden>
        <img src={banner.graduates} alt="" loading="eager" className="h-full w-full object-cover object-[50%_25%]" />
        <img src={banner.globe} alt="" loading="eager" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,27,74,.55),rgba(0,27,74,.82)_35%,rgba(0,27,74,.82)_65%,rgba(0,27,74,.5))]" />
      <div className="container-cme py-8 md:py-10">
        <h1 className="text-balance text-3xl font-bold uppercase leading-tight sm:text-4xl md:text-[2.6rem]">
          {titleA} <span className="text-gold-300">{gold}</span>
        </h1>
        <p data-seo-description className="mx-auto mt-1 max-w-5xl text-pretty text-sm text-white/95 md:text-base">
          {subtitle}
          {linkText && (
            <>
              {" "}
              <a href={linkHref} className="font-bold underline underline-offset-2 hover:text-gold-300">{linkText}</a>
            </>
          )}
        </p>
      </div>
    </section>
  );
}

/** City card from the Figma "Study destinations in Germany" grid: photo on top (gold block when the design has none), navy caption below. */
export function CityCard({ cityKey, name, text }: { cityKey: string; name: string; text: string }) {
  const { t } = useLang();
  const s = t.studyAbroad;
  const photo = cityImages[cityKey];
  const fill = (x: string) => x.replace("{city}", name);
  return (
    <li className="gold-frame group flex flex-col overflow-hidden rounded-[1.25rem] bg-navy-900 text-center text-white transition-shadow duration-300 hover:shadow-[0_14px_30px_-14px_rgba(0,27,74,.6)]">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gold-400">
        {photo && <img src={photo} alt={fill(s.cityPhotoAlt)} loading="lazy" decoding="async" width={640} height={360} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-5 pt-4">
        <h3 className="text-base font-bold uppercase tracking-wide">{name}</h3>
        <p className="mt-2 flex-1 text-[0.8rem] leading-snug text-white/85">{text}</p>
        <LLink to={`/contact?service=studyAbroad`} state={{ message: fill(s.cityMessage) }} className="mt-3 inline-flex min-h-9 items-center justify-center self-center text-xs font-bold uppercase tracking-wide text-gold-300 underline-offset-4 hover:text-gold-400 hover:underline">
          {fill(s.askCity)}
        </LLink>
      </div>
    </li>
  );
}

/** Attribution for the city photos that come from Wikimedia Commons (required by their CC licences). */
export function PhotoCredits() {
  const { t } = useLang();
  const s = t.studyAbroad;
  const nameOf = (key: string) => t.cities.find((c) => c.key === key)?.name ?? key;
  return (
    <details className="mx-auto mt-4 max-w-3xl text-center text-xs text-navy-900/70">
      <summary className="inline-flex min-h-9 cursor-pointer items-center font-semibold underline underline-offset-2 hover:text-navy-900">{s.photoCredits}</summary>
      <p className="mt-2">{s.photoCreditsNote}</p>
      <ul className="mt-2 space-y-1">
        {Object.entries(cityPhotoCredits).map(([key, c]) => (
          <li key={key}>
            <span className="font-semibold">{nameOf(key)}</span>: <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-navy-900"><bdi>{c.subject}</bdi></a>, <bdi>{c.author}</bdi>,{" "}
            {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline hover:text-navy-900"><bdi>{c.license}</bdi></a> : <bdi>{c.license}</bdi>}
          </li>
        ))}
      </ul>
    </details>
  );
}
