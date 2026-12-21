/** Guided answers (registration, choosing a service, fees) and the retrieval fixes from the Dec 2026 audit. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { answer } from "../answer";
import type { ChatMessage } from "../types";

const ask = async (lang: string, ...qs: string[]) => {
  const messages: ChatMessage[] = [];
  let r = { answer: "", mode: "", sources: [] as { url: string }[] };
  for (const q of qs) {
    messages.push({ role: "user", content: q });
    r = await answer([...messages], lang, { provider: null });
    messages.push({ role: "assistant", content: r.answer });
  }
  return r;
};

test("registration questions get the step-by-step answer in both languages", async () => {
  for (const [lang, q] of [["en", "How can I register?"], ["en", "Can you explain the registration process?"], ["ar", "كيف يمكنني التسجيل؟"], ["ar", "كيف يمكنني طلب هذه الخدمة؟"], ["ar", "ما هي شروط التسجيل؟"]]) {
    const r = await ask(lang, q);
    assert.match(r.answer, lang === "ar" ? /طريقة طلب الخدمة/ : /How to request a service/, q);
    assert.match(r.answer, lang === "ar" ? /\(\/ar\/contact/ : /\(\/contact/, q);
    assert.doesNotMatch(r.answer, /is booked|booking is confirmed|appointment is confirmed|تم حجز/i, "never claims a booking");
  }
});

test("exam registration is still answered from the website", async () => {
  const r = await ask("en", "How do I register for IELTS?");
  assert.match(r.answer, /IELTS/);
  assert.doesNotMatch(r.answer, /How to request a service/);
});

test("a follow-up registration question pre-selects the service asked about before", async () => {
  const r = await ask("en", "Do you offer German language courses?", "what levels?", "and how do I register for it?");
  assert.match(r.answer, /\/contact\?service=languages/);
});

test("choosing a service lists the three services and asks one question", async () => {
  for (const [lang, q] of [["en", "I need help choosing the right service."], ["ar", "ساعدني في اختيار الخدمة"]]) {
    const r = await ask(lang, q);
    assert.match(r.answer, lang === "ar" ? /ثلاث خدمات/ : /offers three/);
    assert.ok((r as any).suggestions.length === 3);
  }
});

test("fees are never guessed, but the cost of living in Germany comes from the FAQ", async () => {
  const fee = await ask("en", "How much is the IELTS course fee?");
  assert.match(fee.answer, /not published/);
  assert.doesNotMatch(fee.answer, /\b(QAR|QR|\$|€|EUR|USD)\s?\d/);
  assert.match(fee.answer, /service=languages/);
  const living = await ask("en", "How much does it cost to study and live in Germany?");
  assert.match(living.answer, /semester contributions|tuition fees/);
});

test("Arabic contact answers link to the Arabic contact page", async () => {
  const r = await ask("ar", "كيف يمكنني التواصل معكم؟");
  assert.match(r.answer, /\(\/ar\/contact\)/);
  assert.doesNotMatch(r.answer, /\]\(\/contact\)/);
});

test("off-topic questions are not matched to unrelated website words", async () => {
  const r = await ask("en", "Who won the world cup?");
  assert.equal(r.mode, "notfound");
});

test("English typed on the Arabic site still finds the answer (in Arabic)", async () => {
  const r = await ask("ar", "I want to study in Berlin");
  assert.notEqual(r.mode, "notfound");
  assert.match(r.answer, /برلين/);
});

test("an Arabic follow-up starting with وما borrows the previous topic", async () => {
  const r = await ask("ar", "هل تقدمون دورات في اللغة الإنجليزية؟", "وما المستويات؟");
  assert.notEqual(r.mode, "notfound");
});

test("guided answers never wrap a link in bold (the chat renderer would show raw markdown)", async () => {
  for (const [lang, q] of [["en", "Help me choose a service"], ["ar", "ساعدني في اختيار الخدمة"], ["en", "How can I register?"], ["en", "price?"]]) {
    const r = await ask(lang, q);
    assert.doesNotMatch(r.answer, /\*\*\[/, q);
  }
});
