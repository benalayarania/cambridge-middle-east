import { useId } from "react";

/** The gold swoosh that closes the bottom of the Figma cards (decorative). */
export function GoldWave({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}a`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C4A25C" />
          <stop offset=".45" stopColor="#EAD9AD" />
          <stop offset=".75" stopColor="#D9BF82" />
          <stop offset="1" stopColor="#B8964F" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#A8863F" />
          <stop offset=".5" stopColor="#D9BF82" />
          <stop offset="1" stopColor="#A8863F" />
        </linearGradient>
      </defs>
      <path d="M0 30 C70 6 130 4 200 30 S330 50 400 18 V80 H0 Z" fill={`url(#${id}a)`} />
      <path d="M0 46 C80 22 150 28 215 50 S340 66 400 40 V80 H0 Z" fill={`url(#${id}b)`} opacity=".85" />
      <path d="M0 62 C90 44 160 52 230 68 S350 76 400 60 V80 H0 Z" fill="#EAD9AD" opacity=".6" />
    </svg>
  );
}
