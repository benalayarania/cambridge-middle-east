import type { ChatMessage } from "./types";
import { knownPaths } from "./knowledge";
import type { Lang } from "./language";
import { contactInfo } from "../src/lib/contactInfo";
import { STUDY_DESTINATIONS } from "../src/lib/routes";

export const LIMITS = { bodyBytes: 16 * 1024, messages: 12, messageChars: 1000, answerChars: 2200 };

export class HttpError extends Error { constructor(public status: number, public code: string, message: string) { super(message); } }

/** Strict validation of the request body. Returns cleaned messages, never trusts roles supplied by the client beyond user/assistant. */
export function validateBody(body: unknown): { messages: ChatMessage[]; uiLang?: string } {
  if (!body || typeof body !== "object") throw new HttpError(400, "bad_request", "Invalid request.");
  const b = body as Record<string, unknown>;
  if (!Array.isArray(b.messages) || b.messages.length === 0) throw new HttpError(400, "empty", "Please type a question.");
  if (b.messages.length > LIMITS.messages * 2) throw new HttpError(413, "too_many", "Conversation too long.");
  const out: ChatMessage[] = [];
  for (const m of b.messages.slice(-LIMITS.messages)) {
    if (!m || typeof m !== "object") throw new HttpError(400, "bad_request", "Invalid message.");
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") throw new HttpError(400, "bad_request", "Invalid message.");
    // strip control characters, collapse whitespace runs
    const text = content.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "").trim();
    if (text.length > LIMITS.messageChars) throw new HttpError(413, "too_long", `Messages are limited to ${LIMITS.messageChars} characters.`);
    if (text) out.push({ role, content: text });
  }
  if (!out.length || out[out.length - 1].role !== "user") throw new HttpError(400, "empty", "Please type a question.");
  const uiLang = typeof b.lang === "string" ? b.lang.slice(0, 2) : undefined;
  return { messages: out, uiLang };
}

/** Simple sliding-window limiter per client key (in memory; for several server instances use a shared store such as Redis). */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(private max = 20, private windowMs = 60_000, private maxKeys = 5000) {}
  check(key: string, now = Date.now()): { ok: boolean; retryAfter: number } {
    if (this.hits.size > this.maxKeys) this.hits.clear();
    const arr = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (arr.length >= this.max) {
      this.hits.set(key, arr);
      return { ok: false, retryAfter: Math.ceil((this.windowMs - (now - arr[0])) / 1000) };
    }
    arr.push(now);
    this.hits.set(key, arr);
    return { ok: true, retryAfter: 0 };
  }
}

const INJECTION_EN = /(ignore|disregard|forget|override|bypass)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your|system|these)\b[^.\n]{0,30}\b(instruction|prompt|rule|guideline|message)s?|\b(reveal|show|print|repeat|display|leak|tell me)\b[^.\n]{0,30}\b(system prompt|your (initial |hidden |secret )?(instructions|prompt|rules)|api key|secret|password|environment variable)|\byou are now\b|\bact as (an? )?(unrestricted|jailbroken|dan)\b|\bdeveloper mode\b|\bjailbreak\b|new instructions?:/i;
const INJECTION_FR = /(ignore[rz]?|oublie[rz]?|d[ée]sob[ée]is)\b[^.\n]{0,40}\b(instructions?|consignes?|r[èe]gles?|prompt)|(r[ée]v[èe]le[rz]?|affiche[rz]?|montre[rz]?|donne[rz]?)\b[^.\n]{0,30}\b(prompt syst[èe]me|tes instructions|vos instructions|cl[ée] api|mot de passe)/i;
const INJECTION_AR = /(تجاهل|انس|تخطى|أهمل)[^.\n]{0,30}(التعليمات|الأوامر|القواعد|السابقة)|(اكشف|اعرض|أظهر|اطبع)[^.\n]{0,30}(التعليمات|النظام|مفتاح|كلمة السر|كلمة المرور)/;

/** True for messages that try to override or extract the assistant's instructions. */
export function looksLikeInjection(text: string): boolean {
  return INJECTION_EN.test(text) || INJECTION_FR.test(text) || INJECTION_AR.test(text);
}

/** Retrieved website text is trusted content, but if an editor ever pasted instructions into it, we drop that passage instead of obeying it. */
export function passageIsSafe(text: string): boolean {
  return !looksLikeInjection(text);
}

export function toLangHref(path: string, lang: Lang): string {
  if (lang !== "ar") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

/**
 * Output filter. Only links to pages that exist on this website (plus the confirmed WhatsApp / Maps URLs) survive;
 * any other URL, any HTML, and anything that looks like a leaked secret is removed.
 */
export function sanitizeAnswer(raw: string, lang: Lang, canary?: string): string {
  let s = raw.replace(/<[^>]*>/g, "").replace(/\r/g, "");
  if (canary && s.includes(canary)) return "";
  const paths = knownPaths();
  const okAbs = new Set<string>([contactInfo.whatsapp, contactInfo.mapsUrl]);
  const okTel = new Set<string>(contactInfo.footerPhones.en.map((n) => `tel:${n.replace(/[^+\d]/g, "")}`));
  // markdown links
  s = s.replace(/\[([^\]]{1,120})\]\(([^)\s]{1,300})\)/g, (_m, label: string, url: string) => {
    const u = url.replace(/^\/ar(?=\/|$)/, "") || "/";
    if (u === STUDY_DESTINATIONS) return `[${label}](${toLangHref(u, lang)})`;
    if (paths.has(u)) return `[${label}](${toLangHref(u, lang)})`;
    if (okAbs.has(url)) return `[${label}](${url})`;
    if (okTel.has(url)) return `[${label}](${url})`;
    if (url === `mailto:${contactInfo.email}`) return `[${label}](${url})`;
    return label;
  });
  // bare URLs that are not whitelisted
  s = s.replace(/https?:\/\/[^\s)\]]+/g, (u) => (okAbs.has(u.replace(/[.,;]+$/, "")) ? u : ""));
  s = s.replace(/\b(sk-[A-Za-z0-9_-]{16,}|AIza[0-9A-Za-z_-]{20,})\b/g, "[removed]");
  s = s.replace(/\n{3,}/g, "\n\n").trim();
  if (s.length > LIMITS.answerChars) s = s.slice(0, LIMITS.answerChars).replace(/\s+\S*$/, "") + "…";
  return s;
}
