import { useLayoutEffect, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { ChevronLeft, ChevronRight, GraduationCap, Pause, Play } from "lucide-react";
import { LLink, CTA } from "./ui";
import { useLang } from "../lib/i18n";
import { usePrefersReducedMotion } from "../lib/hooks";
import { destImage, wh } from "../lib/images";
import { R } from "../lib/routes";

interface Item { key: string; label: string; text: string; /** describes the photo for screen readers */ alt?: string; unis?: string[]; /** detail variant: short introduction and an enquiry link */ intro?: string; ask?: { label: string; message: string } }

const AUTO_MS = 4200;
const TWEEN_MS = 1000;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mod = (n: number, m: number) => ((n % m) + m) % m;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/**
 * Cinematic infinite carousel. `pos` is a continuous position: the card nearest to it is the sharp, large, gold-framed centre card;
 * cards further away shrink, blur and turn away. Works for any number of items (cards repeat around the circle).
 */
export function DestinationCarousel({
  items, title, variant = "home", uniLabel = "", uniPending = "", imageOf, hrefOf, ctaLabel,
}: {
  items: Item[]; title: string; variant?: "home" | "detail" | "training"; uniLabel?: string; uniPending?: string;
  imageOf?: (key: string) => string; hrefOf?: (key: string) => string; ctaLabel?: string;
}) {
  const detail = variant === "detail";
  const training = variant === "training";
  const { t, isRtl } = useLang();
  const reduce = usePrefersReducedMotion();
  const n = items.length;
  const dir = isRtl ? -1 : 1; // in Arabic the next card arrives from the left

  const [pos, setPos] = useState(0);
  const [paused, setPaused] = useState(false); // user pressed the pause button
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [cardW, setCardW] = useState(360);
  const stage = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const raf = useRef(0);
  const resumeAt = useRef(0);
  const drag = useRef<{ x: number; pos: number; moved: boolean; t: number; lastX: number; lastT: number; v: number } | null>(null);
  const justDragged = useRef(false);

  // tallest card as rendered (text length differs per language and screen): the stage grows to fit it, so nothing is clipped
  const [cardH, setCardH] = useState(0);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      let h = 0;
      el.querySelectorAll<HTMLElement>(".dest-card").forEach((c) => { h = Math.max(h, c.offsetHeight); });
      setCardH((prev) => (Math.abs(prev - h) > 1 ? h : prev));
    };
    measure();
    const ro = new ResizeObserver(measure);
    el.querySelectorAll(".dest-card").forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [cardW, items, t]);

  const step = cardW * 0.7;
  const setBoth = (v: number) => { posRef.current = v; setPos(v); };

  // card size from the available width, so the centre card and its neighbours stay visible on every screen
  // (layout effect: measured before the first paint, so the cards never visibly jump from the default size)
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => setCardW(detail ? clamp(el.clientWidth * 0.72, 250, 800) : training ? clamp(el.clientWidth * 0.62, 230, 440) : clamp(el.clientWidth * 0.68, 230, 420));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [detail, training]);

  const tweenTo = useCallback((target: number, ms = TWEEN_MS) => {
    cancelAnimationFrame(raf.current);
    if (reduce) { setBoth(target); return; }
    const from = posRef.current;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = clamp((now - t0) / ms, 0, 1);
      setBoth(from + (target - from) * ease(k));
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [reduce]);

  const go = useCallback((delta: number) => {
    resumeAt.current = performance.now() + 5000;
    tweenTo(Math.round(posRef.current) + delta);
  }, [tweenTo]);

  // automatic movement: pauses on hover, focus, drag, pause button, hidden tab and reduced motion; resumes a few seconds after any interaction
  useEffect(() => {
    if (reduce || paused || hover || dragging) return;
    const id = window.setInterval(() => {
      if (document.hidden || performance.now() < resumeAt.current) return;
      tweenTo(Math.round(posRef.current) + 1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused, hover, dragging, tweenTo]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  // lets a button elsewhere on the page ("Next destination") move this carousel on
  useEffect(() => {
    const onNext = () => go(1);
    window.addEventListener("cme-carousel-next", onNext);
    return () => window.removeEventListener("cme-carousel-next", onNext);
  }, [go]);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    drag.current = { x: e.clientX, pos: posRef.current, moved: false, t: performance.now(), lastX: e.clientX, lastT: performance.now(), v: 0 };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; setDragging(true); try { stage.current?.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } }
    if (!d.moved) return;
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
    d.lastX = e.clientX; d.lastT = now;
    setBoth(d.pos - (dx / step) * dir);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      justDragged.current = true;
      window.setTimeout(() => { justDragged.current = false; }, 60);
      setDragging(false);
      resumeAt.current = performance.now() + 5000;
      const fling = clamp(-d.v * dir * 380 / step, -1, 1); // a quick flick carries one card further
      tweenTo(Math.round(posRef.current + fling), 700);
    }
  };

  const active = mod(Math.round(pos), n);
  const base = Math.round(pos);
  const cards = [];
  for (let v = base - 3; v <= base + 3; v++) {
    const d = v - pos;
    const a = Math.abs(d);
    const item = items[mod(v, n)];
    const near = clamp(1 - a, 0, 1); // 1 at the centre -> 0 one card away
    const scale = 1 - 0.2 * Math.min(a, 2);
    const blur = Math.min(a, 1.6) * 3.6;
    const opacity = a <= 1.5 ? 1 - 0.22 * a : Math.max(0, (2.6 - a) * 0.6);
    const style: CSSProperties = {
      width: cardW,
      marginInlineStart: -cardW / 2,
      transform: `translateY(-50%) translate3d(${(d * step * dir).toFixed(1)}px, 0, ${(-Math.min(a, 2) * 90).toFixed(0)}px) rotateY(${(-d * 11 * dir).toFixed(1)}deg) scale(${scale.toFixed(3)})`,
      filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px) saturate(${(1 - 0.25 * (1 - near)).toFixed(2)})` : "none",
      opacity,
      zIndex: 100 - Math.round(a * 10),
      boxShadow: `0 ${(14 + 26 * near).toFixed(0)}px ${(30 + 34 * near).toFixed(0)}px -${(14 + 6 * near).toFixed(0)}px rgba(0,18,47,${(0.25 + 0.3 * near).toFixed(2)}), 0 0 0 ${(1 + 1.5 * near).toFixed(1)}px rgba(217,191,130,${(0.25 + 0.75 * near).toFixed(2)})${near > 0.6 ? `, 0 0 ${(30 * near).toFixed(0)}px rgba(217,191,130,${(0.35 * near).toFixed(2)})` : ""}`,
      pointerEvents: a > 2.2 ? "none" : "auto",
    };
    const isCenter = a < 0.5;
    if (training) {
      const src = imageOf!(item.key);
      cards.push(
        <article key={v} className="dest-card overflow-hidden rounded-[1.1rem] bg-navy-900 text-white" style={style} aria-hidden={!isCenter || undefined}>
          <img src={src} {...wh(src)} sizes="440px" alt="" draggable={false} className="aspect-[16/11] w-full select-none object-cover" />
          <div className="flex min-h-[9.5rem] flex-col items-center justify-between gap-4 px-5 pb-6 pt-5 text-center md:min-h-[11rem]">
            <h3 className="font-display text-base font-bold uppercase leading-tight md:text-2xl">{item.label}</h3>
            <LLink
              to={hrefOf!(item.key)}
              tabIndex={isCenter ? 0 : -1}
              onClick={(e) => {
                if (justDragged.current) { e.preventDefault(); return; }
                if (!isCenter) { e.preventDefault(); go(v - Math.round(posRef.current)); }
              }}
              className="cta inline-flex min-h-11 items-center gap-3 rounded-lg border border-brand-red-dark bg-brand-red px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-brand-red-dark"
            >
              {ctaLabel}
              <span aria-hidden className="cta-orb grid h-6 w-6 place-items-center rounded-full border border-current"><ChevronRight className="rtl-flip h-3.5 w-3.5" /></span>
            </LLink>
          </div>
        </article>,
      );
      continue;
    }
    cards.push(
      <article key={v} className="dest-card overflow-hidden rounded-[1.1rem] bg-navy-900 text-white" style={style} aria-hidden={!isCenter || undefined}>
        <div className="relative">
          <img src={destImage[item.key]} {...wh(destImage[item.key])} sizes={detail ? "800px" : "420px"} alt={isCenter ? item.alt ?? "" : ""} draggable={false} className={`w-full select-none object-cover ${detail ? "aspect-[800/430]" : "aspect-[5/3]"}`} />
                  </div>
        {detail ? (
          <div className="flex flex-col items-center px-5 pb-8 pt-5 text-center">
            <h3 className="font-display text-sm font-bold uppercase sm:text-lg md:text-[1.6rem]">{item.label}</h3>
            {item.intro && <p className="mx-auto mt-3 max-w-xl text-pretty text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">{item.intro}</p>}
            <div className="mt-5 flex w-full items-center justify-center gap-5 md:gap-8">
              <div className="flex shrink-0 flex-col items-center gap-2 text-[0.7rem] font-bold uppercase leading-tight md:text-sm">
                <GraduationCap className="h-9 w-9 md:h-14 md:w-14" strokeWidth={1.4} aria-hidden />
                <span className="max-w-[7rem]">{uniLabel}</span>
              </div>
              <span className="h-16 w-px self-center bg-white/60 md:h-20" aria-hidden />
              {item.unis && item.unis.length > 0 ? (
                <ul className="list-disc space-y-1 ps-4 text-start text-xs md:text-base">{item.unis.map((u) => <li key={u}>{u}</li>)}</ul>
              ) : (
                <p className="max-w-[12rem] text-start text-xs italic text-gold-300/90 md:text-sm">{uniPending}</p>
              )}
            </div>
            {item.ask && (
              <LLink
                to={`${R.contact}?service=studyAbroad`}
                state={{ message: item.ask.message }}
                tabIndex={isCenter ? 0 : -1}
                onClick={(e) => { if (justDragged.current || !isCenter) e.preventDefault(); }}
                className="cta mt-6 inline-flex min-h-11 items-center gap-3 rounded-lg border border-brand-red-dark bg-brand-red px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-brand-red-dark"
              >
                {item.ask.label}
                <span aria-hidden className="cta-orb grid h-6 w-6 place-items-center rounded-full border border-current"><ChevronRight className="rtl-flip h-3.5 w-3.5" /></span>
              </LLink>
            )}
          </div>
        ) : (
        <div className="flex flex-col items-center p-5 text-center">
          <h3 className="text-base font-bold uppercase md:text-lg">{item.label}</h3>
          <p className="mt-2 min-h-[2.75rem] text-sm text-gold-300/90 md:text-[0.95rem]">{item.text}</p>
          <LLink
            to={R.contact}
            tabIndex={isCenter ? 0 : -1}
            onClick={(e) => {
              if (justDragged.current) { e.preventDefault(); return; }
              if (!isCenter) { e.preventDefault(); go(v - Math.round(posRef.current)); }
            }}
            className="cta mt-4 inline-flex min-h-11 items-center gap-3 rounded-lg border border-brand-red-dark bg-brand-red px-5 py-2.5 font-display text-sm font-bold text-white hover:bg-brand-red-dark"
          >
            {t.buttons.enquire}
            <span aria-hidden className="cta-orb grid h-6 w-6 place-items-center rounded-full border border-current"><ChevronRight className="rtl-flip h-3.5 w-3.5" /></span>
          </LLink>
        </div>
        )}
      </article>,
    );
  }

  const stageH = Math.max(training ? Math.round(cardW * 0.69 + 200) : detail ? Math.round(cardW * 0.54 + 190) : Math.round(cardW * 0.6 + 250), cardH + 24);
  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={title}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); resumeAt.current = performance.now() + 1500; }}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => { setHover(false); resumeAt.current = performance.now() + 1500; }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(dir); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-dir); }
      }}
      className="relative"
    >
      <div
        ref={stage}
        className={`dest-stage relative w-full overflow-hidden ${dragging ? "is-dragging" : ""}`}
        style={{ height: stageH }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>{cards}</div>
        {/* soft edge fades so cards slide in and out of the dark */}
        <div className="pointer-events-none absolute inset-y-0 start-0 w-[10%] bg-gradient-to-r from-white to-transparent rtl:bg-gradient-to-l" />
        <div className="pointer-events-none absolute inset-y-0 end-0 w-[10%] bg-gradient-to-l from-white to-transparent rtl:bg-gradient-to-r" />
      </div>

      <button type="button" onClick={() => go(-1)} aria-label={t.carousel.prev}
        className="absolute start-0 top-1/2 z-[200] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold-500 bg-white text-gold-600 shadow-md transition hover:scale-110 hover:bg-gold-400 hover:text-navy-900 sm:start-2">
        <ChevronLeft className="rtl-flip h-5 w-5" aria-hidden />
      </button>
      <button type="button" onClick={() => go(1)} aria-label={t.carousel.next}
        className="absolute end-0 top-1/2 z-[200] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold-500 bg-white text-gold-600 shadow-md transition hover:scale-110 hover:bg-gold-400 hover:text-navy-900 sm:end-2">
        <ChevronRight className="rtl-flip h-5 w-5" aria-hidden />
      </button>

      <div className="mt-2 flex items-center justify-center gap-2">
        {items.map((it, i) => (
          <button key={it.key} type="button" onClick={() => go(mod(i - active + n + Math.floor(n / 2), n) - Math.floor(n / 2))}
            aria-label={`${it.label}`} aria-current={i === active || undefined}
            className="group grid h-11 w-11 place-items-center">
            <span className={`block h-2.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-gold-500" : "w-2.5 bg-navy-900/30 group-hover:bg-navy-900/60"}`} />
          </button>
        ))}
        {!reduce && (
          <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}
            aria-label={paused ? t.carousel.play : t.carousel.pause}
            className="ms-3 grid h-11 w-11 place-items-center rounded-full border border-navy-900/25 text-navy-900 hover:bg-navy-900 hover:text-gold-400">
            {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live={paused || hover ? "polite" : "off"}>{items[active].label}</p>

      {variant === "home" && <div className="mt-6 text-center"><CTA to={R.destinations} variant="goldOutline" icon={false}>{t.buttons.viewAll}</CTA></div>}
    </div>
  );
}
