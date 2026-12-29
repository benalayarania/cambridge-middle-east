import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, GraduationCap, MessageCircle, RotateCcw, Send, Trash2, X } from "lucide-react";
import { useLang } from "../../lib/i18n";
import { siteConfig } from "../../lib/siteConfig";
import { ask, ChatError, type Msg } from "./api";
import { chatText, type ChatLang } from "./strings";
import { Markdown } from "./Markdown";

const STORE = "cme-chat-v1";
// site language the stored conversation belongs to: switching EN <-> AR starts a fresh chat
const LANG_STORE = "cme-chat-lang";
const MAX = 1000;

function storedLang(): string | null {
  try { return sessionStorage.getItem(LANG_STORE); } catch { return null; }
}
function saveLang(l: string) { try { sessionStorage.setItem(LANG_STORE, l); } catch { /* storage unavailable */ } }
const uid = () => crypto.randomUUID?.() ?? String(Date.now() + Math.random());

function load(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORE);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-40) : [];
  } catch { return []; }
}
function save(m: Msg[]) { try { sessionStorage.setItem(STORE, JSON.stringify(m.slice(-40))); } catch { /* storage unavailable */ } }

const plain = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, u) => (/^(\/|mailto:|tel:)/.test(u) ? t : `${t} (${u})`));

function Avatar({ small }: { small?: boolean }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full border border-gold-400 bg-navy-900 text-gold-400 ${small ? "h-8 w-8" : "h-10 w-10"}`}>
      <GraduationCap className={small ? "h-4 w-4" : "h-5 w-5"} />
    </span>
  );
}

function Typing({ label }: { label: string }) {
  return (
    <div className="flex items-end gap-2" role="status" aria-label={label}>
      <Avatar small />
      <div className="rounded-2xl rounded-es-sm border border-gold-300 bg-cream px-4 py-3">
        <span className="flex gap-1" aria-hidden="true">
          {[0, 150, 300].map((d) => (
            <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-navy-800/70 motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />
          ))}
        </span>
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const { lang: siteLang } = useLang();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  // a conversation saved under the other site language is not restored
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    const prev = storedLang();
    return prev && prev !== siteLang ? [] : load();
  });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const restoreFocus = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const winRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // the window labels follow the site language; each reply follows the language the visitor writes in
  const chrome: ChatLang = siteLang === "ar" ? "ar" : "en";
  const T = chatText[chrome];
  const rtl = chrome === "ar";
  const locale = chrome === "ar" ? "ar" : "en-GB";

  useEffect(() => save(msgs), [msgs]);

  // switching the site language (EN <-> AR) clears the chat automatically
  const langRef = useRef(siteLang);
  useEffect(() => {
    saveLang(siteLang);
    if (langRef.current === siteLang) return;
    langRef.current = siteLang;
    abortRef.current?.abort();
    setBusy(false);
    setMsgs([]);
    setInput("");
    setNote("");
  }, [siteLang]);

  // open / close with a short animation (mount first, then flip the state on the next frame)
  const show = useCallback(() => {
    setMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  }, []);
  const hide = useCallback((focusLauncher = true) => {
    setOpen(false);
    window.setTimeout(() => setMounted(false), 220);
    restoreFocus.current = focusLauncher;
  }, []);

  // the launcher is only on screen while the window is closed, so focus goes back to it after the re-render
  useEffect(() => {
    if (!open && restoreFocus.current) { restoreFocus.current = false; launcherRef.current?.focus(); }
  }, [open]);

  useEffect(() => { if (open) taRef.current?.focus({ preventScroll: true }); }, [open]);

  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    const lastMsg = msgs[msgs.length - 1];
    // a new answer is shown from its first line (long answers are read top-down); everything else follows the bottom
    const node = lastMsg?.role === "assistant" && !busy ? el.querySelector<HTMLElement>(`[data-mid="${lastMsg.id}"]`) : null;
    if (node) el.scrollTo({ top: Math.max(0, node.offsetTop - 12), behavior });
    else el.scrollTo({ top: el.scrollHeight, behavior });
  }, [msgs, busy, open]);

  // keep the textarea height tidy
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 120)}px`;
  }, [input, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(async (text: string, base?: Msg[]) => {
    const q = text.trim();
    if (!q || busy) return;
    const history = base ?? msgs;
    const next = [...history, { id: uid(), role: "user" as const, content: q.slice(0, MAX), at: Date.now() }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    setNote("");
    const ctl = new AbortController();
    abortRef.current = ctl;
    try {
      const reply = await ask(next, siteLang, ctl.signal);
      if (ctl.signal.aborted) return; // chat was cleared (or the language switched) while waiting
      setMsgs((m) => [...m, reply]);
    } catch (e) {
      if ((e as Error).name === "AbortError" || ctl.signal.aborted) return;
      const kind = e instanceof ChatError ? e.kind : "generic";
      const text = kind === "network" ? T.errNetwork : kind === "rate" ? T.errRate : kind === "long" ? T.errLong : T.errGeneric;
      setMsgs((m) => [...m, { id: uid(), role: "assistant", content: text, at: Date.now(), error: true }]);
    } finally {
      setBusy(false);
    }
  }, [busy, msgs, siteLang, T]);

  const retry = () => {
    const base = msgs.filter((m, i) => !(m.error && i === msgs.length - 1));
    const lastUser = [...base].reverse().find((m) => m.role === "user");
    if (!lastUser) return;
    const without = base.slice(0, base.lastIndexOf(lastUser));
    send(lastUser.content, without);
  };

  const clear = () => {
    abortRef.current?.abort();
    setBusy(false);
    setMsgs([]);
    setInput("");
    setNote(T.clearDone);
    taRef.current?.focus();
  };

  const copy = async (m: Msg) => {
    try { await navigator.clipboard.writeText(plain(m.content)); } catch {
      const ta = document.createElement("textarea");
      ta.value = plain(m.content); document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(m.id);
    window.setTimeout(() => setCopied((c) => (c === m.id ? null : c)), 1600);
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input); };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(input); }
  };

  // Esc closes, Tab stays inside the window (it is a full-screen dialog on phones)
  const onWinKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") { e.stopPropagation(); hide(); return; }
    if (e.key !== "Tab") return;
    const f = winRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])');
    if (!f?.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  };

  const lastIdx = msgs.length - 1;
  const lastIsError = !!msgs[lastIdx]?.error;
  const showSuggestions = !busy && !lastIsError;
  const chips = msgs.length === 0 ? T.suggestions : msgs[lastIdx]?.role === "assistant" ? msgs[lastIdx].suggestions ?? [] : [];

  return (
    <>
      {!(mounted && open) && (
        <button
          ref={launcherRef}
          type="button"
          onClick={show}
          aria-label={T.open}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex h-14 items-center gap-2 rounded-full border border-gold-400 bg-navy-900 px-4 text-white shadow-xl transition hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 max-md:w-14 max-md:justify-center max-md:px-0"
        >
          <MessageCircle className="h-6 w-6 text-gold-400" aria-hidden="true" />
          <span className="hidden text-sm font-semibold md:inline">{T.title}</span>
        </button>
      )}

      {mounted && (
        <div
          ref={winRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          dir={rtl ? "rtl" : "ltr"}
          lang={chrome}
          onKeyDown={onWinKey}
          data-testid="chat-window"
          className={`fixed z-50 flex flex-col overflow-hidden border border-gold-300 bg-white text-navy-900 shadow-2xl transition duration-200 ease-out motion-reduce:transition-none max-sm:inset-0 max-sm:h-[100dvh] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] sm:h-[min(36rem,calc(100dvh-2.5rem))] sm:w-[24rem] sm:origin-bottom-right sm:rounded-2xl ${open ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"}`}
        >
          <header className="flex items-center gap-3 bg-navy-900 px-4 py-3 text-white pt-[max(0.75rem,env(safe-area-inset-top))]">
            <Avatar />
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="font-display truncate text-base font-bold leading-tight">{T.title}</h2>
              <p className="flex items-center gap-1.5 text-xs text-gold-300"><span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />{T.status}</p>
            </div>
            <button type="button" onClick={clear} disabled={!msgs.length} aria-label={T.clear} title={T.clear} className="grid h-9 w-9 place-items-center rounded-full text-gold-300 hover:bg-white/10 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-gold-400">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => hide()} aria-label={T.close} title={T.close} className="grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-400">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} role="log" aria-live="polite" aria-relevant="additions" className="relative flex-1 space-y-3 overflow-y-auto bg-cream/60 px-3 py-4">
            <div className="flex items-end gap-2">
              <Avatar small />
              <div className="max-w-[85%] rounded-2xl rounded-es-sm border border-gold-300 bg-cream px-3.5 py-2.5 text-sm leading-relaxed" dir="auto">{T.welcome}</div>
            </div>

            {msgs.map((m, i) => {
              const mine = m.role === "user";
              return (
                <div key={m.id} data-mid={m.id} className={`flex items-end gap-2 ${mine ? "flex-row-reverse" : ""}`}>
                  {!mine && <Avatar small />}
                  <div className={`max-w-[85%] ${mine ? "items-end" : ""}`}>
                    <div
                      dir="auto"
                      className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${mine ? "rounded-ee-sm bg-navy-800 text-white" : m.error ? "rounded-es-sm border border-red-300 bg-red-50 text-red-900" : "rounded-es-sm border border-gold-300 bg-cream"}`}
                    >
                      {mine ? <p className="whitespace-pre-wrap break-words">{m.content}</p> : <Markdown text={m.content} onNavigate={() => window.matchMedia("(max-width: 639px)").matches && hide(false)} />}
                    </div>

                    {!mine && !m.error && m.sources && m.sources.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                        <span className="text-navy-800/70">{T.sources}:</span>
                        {m.sources.map((s) => (
                          <Link key={s.url} to={s.url} onClick={() => window.matchMedia("(max-width: 639px)").matches && hide(false)} className="rounded-full border border-gold-400 bg-white px-2.5 py-0.5 font-semibold text-navy-800 hover:bg-gold-300/40 focus-visible:outline-2 focus-visible:outline-gold-500">
                            {s.title.length > 40 ? `${s.title.slice(0, 39)}…` : s.title}
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className={`mt-1 flex items-center gap-2 text-[11px] text-navy-800/60 ${mine ? "justify-end" : ""}`}>
                      <time dateTime={new Date(m.at).toISOString()}>{new Date(m.at).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })}</time>
                      {!mine && !m.error && (
                        <button type="button" onClick={() => copy(m)} aria-label={copied === m.id ? T.copied : T.copy} className="inline-flex items-center gap-1 rounded px-1 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-gold-500">
                          {copied === m.id ? <Check className="h-3 w-3" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                          <span>{copied === m.id ? T.copied : T.copy}</span>
                        </button>
                      )}
                      {m.error && i === lastIdx && (
                        <button type="button" onClick={retry} className="inline-flex items-center gap-1 rounded px-1 font-semibold text-brand-red focus-visible:outline-2 focus-visible:outline-gold-500">
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />{T.retry}
                        </button>
                      )}
                    </div>
                    {m.error && i === lastIdx && (
                      <div className="mt-1 text-xs">
                        <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-red underline">{T.whatsapp}</a>
                        <span className="mx-1.5 text-navy-800/50">·</span>
                        <Link to={siteLang === "ar" ? "/ar/contact" : "/contact"} className="font-semibold text-brand-red underline">{T.contactUs}</Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {busy && <Typing label={T.typing} />}

            {showSuggestions && chips.length > 0 && (
              <div className="pt-1" aria-label={T.suggestionsTitle}>
                {msgs.length === 0 && <p className="mb-2 text-xs font-semibold text-navy-800/70">{T.suggestionsTitle}</p>}
                <div className="flex flex-wrap gap-2">
                  {chips.map((s) => (
                    <button key={s} type="button" dir="auto" onClick={() => send(s)} className="rounded-full border border-gold-400 bg-white px-3 py-1.5 text-start text-xs font-semibold text-navy-800 transition hover:border-brand-red hover:text-brand-red focus-visible:outline-2 focus-visible:outline-gold-500">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p className="sr-only" role="status">{note}</p>
          </div>

          <form onSubmit={onSubmit} className="border-t border-gold-300 bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5">
            <div className="flex items-end gap-2">
              <label htmlFor={`${titleId}-q`} className="sr-only">{T.placeholder}</label>
              <textarea
                id={`${titleId}-q`}
                ref={taRef}
                dir="auto"
                rows={1}
                value={input}
                maxLength={MAX}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder={T.placeholder}
                className="max-h-[120px] min-h-[44px] flex-1 resize-none rounded-xl border border-navy-800/25 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-navy-800/50 focus:border-gold-500 focus:ring-2 focus:ring-gold-300"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label={T.send} title={T.send} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-red text-white transition hover:bg-navy-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500">
                <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 flex justify-between gap-2 text-[11px] leading-snug text-navy-800/60">
              <span>{T.disclaimer}</span>
              {input.length > MAX - 150 && <span className="shrink-0 tabular-nums">{MAX - input.length} {T.chars}</span>}
            </p>
          </form>
        </div>
      )}
    </>
  );
}
