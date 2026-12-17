/**
 * Provider abstraction. Add a provider by implementing LlmProvider (one `generate` function) and registering it here.
 * Plain `fetch` only – no SDKs – so nothing needs installing and swapping vendors is a one-line .env change.
 * API keys are read from process.env on the server only and are never sent to the browser or logged.
 */
import type { LlmProvider, LlmRequest } from "../types";

export interface ProviderEnv { [k: string]: string | undefined }

class ProviderError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function postJson(url: string, headers: Record<string, string>, body: unknown, signal?: AbortSignal, timeoutMs = 25000): Promise<any> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  signal?.addEventListener("abort", () => ctl.abort());
  try {
    const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: ctl.signal });
    if (!res.ok) {
      // The provider's error body can echo request details; keep only the status.
      throw new ProviderError(res.status, `provider returned HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export function anthropicProvider(env: ProviderEnv): LlmProvider {
  const key = env.ANTHROPIC_API_KEY!;
  const model = env.AI_MODEL || "claude-haiku-5-5";
  const base = env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
  return {
    name: `anthropic:${model}`,
    async generate({ system, messages, maxTokens, signal }: LlmRequest) {
      const data = await postJson(`${base}/v1/messages`, { "x-api-key": key, "anthropic-version": "2023-06-01" },
        { model, max_tokens: maxTokens, system, messages: messages.map((m) => ({ role: m.role, content: m.content })) }, signal);
      return (data.content ?? []).filter((b: any) => b.type === "text").map((b: any) => b.text).join("").trim();
    },
  };
}

export function geminiProvider(env: ProviderEnv): LlmProvider {
  const key = env.GEMINI_API_KEY!;
  const model = env.AI_MODEL!;
  const base = env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";
  return {
    name: `gemini:${model}`,
    async generate({ system, messages, maxTokens, signal }: LlmRequest) {
      const data = await postJson(`${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`, { "x-goog-api-key": key },
        {
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
          generationConfig: { maxOutputTokens: maxTokens, temperature: 0.2 },
        }, signal);
      return (data.candidates?.[0]?.content?.parts ?? []).map((p: any) => p.text ?? "").join("").trim();
    },
  };
}

/** OpenAI, Groq, OpenRouter, Together, a local Ollama / LM Studio / vLLM … anything that speaks the OpenAI chat-completions format. */
export function openaiCompatibleProvider(env: ProviderEnv): LlmProvider {
  const base = (env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const key = env.OPENAI_API_KEY;
  const model = env.AI_MODEL!;
  return {
    name: `openai-compatible:${model}`,
    async generate({ system, messages, maxTokens, signal }: LlmRequest) {
      const data = await postJson(`${base}/chat/completions`, key ? { authorization: `Bearer ${key}` } : {},
        { model, max_tokens: maxTokens, temperature: 0.2, messages: [{ role: "system", content: system }, ...messages.map((m) => ({ role: m.role, content: m.content }))] }, signal);
      return String(data.choices?.[0]?.message?.content ?? "").trim();
    },
  };
}

/** Deterministic stand-in used by the automated tests (never selected unless AI_PROVIDER=mock). */
export function mockProvider(script?: (req: LlmRequest) => string | Promise<string>): LlmProvider {
  return { name: "mock", async generate(req) { if (!script) return "Mock answer."; return script(req); } };
}

export type ProviderId = "none" | "anthropic" | "gemini" | "openai" | "mock";

/** Returns null when no provider is configured → the assistant runs in extractive mode (website passages only, no model). */
export function createProvider(env: ProviderEnv): { provider: LlmProvider | null; problem?: string } {
  const id = (env.AI_PROVIDER || "none").toLowerCase() as ProviderId;
  switch (id) {
    case "none": return { provider: null };
    case "mock": return { provider: mockProvider() };
    case "anthropic":
      if (!env.ANTHROPIC_API_KEY) return { provider: null, problem: "AI_PROVIDER=anthropic but ANTHROPIC_API_KEY is empty" };
      return { provider: anthropicProvider(env) };
    case "gemini":
      if (!env.GEMINI_API_KEY || !env.AI_MODEL) return { provider: null, problem: "AI_PROVIDER=gemini needs GEMINI_API_KEY and AI_MODEL" };
      return { provider: geminiProvider(env) };
    case "openai":
      if (!env.AI_MODEL) return { provider: null, problem: "AI_PROVIDER=openai needs AI_MODEL (and OPENAI_API_KEY unless using a local server)" };
      if (!env.OPENAI_API_KEY && !env.OPENAI_BASE_URL) return { provider: null, problem: "AI_PROVIDER=openai needs OPENAI_API_KEY (or OPENAI_BASE_URL for a local server)" };
      return { provider: openaiCompatibleProvider(env) };
    default:
      return { provider: null, problem: `Unknown AI_PROVIDER "${env.AI_PROVIDER}"` };
  }
}
