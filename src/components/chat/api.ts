export interface ChatSource { title: string; url: string }
export interface Msg { id: string; role: "user" | "assistant"; content: string; at: number; sources?: ChatSource[]; suggestions?: string[]; lang?: "en" | "fr" | "ar"; mode?: string; error?: boolean }

export class ChatError extends Error {
  constructor(public kind: "network" | "rate" | "long" | "generic", message = "") { super(message); }
}

/** Where the assistant API lives. Same origin by default; set VITE_CHAT_API_URL when the API is hosted elsewhere. */
const ENDPOINT = (import.meta.env.VITE_CHAT_API_URL as string | undefined)?.trim() || "/api/chat";

export async function ask(history: Msg[], lang: string, signal: AbortSignal): Promise<Msg> {
  const messages = history.filter((m) => !m.error).slice(-12).map((m) => ({ role: m.role, content: m.content }));
  let res: Response;
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), 40000);
  signal.addEventListener("abort", () => timeout.abort());
  try {
    res = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages, lang }), signal: timeout.signal });
  } catch {
    if (signal.aborted) throw new DOMException("aborted", "AbortError");
    throw new ChatError("network");
  } finally {
    clearTimeout(timer);
  }
  if (res.status === 429) throw new ChatError("rate");
  if (res.status === 413) throw new ChatError("long");
  if (!res.ok) throw new ChatError("generic");
  let data: any;
  try { data = await res.json(); } catch { throw new ChatError("generic"); }
  if (typeof data?.answer !== "string") throw new ChatError("generic");
  return {
    id: crypto.randomUUID?.() ?? String(Date.now() + Math.random()),
    role: "assistant", content: data.answer, at: Date.now(),
    sources: Array.isArray(data.sources) ? data.sources.filter((s: any) => s && typeof s.title === "string" && typeof s.url === "string" && s.url.startsWith("/")).slice(0, 3) : [],
    suggestions: Array.isArray(data.suggestions) ? data.suggestions.filter((s: any) => typeof s === "string").slice(0, 3) : [],
    lang: data.lang, mode: data.mode,
  };
}
