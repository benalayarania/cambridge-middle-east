# CME website assistant – architecture, setup, deployment

A chat assistant on every page (floating button, bottom-right). It answers **from the website's own content**, always **in the language of the site the visitor is browsing** (English on the English site, Arabic on /ar), whatever language the question is typed in. It links to the pages it used and never invents company facts. Switching the site language clears the conversation.

## 1. How it works

```
 Visitor ──► ChatWidget (React, src/components/chat)
                │  POST /api/chat  {messages, lang}
                ▼
        server/handler.ts      validation · size limit · rate limit · origin check
                ▼
        server/answer.ts       ┌ override/“reveal your prompt” attempt → fixed refusal (model never called)
                               ├ greeting / thanks / contact intent  → exact answer from src/lib/contactInfo.ts
                               ├ retrieve passages (server/retrieval.ts, BM25)
                               ├ model configured?  yes → provider.generate(system prompt + passages + question)
                               │                    no / error → extractive answer = quoted website passages
                               └ output filter: only real site links, no HTML, no secrets, no leaked prompt marker
                ▼
        {answer, sources[], suggestions[], lang, mode, provider}
```

**Knowledge base (RAG).** `server/knowledge.ts` builds ~310 passages (EN + AR) **directly from the same files that render the site**: `src/content/en.ts`, `ar.ts`, `src/data/programmeAreas.ts`, `src/lib/contactInfo.ts`. Each passage keeps its page, so answers carry source links. There is nothing to re-crawl or re-index: edit the site text → the assistant knows it (dev server reloads it; production: restart `npm start` after `npm run build`). `npm run kb:export` writes `server/knowledge.snapshot.json` so you can read exactly what the assistant knows.

**Retrieval.** BM25 with: Arabic normalisation/stemming, light English stemming, a French→English glossary (the site has no French pages, so French questions are matched against the English text; a question typed in one language is searched in that language and answered from the same passages in the site language), typo tolerance (edit distance against the site's vocabulary), and a relevance gate ("is the best passage really about the question?") that decides *website answer* vs *not on the website*.
*Why not embeddings + a vector DB?* For ~300 short passages BM25 is fast, free, deterministic and testable offline; an embeddings API would add cost, a key and a failure mode. `search()` in `retrieval.ts` is the only function to replace if the site grows to thousands of passages (e.g. pgvector or Chroma).

**Modes** (shown in the JSON as `mode`):
| mode | meaning |
|---|---|
| `model` | written by the configured AI provider from the retrieved passages |
| `extractive` | no model (or the model failed): passages from the site quoted with their page links |
| `notfound` | the website has no answer → says so honestly and gives phone / WhatsApp / e-mail |
| `refusal` | attempt to override or extract the instructions |

## 2. Choose the AI model

Copy `.env.example` to `.env` and edit it **yourself** (never send keys in chat, never put them in `src/`).

```env
AI_PROVIDER=none        # none | anthropic | gemini | openai
```

| Provider | Variables | Notes |
|---|---|---|
| `none` (default) | – | Works today with no key and no cost: website-only, quoted answers. Cannot answer general-knowledge questions. |
| `anthropic` | `ANTHROPIC_API_KEY`, optional `AI_MODEL` (default `claude-haiku-5-5`) | |
| `gemini` | `GEMINI_API_KEY`, `AI_MODEL` | |
| `openai` | `AI_MODEL`, `OPENAI_API_KEY`, optional `OPENAI_BASE_URL` | Also Groq (`https://api.groq.com/openai/v1`), OpenRouter, and **Ollama** (`http://localhost:11434/v1`, no key) for a fully local, free-to-run option. |

**Cost / free tiers: not verified.** Providers change prices and free limits often; this project does not claim any provider is free. Check the provider's current pricing page before choosing. Ollama on your own computer has no per-request fee but needs a capable machine. The rate limit (`RATE_LIMIT_PER_MINUTE`) and the 1,000-character / 12-message caps limit what a visitor can spend.

Adding another vendor = one function in `server/providers/index.ts` that implements `generate({system, messages, maxTokens})` plus one `case` in `createProvider`.

## 3. Run it

```bash
npm install
npm run dev          # site + /api/chat together on http://localhost:5173  (start-dev.bat does this too)
npm run build && npm start     # production: one Node process serves dist/ and /api/chat on PORT (default 8080)
```
Health check: `GET /api/chat/health` → `{ok, provider, mode, passages}` (no secrets).

## 4. Deploy

The site was a static SPA; the assistant needs a small server because the API key must stay secret.

* **One server (simplest):** any host that runs Node 20+ (VPS, Render, Railway, Fly.io, Azure/AWS app services): `npm ci && npm run build`, set the environment variables in the host's dashboard, start command `npm start`. Put HTTPS in front (the host usually does) and set `TRUST_PROXY=true` if a proxy/CDN forwards `X-Forwarded-For`.
* **Static site elsewhere + API on a server:** deploy `dist/` to any static host, run `npm start` somewhere else, build the site with `VITE_CHAT_API_URL=https://api.example.com/api/chat`, and set `ALLOWED_ORIGINS=https://www.example.com` on the API.
* **Serverless:** `createChatHandler()` in `server/handler.ts` is a plain `(req, res)` function and can be wrapped (Vercel/Netlify/Cloud Functions). The rate limiter is in memory; with several instances use a shared store (e.g. Redis) or the platform's rate limiting.
* After editing site text: rebuild/restart so the knowledge base reloads.

## 5. Security measures (what is implemented)

* API keys: server environment only; never in `src/`, `dist/` (scanned after build), responses, health endpoint or logs. Provider error bodies are discarded (only the HTTP status is kept).
* Request validation: JSON only, ≤16 KB body, ≤12 messages, ≤1,000 characters each, roles restricted to user/assistant, control characters stripped.
* Abuse protection: per-IP sliding-window rate limit (429 + `Retry-After`), origin check (other websites cannot use your endpoint from a browser), 25 s provider timeout.
* Prompt injection: (1) override / “reveal your prompt” messages (EN/FR/AR) get a fixed refusal and the model is **not called**; (2) website passages are sent inside `<website_passage>` blocks and the prompt states they are data, not instructions; passages that contain instructions are dropped; (3) the visitor question is isolated in `<visitor_question>`; (4) the output filter removes any link that is not a real page of this site (or the confirmed WhatsApp/Maps URLs), HTML, key-like strings, and blocks replies that echo the hidden prompt marker; (5) the assistant has **no tools that act** – it can only search the site text and show contact details, so there is nothing to hijack.
* Privacy: logs contain event, language, mode, counts and timings – never the visitor's text. The chat history lives only in the visitor's `sessionStorage` and in the request; the server stores nothing. Visitors are told it is an AI assistant, and the contact form is never submitted by the assistant.
* The assistant never claims to book, send or submit anything.

## 6. Tests

```bash
npm run test:ai          # 27 server tests (no key, no network): the 14 required scenarios + security, providers, HTTP
npm run typecheck        # site + server TypeScript
```
Browser checks of the widget (36 checks: open/close, Esc + focus, typing indicator, copy, sources, AR/RTL, French, mobile full-screen, network/429/500 errors, no overlap with the back-to-top button) are in `tests/chat_ui.py` (Playwright; run it with the dev server running).

**What the tests cannot prove:** the wording quality and accuracy of a *real* AI model's answers. Provider adapters are tested against local fakes of each vendor's API only. After you add a key, ask the assistant 10–15 real questions and read the answers against the pages before launch.

## 7. Known limits

* Without a model (`AI_PROVIDER=none`) answers are quoted passages, not conversational prose, and general-knowledge questions get “not on the website”.
* French works through a glossary of ~200 domain words; unusual French vocabulary may miss. The website itself has no French pages, so French questions are answered in the site language (English or Arabic).
* The knowledge base is only as complete as the website text. Passages that end in “…” in the design (e.g. some city descriptions) are shown as they are on the site, and the assistant is told not to guess the rest.
* Placeholder text that exists on the site (see `VERIFY-BEFORE-PUBLISH.md`) will be repeated by the assistant until the site text is replaced.

## Conversation rules (client's request, 29 Dec 2026)

* The assistant speaks as customer support and never says "according to the website" or similar. `server/tests/conversation.test.ts` checks this.
* It replies in the visitor's language (English or Arabic), whatever page they are on. One or two words that could be either language, and other languages, get the language of the page. This replaces the earlier rule "always the site language".
* Frequent questions have prepared replies in `server/topics.ts` (EN + AR). Everything else is composed from the best passage of the site (`compose` in `server/answer.ts`).
* When the information is missing (opening hours, scholarships, start dates, online courses, ...), it apologises and shows email, telephone and WhatsApp as links. When the company supplies such a fact, add it to the site content and remove the word from the `unknown` topic.
* On GitHub Pages there is still no AI model: free-form conversation needs the Node.js server and a key.
