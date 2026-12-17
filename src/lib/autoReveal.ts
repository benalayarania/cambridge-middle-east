/**
 * Scroll-reveal for every page without touching each component:
 * headings, cards and photos that start below the fold are tagged `.rv` (hidden) and get `.is-in` when they scroll into view.
 * Anything already on screen is left alone, so nothing flashes, and nothing is ever hidden without JS.
 */
const SELECTOR = "main h2, main h3.reveal-me, main .gold-frame, main figure, main .reveal-me, main li.gold-frame, main details";

export function startAutoReveal(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          io.unobserve(el);
          // once revealed, hand the element back to its normal styles (hover lifts etc.)
          const delay = parseInt(el.style.getPropertyValue("--rv-delay") || "0", 10);
          window.setTimeout(() => { el.classList.remove("rv", "is-in"); el.style.removeProperty("--rv-delay"); }, 1100 + delay);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  const tagged = new WeakSet<Element>();
  const scan = () => {
    const vh = window.innerHeight;
    const batch = new Map<Element, number>();
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (tagged.has(el) || el.closest("[data-no-reveal]") || el.classList.contains("tilt")) return;
      tagged.add(el);
      // children of an element that is already being revealed move with it
      const parentTagged = el.parentElement?.closest(".rv");
      if (parentTagged) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) return; // already visible on arrival
      const idx = batch.get(el.parentElement!) ?? 0;
      batch.set(el.parentElement!, idx + 1);
      el.style.setProperty("--rv-delay", `${Math.min(idx, 5) * 90}ms`);
      el.classList.add("rv");
      io.observe(el);
    });
  };
  scan();
  const mo = new MutationObserver(() => scan());
  mo.observe(root, { childList: true, subtree: true });
  return () => { mo.disconnect(); io.disconnect(); };
}
