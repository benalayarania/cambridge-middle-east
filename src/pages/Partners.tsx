import type { CSSProperties } from "react";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import heroImg from "../assets/images/partners/hero.webp";
import unesco from "../assets/images/partners/unesco.webp";
import cambridge from "../assets/images/partners/cambridge.webp";
import aydin from "../assets/images/partners/aydin.webp";
import srh from "../assets/images/partners/srh.webp";
import britishCouncil from "../assets/images/partners/british-council.webp";
import ielts from "../assets/images/partners/ielts.webp";
import atlas from "../assets/images/partners/atlas.webp";
import cbs from "../assets/images/partners/cbs.webp";
import duolingo from "../assets/images/partners/duolingo.webp";

interface Logo { name: string; nameAr?: string; src: string; h: string; w: number; ht: number } // w/ht = intrinsic pixels (reserves the width, so the moving strip never jumps)
/** Logos from the Figma frame "06. Accreditation Partners" (two rows, left to right). */
const rowOne: Logo[] = [
  { name: "UNESCO Chair", nameAr: "كرسي اليونسكو", src: unesco, h: "h-20 md:h-24", w: 425, ht: 317 },
  { name: "Cambridge Training College Britain", nameAr: "كلية كامبريدج للتدريب، بريطانيا", src: cambridge, h: "h-12 md:h-16", w: 285, ht: 84 },
  { name: "Istanbul Aydın University", nameAr: "جامعة إسطنبول أيدن", src: aydin, h: "h-24 md:h-28", w: 386, ht: 386 },
  { name: "SRH", src: srh, h: "h-20 md:h-24", w: 296, ht: 229 },
];
const rowTwo: Logo[] = [
  { name: "British Council", nameAr: "المجلس الثقافي البريطاني", src: britishCouncil, h: "h-16 md:h-20", w: 324, ht: 159 },
  { name: "IELTS", src: ielts, h: "h-14 md:h-[4.5rem]", w: 480, ht: 181 },
  { name: "Atlas University", nameAr: "جامعة أطلس", src: atlas, h: "h-24 md:h-28", w: 320, ht: 318 },
  { name: "CBS International Business School", nameAr: "كلية CBS الدولية للأعمال", src: cbs, h: "h-16 md:h-20", w: 313, ht: 160 },
  { name: "Duolingo English Test", nameAr: "اختبار Duolingo للغة الإنجليزية", src: duolingo, h: "h-24 md:h-28", w: 333, ht: 396 },
];

function LogoRow({ logos, reverse = false, label }: { logos: Logo[]; reverse?: boolean; label: string }) {
  const { lang } = useLang();
  // Repeat the set so one half is always wider than the screen, then render the half twice for a seamless loop.
  const half = Array.from({ length: 3 }, () => logos).flat();
  const items = [...half, ...half];
  return (
    <div dir="ltr" role="group" aria-label={label} className="logo-strip overflow-hidden py-3">
      <ul className="logo-track flex w-max items-center" style={{ animationDirection: reverse ? "reverse" : "normal" } as CSSProperties}>
        {items.map((l, i) => {
          const dup = i >= logos.length;
          return (
            <li key={i} aria-hidden={dup || undefined} className={`flex shrink-0 items-center justify-center px-8 md:px-14 ${dup ? "logo-dup" : ""}`}>
              <img src={l.src} width={l.w} height={l.ht} alt={dup ? "" : (lang === "ar" && l.nameAr) || l.name} decoding="async" className={`${l.h} w-auto max-w-none object-contain`} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Partners() {
  const { t } = useLang();
  const p = t.partners;
  usePageTitle(p.heroTitle);
  return (
    <>
      <div className="relative h-36 overflow-hidden bg-navy-900 sm:h-48 md:h-[17rem]">
        <img src={heroImg} alt="" loading="eager" className="h-full w-full object-cover object-[50%_40%]" />
      </div>
      <section className="bg-white py-10 md:py-14">
        <div className="container-cme">
          <h1 className="text-balance text-center text-2xl font-extrabold uppercase leading-tight text-navy-900 sm:text-3xl md:text-[2.5rem]">{p.heroTitle}</h1>
          <span className="mx-auto mt-3 block h-0.5 w-full max-w-4xl bg-gradient-to-r from-transparent via-gold-500 to-transparent" aria-hidden />
          <p data-seo-description className="mx-auto mt-8 max-w-[62rem] text-pretty text-justify text-sm leading-relaxed text-navy-900 md:text-base">{p.text}</p>
        </div>
        <div className="mt-10 space-y-4 md:mt-14 md:space-y-6">
          <LogoRow logos={rowOne} label={p.logosLabel} />
          <LogoRow logos={rowTwo} reverse label={p.logosLabel} />
        </div>
      </section>
    </>
  );
}
