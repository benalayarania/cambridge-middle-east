import { Fragment, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent } from "react";
import { useInView } from "../lib/hooks";
import { LLink } from "./ui";

/** A word or short phrase that gets a gold frame which draws itself on hover / focus (and on tap or when scrolled into view on touch screens). */
export function FrameWord({ children, className = "", tight = false }: { children: ReactNode; className?: string; tight?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, "0px 0px -15% 0px");
  const [touched, setTouched] = useState(false);
  const timer = useRef<number>(0);
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    setTouched(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTouched(false), 1600);
  };
  return (
    <span ref={ref} onPointerDown={onDown} data-seen={seen || undefined} className={`frame-host inline-block ${tight ? "frame-tight" : ""} ${touched ? "is-touched" : ""} ${className}`}>
      <span className="frame-inner">{children}</span>
      <svg className="frame-svg" aria-hidden focusable="false"><rect className="frame-rect" pathLength={1} rx="10" ry="10" /></svg>
    </span>
  );
}

/** Splits text into words that rise in one after another (word level, so Arabic letters stay joined). */
export function SplitWords({ text, delay = 0, step = 85 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word" style={{ "--d": delay + i * step } as CSSProperties}>{w}</span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Link card with a subtle 3D tilt that follows the pointer (fine pointers only; no tilt for touch or reduced motion). */
export function TiltCard({ to, className = "", children }: { to: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.classList.add("is-live");
    el.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("is-live");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <LLink to={to} ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt gold-frame ${className}`}>
      {children}
    </LLink>
  );
}
