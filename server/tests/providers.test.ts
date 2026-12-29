/**
 * The real provider adapters are exercised against a local fake of each vendor's HTTP API (request shape + response parsing).
 * This proves our code builds valid requests and parses replies; it does NOT prove anything about a vendor's live behaviour.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { createProvider } from "../providers";
import { answer } from "../answer";

async function fake(respond: (url: string, headers: any, body: any) => { status?: number; json: unknown }) {
  const seen: { url: string; headers: any; body: any }[] = [];
  const srv = createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      const body = JSON.parse(raw || "{}");
      seen.push({ url: req.url!, headers: req.headers, body });
      const r = respond(req.url!, req.headers, body);
      res.writeHead(r.status ?? 200, { "content-type": "application/json" });
      res.end(JSON.stringify(r.json));
    });
  });
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  return { base: `http://127.0.0.1:${(srv.address() as AddressInfo).port}`, seen, close: () => srv.close() };
}
const req = { system: "SYS", messages: [{ role: "user" as const, content: "hi" }], maxTokens: 50 };

test("anthropic adapter", async () => {
  const f = await fake(() => ({ json: { content: [{ type: "text", text: "Hello " }, { type: "text", text: "there" }] } }));
  const { provider } = createProvider({ AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "k-test", ANTHROPIC_BASE_URL: f.base });
  assert.equal(await provider!.generate(req), "Hello there");
  assert.equal(f.seen[0].url, "/v1/messages");
  assert.equal(f.seen[0].headers["x-api-key"], "k-test");
  assert.equal(f.seen[0].body.system, "SYS");
  assert.equal(f.seen[0].body.model, "claude-haiku-5-5");
  f.close();
});

test("gemini adapter", async () => {
  const f = await fake(() => ({ json: { candidates: [{ content: { parts: [{ text: "Bonjour" }] } }] } }));
  const { provider } = createProvider({ AI_PROVIDER: "gemini", GEMINI_API_KEY: "g-test", AI_MODEL: "some-model", GEMINI_BASE_URL: f.base });
  assert.equal(await provider!.generate(req), "Bonjour");
  assert.equal(f.seen[0].url, "/v1beta/models/some-model:generateContent");
  assert.equal(f.seen[0].headers["x-goog-api-key"], "g-test");
  assert.equal(f.seen[0].body.systemInstruction.parts[0].text, "SYS");
  assert.equal(f.seen[0].body.contents[0].role, "user");
  f.close();
});

test("openai-compatible adapter (OpenAI, Groq, Ollama …)", async () => {
  const f = await fake(() => ({ json: { choices: [{ message: { content: "مرحبا" } }] } }));
  const { provider } = createProvider({ AI_PROVIDER: "openai", OPENAI_API_KEY: "o-test", AI_MODEL: "m1", OPENAI_BASE_URL: `${f.base}/v1` });
  assert.equal(await provider!.generate(req), "مرحبا");
  assert.equal(f.seen[0].url, "/v1/chat/completions");
  assert.equal(f.seen[0].headers.authorization, "Bearer o-test");
  assert.deepEqual(f.seen[0].body.messages[0], { role: "system", content: "SYS" });
  f.close();
});

test("vendor HTTP errors become a graceful answer without a model (key never echoed)", async () => {
  const f = await fake(() => ({ status: 429, json: { error: { message: "quota exceeded for key o-secret-123" } } }));
  const { provider } = createProvider({ AI_PROVIDER: "openai", OPENAI_API_KEY: "o-secret-123", AI_MODEL: "m1", OPENAI_BASE_URL: `${f.base}/v1` });
  const r = await answer([{ role: "user", content: "Do you offer IELTS preparation?" }], "en", { provider, log: () => {} });
  assert.equal(r.mode, "extractive");
  assert.match(r.answer, /IELTS/);
  assert.doesNotMatch(r.answer, /unavailable|quota/i);
  assert.ok(!JSON.stringify(r).includes("o-secret-123"));
  f.close();
});
