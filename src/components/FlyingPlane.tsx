import { useEffect, useId, useRef } from "react";
import { img } from "../lib/images";
import { useLang } from "../lib/i18n";
import { usePrefersReducedMotion } from "../lib/hooks";

// One long curved route with a loop, in a 1000 x 300 box.
const ROUTE = "M 8 262 C 110 262 190 205 262 150 C 330 98 400 72 450 108 C 500 146 462 214 398 196 C 336 178 360 98 450 70 C 560 36 640 92 740 74 C 840 56 900 28 992 22";
const NOSE_DEG = -14; // the paper plane artwork points up-right
const FLIGHT_MS = 7500;
// The first part of the route runs under the headline text, so the flight begins just after it.
const START = 0.17;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); // cubic in-out

/**
 * The paper plane flies its curved route when it scrolls into view (and again each time it comes back into view), with its dotted trail drawing behind it.
 * It then settles at the end of the route (as in the design) and keeps floating there with a slow bob and a slight tilt,
 * done in CSS (transform only, no JavaScript loop), so it never jumps, restarts or costs CPU.
 */
export function FlyingPlane({ className = "" }: { className?: string }) {
  const { isRtl } = useLang();
  const reduce = usePrefersReducedMotion();
  const uid = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const route = useRef<SVGPathElement>(null);
  const maskPath = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const float = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = svg.current, path = route.current, mask = maskPath.current, tr = trail.current, pl = plane.current, fl = float.current;
    if (!el || !path || !mask || !tr || !pl || !fl) return;
    const L = path.getTotalLength();
    mask.style.strokeDasharray = `${L}`;
    const place = (s: number, bankBob: number, t: number) => {
      const at = s * L;
      const p = path.getPointAtLength(at);
      const q = path.getPointAtLength(Math.min(L, at + 3));
      const back = path.getPointAtLength(Math.max(0, at - 3));
      const dirAngle = (Math.atan2(q.y - back.y, q.x - back.x) * 180) / Math.PI;
      const bank = Math.sin(t / 700) * 4 * bankBob;
      const bob = Math.sin(t / 480) * 3 * bankBob;
      pl.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y + bob).toFixed(1)}) rotate(${(dirAngle - NOSE_DEG + bank).toFixed(1)})`);
      mask.style.strokeDashoffset = `${(L * (1 - s)).toFixed(1)}`;
    };
    const settle = () => {
      place(1, 0, 0);
      pl.style.opacity = "1";
      tr.style.opacity = ".6";
      fl.classList.add("plane-float");
    };
    if (reduce || typeof IntersectionObserver === "undefined") { settle(); return; }

    let raf = 0;
    let state: "idle" | "flying" | "done" = "idle";
    const rewind = () => { // ready for the next time the section scrolls into view
      place(START, 0, 0);
      pl.style.opacity = "0";
      tr.style.opacity = "0";
      fl.classList.remove("plane-float");
      state = "idle";
    };
    const fly = () => {
      state = "flying";
      const t0 = performance.now();
      const loop = (now: number) => {
        const t = now - t0;
        const p = Math.min(t / FLIGHT_MS, 1);
        const s = START + (1 - START) * (ease(p) * 0.35 + p * 0.65); // softly eased at both ends, steady in the middle
        place(s, Math.sin(Math.PI * p), t);
        pl.style.opacity = `${Math.min(1, p / 0.06)}`;
        tr.style.opacity = `${Math.min(0.6, p / 0.1)}`;
        if (p < 1) raf = requestAnimationFrame(loop);
        else { settle(); state = "done"; }
      };
      raf = requestAnimationFrame(loop);
    };
    rewind();
    // Flies whenever the section scrolls into view; once it has fully left the screen it is re-armed, so the flight can be seen again.
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting && e.intersectionRatio >= 0.35 && state === "idle") fly();
        else if (!e.isIntersecting && state !== "idle") { cancelAnimationFrame(raf); rewind(); }
      }
    }, { threshold: [0, 0.35] });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduce]);

  return (
    <svg ref={svg} viewBox="0 0 1000 300" aria-hidden focusable="false" className={`pointer-events-none block w-full overflow-visible ${className}`}>
      <defs>
        <mask id={`m${uid}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="1040" height="340">
          <path ref={maskPath} d={ROUTE} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeDashoffset="99999" />
        </mask>
        <linearGradient id={`g${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#a8863f" stopOpacity=".25" />
          <stop offset=".6" stopColor="#0a2a5e" />
          <stop offset="1" stopColor="#a90d1a" />
        </linearGradient>
      </defs>
      <g transform={isRtl ? "translate(1000 0) scale(-1 1)" : undefined}>
        <path ref={route} d={ROUTE} fill="none" stroke="none" />
        <g mask={`url(#m${uid})`}>
          <path ref={trail} d={ROUTE} fill="none" stroke={`url(#g${uid})`} strokeWidth="3.6" strokeLinecap="round" strokeDasharray="0.1 13" style={{ opacity: 0 }} />
        </g>
        <g ref={plane} style={{ opacity: 0 }}>
          <g ref={float}>
            <image href={img.plane} className="plane-img" style={{ filter: "drop-shadow(0 8px 6px rgba(0,18,47,.24))" }} />
          </g>
        </g>
      </g>
    </svg>
  );
}
