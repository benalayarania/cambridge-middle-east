import { useEffect, useId, useRef, type CSSProperties } from "react";

/**
 * A quiet decorative layer behind a section's content: tiny drifting particles, soft light, floating circles/rings.
 * - purely decorative (aria-hidden, pointer-events none, behind the content, clipped to the section)
 * - transform + opacity only; elements are paused while the section is off screen
 * - on browsers with scroll-driven animations (Chrome / Edge) the shapes also drift slightly while scrolling (CSS only, no scroll listener)
 * - switched off by prefers-reduced-motion and reduced on small / low-power devices (see index.css)
 */
export type AmbientKind = "dust" | "glow" | "orbs" | "rings";
const KINDS: AmbientKind[] = ["glow", "dust", "orbs", "rings"];

type V = Record<string, string>;
const dust = (x: string, y: string, s: number, d: number, delay: number, par: number, extra = ""): V => ({ cls: `amb-dust ${extra}`, "--x": x, "--y": y, "--s": `${s}px`, "--d": `${d}s`, "--delay": `${delay}s`, "--par": `${par}px` });
const glow = (x: string, y: string, s: number, d: number, delay: number, par: number, tone: "a" | "b" = "a"): V => ({ cls: `amb-glow amb-glow-${tone}`, "--x": x, "--y": y, "--s": `${s}px`, "--d": `${d}s`, "--delay": `${delay}s`, "--par": `${par}px` });
const orb = (x: string, y: string, s: number, d: number, delay: number, par: number, extra = ""): V => ({ cls: `amb-orb ${extra}`, "--x": x, "--y": y, "--s": `${s}px`, "--d": `${d}s`, "--delay": `${delay}s`, "--par": `${par}px` });
const ring = (x: string, y: string, s: number, d: number, delay: number, par: number, extra = ""): V => ({ cls: `amb-ring ${extra}`, "--x": x, "--y": y, "--s": `${s}px`, "--d": `${d}s`, "--delay": `${delay}s`, "--par": `${par}px` });

const SHAPES: Record<AmbientKind, V[]> = {
  glow: [glow("4%", "8%", 460, 22, 0, -50), glow("66%", "46%", 380, 28, -9, 40, "b"), dust("20%", "70%", 3, 34, -4, -30), dust("52%", "82%", 2, 40, -16, -20, "amb-md"), dust("84%", "76%", 3, 36, -22, -36, "amb-md")],
  dust: [dust("8%", "78%", 3, 30, -2, -34), dust("18%", "58%", 2, 38, -14, -22, "amb-md"), dust("33%", "86%", 4, 34, -8, -40), dust("47%", "66%", 2, 42, -25, -26, "amb-md"), dust("62%", "84%", 3, 32, -11, -36), dust("76%", "60%", 2, 40, -19, -24, "amb-md"), dust("90%", "80%", 3, 36, -5, -38), glow("78%", "6%", 340, 26, -6, 36)],
  orbs: [orb("-3%", "18%", 220, 34, 0, -46), orb("88%", "52%", 150, 30, -12, 38, "amb-md"), orb("40%", "88%", 90, 26, -7, -30, "amb-md"), dust("26%", "72%", 3, 36, -9, -28), dust("70%", "78%", 2, 38, -20, -24, "amb-md")],
  rings: [ring("90%", "10%", 260, 40, 0, -44), ring("-4%", "62%", 180, 36, -14, 36, "amb-md"), orb("72%", "70%", 70, 28, -5, -32, "amb-md"), dust("34%", "80%", 3, 34, -10, -30), glow("30%", "-8%", 360, 30, -8, 30)],
};

function hash(s: string) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

export function Ambient({ tone = "light", kind }: { tone?: "light" | "navy"; kind?: AmbientKind }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const chosen = kind ?? KINDS[hash(id) % KINDS.length];

  // animate only while the section is on (or near) the screen
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.setAttribute("data-live", ""); else el.removeAttribute("data-live"); }, { rootMargin: "120px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="amb" data-tone={tone} aria-hidden>
      {SHAPES[chosen].map(({ cls, ...vars }, i) => (
        <span key={i} className="amb-item" style={vars as CSSProperties}>
          <span className={cls} />
        </span>
      ))}
    </div>
  );
}
