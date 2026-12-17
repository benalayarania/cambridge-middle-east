/**
 * POST /api/chat   {messages:[{role,content}], lang?}  →  {answer, sources, suggestions, lang, mode, provider}
 * GET  /api/chat/health → {ok, provider, mode, passages}
 * A framework-free (req,res) handler so the same code runs inside the Vite dev server, the production server and serverless wrappers.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { answer } from "./answer";
import { createProvider, type ProviderEnv } from "./providers";
import { HttpError, LIMITS, RateLimiter, validateBody } from "./security";
import { getKnowledge } from "./knowledge";
import type { LlmProvider } from "./types";

export interface HandlerOptions {
  env?: ProviderEnv;
  provider?: LlmProvider | null;
  limiter?: RateLimiter;
  /** Origins allowed for browser calls from another domain (comma separated env ALLOWED_ORIGINS). Same-origin calls need nothing. */
  allowedOrigins?: string[];
  trustProxy?: boolean;
  log?: (e: Record<string, unknown>) => void;
}

function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  const json = JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers });
  res.end(json);
}

async function readBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > LIMITS.bodyBytes) throw new HttpError(413, "too_large", "Request too large.");
    chunks.push(c as Buffer);
  }
  if (!size) throw new HttpError(400, "empty", "Please type a question.");
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { throw new HttpError(400, "bad_json", "Invalid request."); }
}

const MSG = {
  en: { busy: "Too many questions in a short time. Please wait a moment and try again.", server: "Something went wrong on our side. Please try again, or contact the team directly." },
};

export function createChatHandler(opts: HandlerOptions = {}) {
  const env = opts.env ?? (process.env as ProviderEnv);
  const created = opts.provider !== undefined ? { provider: opts.provider, problem: undefined } : createProvider(env);
  const provider = created.provider;
  const limiter = opts.limiter ?? new RateLimiter(Number(env.RATE_LIMIT_PER_MINUTE) || 20, 60_000);
  const origins = opts.allowedOrigins ?? (env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean) : []);
  const log = opts.log ?? ((e) => console.log(JSON.stringify({ t: new Date().toISOString(), ...e })));
  if (created.problem) log({ event: "config", warning: created.problem + " – running without a model (website-only answers)." });

  return async function handle(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
    const url = (req.url ?? "").split("?")[0];
    if (url !== "/api/chat" && url !== "/api/chat/health") return false;

    const origin = req.headers.origin as string | undefined;
    const cors: Record<string, string> = {};
    if (origin && origins.includes(origin)) { cors["access-control-allow-origin"] = origin; cors["vary"] = "Origin"; cors["access-control-allow-headers"] = "content-type"; cors["access-control-allow-methods"] = "POST, GET, OPTIONS"; }
    if (req.method === "OPTIONS") { res.writeHead(204, cors); res.end(); return true; }
    // Cross-origin browser calls from origins that are not allow-listed are refused (blocks other websites from spending the key).
    if (origin && !origins.includes(origin)) {
      const host = req.headers.host;
      let same = false;
      try { same = new URL(origin).host === host; } catch { /* malformed Origin */ }
      if (!same) { send(res, 403, { error: "forbidden", message: "Origin not allowed." }); return true; }
    }

    if (url === "/api/chat/health") {
      send(res, 200, { ok: true, provider: provider?.name ?? "none", mode: provider ? "model" : "extractive", passages: getKnowledge().length }, cors);
      return true;
    }
    if (req.method !== "POST") { send(res, 405, { error: "method_not_allowed", message: "Use POST." }, { ...cors, allow: "POST" }); return true; }
    if (!String(req.headers["content-type"] ?? "").includes("application/json")) { send(res, 415, { error: "unsupported_media_type", message: "Send JSON." }, cors); return true; }

    const fwd = opts.trustProxy || env.TRUST_PROXY === "true" ? String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() : "";
    const ip = fwd || req.socket.remoteAddress || "unknown";
    const lim = limiter.check(ip);
    if (!lim.ok) { send(res, 429, { error: "rate_limited", message: MSG.en.busy }, { ...cors, "retry-after": String(lim.retryAfter) }); return true; }

    try {
      const body = await readBody(req);
      const { messages, uiLang } = validateBody(body);
      const reply = await answer(messages, uiLang, { provider, log });
      send(res, 200, reply, cors);
    } catch (e) {
      if (e instanceof HttpError) send(res, e.status, { error: e.code, message: e.message }, cors);
      else { log({ event: "error", message: (e as Error).message.slice(0, 120) }); send(res, 500, { error: "server_error", message: MSG.en.server }, cors); }
    }
    return true;
  };
}
