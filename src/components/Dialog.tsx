import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLang } from "../lib/i18n";

/** Accessible modal built on the native <dialog> element (focus trap + Esc handled by the browser). */
export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      className="m-auto w-[min(92vw,44rem)] overflow-hidden rounded-3xl border-2 border-gold-400 bg-white p-0 shadow-2xl backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="relative">
          <button type="button" onClick={onClose} aria-label={t.services.overlayClose} className="absolute end-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy-900 shadow hover:bg-brand-red hover:text-white">
            <X className="h-5 w-5" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
