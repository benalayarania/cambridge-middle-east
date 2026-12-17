import { useEffect, useId, useRef } from "react";
import { img } from "../lib/images";
import { useLang } from "../lib/i18n";
import { usePrefersReducedMotion } from "../lib/hooks";

// One long curved route with a loop, in a 1000 x 300 box.
const ROUTE = "M 8 262 C 110 262 190 205 262 150 C 330 98 400 72 450 108 C 500 146 462 214 398 196 C 336 178 360 98 450 70 C 560 36 640 92 740 74 C 840 56 900 28 992 22";
const NOSE_DEG = -14; // the paper plane artwork points up-right
const FLIGHT_MS = 9500;
const PAUSE_MS = 9000; // the plane rests at the end of its route (as in the design) before flying again

/** A paper plane that flies a curved route; its dashed trail draws itself behind it, then the flight repeats. */
export function FlyingPlane({ className = "" }: { className?: string }) {
  const { isRtl } = useLang();
  const reduce = usePrefersReducedMotion();
  const uid = useId().replace(/:/g, "");
  const route = useRef<SVGPathElement>(null);
  const maskPath = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = route.current, mask = maskPath.current, tr = trail.current, pl = plane.current;
    if (!path || !mask || !tr || !pl) return;
    const L = path.getTotalLength();
    mask.style.strokeDasharray = `${L}`;
    const place = (s: number, t: number, trailOpacity: number, planeOpacity: number) => {
      const at = s * L;
      const p = path.getPointAtLength(at);
      const q = path.getPointAtLength(Math.min(L, at + 3));
      const back = path.getPointAtLength(Math.max(0, at - 3));
      const dirAngle = (Math.atan2(q.y - back.y, q.x - back.x) * 180) / Math.PI;
      const bank = Math.sin(t / 650) * 5; // gentle banking
      const bob = Math.sin(t / 430) * 4; // gentle floating
      pl.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y + bob).toFixed(1)}) rotate(${(dirAngle - NOSE_DEG + bank).toFixed(1)})`);
      pl.style.opacity = `${planeOpacity}`;
      mask.style.strokeDashoffset = `${(L * (1 - s)).toFixed(1)}`;
      tr.style.opacity = `${trailOpacity}`;
    };
    if (reduce) { place(0.72, 0, 0.85, 1); return; }
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const t = now - t0;
      const e = t % (FLIGHT_MS + PAUSE_MS);
      const p = Math.min(e / FLIGHT_MS, 1);
      const s = p * 0.8 + p * p * (3 - 2 * p) * 0.2; // mostly constant speed, softly eased at both ends
      const fadeIn = Math.min(1, p / 0.05);
      const toEnd = FLIGHT_MS + PAUSE_MS - e; // ms left in this cycle
      const fadeOut = toEnd < 700 ? Math.max(0, toEnd / 700) : 1;
      place(s, t, fadeOut, fadeIn * fadeOut);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onVis = () => { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", onVis); };
  }, [reduce]);

  return (
    <svg viewBox="0 0 1000 300" aria-hidden focusable="false" className={`pointer-events-none block w-full overflow-visible ${className}`}>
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
          <path ref={trail} d={ROUTE} fill="none" stroke={`url(#g${uid})`} strokeWidth="4.2" strokeLinecap="round" strokeDasharray="0.1 13" />
        </g>
        <g ref={plane} style={{ opacity: 0 }}>
          <image href={img.plane} x="-78" y="-44" width="156" height="88" style={{ filter: "drop-shadow(0 10px 8px rgba(0,18,47,.28))" }} />
        </g>
      </g>
    </svg>
  );
}
