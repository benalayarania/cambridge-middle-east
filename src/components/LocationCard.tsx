import { ArrowUpRight, MapPin } from "lucide-react";
import { useLang } from "../lib/i18n";
import { siteConfig } from "../lib/siteConfig";

/** The office address as a link to the exact Google Maps location (opens the Maps app on phones, a new tab on desktop). */
export function LocationCard({ variant = "card" }: { variant?: "card" | "inline" }) {
  const { t } = useLang();
  const f = t.footer;
  if (variant === "inline") {
    return (
      <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${f.address}, ${f.mapsOpen}`} className="loc-link group inline-flex min-h-11 items-center gap-3 text-white/90 hover:text-gold-300">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-400/70 text-gold-400">
          <span className="ping-ring absolute inset-0 rounded-full border border-gold-400/70" aria-hidden />
          <MapPin className="loc-pin h-4 w-4" aria-hidden />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-semibold">{f.address}</span>
          <span className="flex items-center gap-1 text-xs text-gold-400">{f.mapsOpen}<ArrowUpRight className="rtl-flip h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
        </span>
      </a>
    );
  }
  return (
    <a
      href={siteConfig.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${f.mapsLabel}: ${f.address}. ${f.mapsOpen}`}
      className="loc-link group relative block overflow-hidden rounded-2xl border border-gold-400/70 bg-navy-900 text-white shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
    >
      {/* illustrative map-style preview (not a real map): the real location opens in Google Maps */}
      <svg aria-hidden viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-60 transition-transform duration-1000 group-hover:scale-110">
        <defs>
          <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#d9bf82" strokeOpacity=".16" /></pattern>
          <radialGradient id="mapglow" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#d9bf82" stopOpacity=".45" /><stop offset="1" stopColor="#d9bf82" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="400" height="170" fill="#0a2a5e" />
        <rect width="400" height="170" fill="url(#mapgrid)" />
        <path d="M-10 120 C80 90 120 140 210 100 S330 60 410 90" fill="none" stroke="#d9bf82" strokeOpacity=".4" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 -10 C90 50 70 100 110 180" fill="none" stroke="#d9bf82" strokeOpacity=".25" strokeWidth="4" />
        <path d="M290 -10 C270 40 300 110 270 180" fill="none" stroke="#d9bf82" strokeOpacity=".25" strokeWidth="4" />
        <circle cx="200" cy="82" r="90" fill="url(#mapglow)" />
      </svg>
      <div className="relative flex items-center gap-4 p-5">
        <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900 shadow-[0_0_0_6px_rgba(217,191,130,.25)]">
          <span className="ping-ring absolute inset-0 rounded-full border-2 border-gold-400" aria-hidden />
          <MapPin className="loc-pin h-6 w-6" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wider text-gold-400">{f.mapsLabel}</span>
          <span className="mt-0.5 block text-lg font-extrabold">{f.address}</span>
          <span className="mt-1 block text-sm text-white/80">{f.mapsHint}</span>
        </span>
      </div>
      <div className="relative flex items-center justify-between gap-3 border-t border-gold-400/40 bg-navy-950/60 px-5 py-3 text-sm font-bold text-gold-300 backdrop-blur">
        <span>{f.mapsOpen}</span>
        <ArrowUpRight className="rtl-flip h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
      </div>
    </a>
  );
}
