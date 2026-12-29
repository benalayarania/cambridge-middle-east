/** The assistant speaks like customer support: direct, never quoting "the website", never guessing (client's request, 29 Dec 2026). */
import { test } from "node:test";
import assert from "node:assert/strict";
import { answer } from "../answer";
import { sanitizeAnswer } from "../security";
import { chatText } from "../../src/components/chat/strings";
import { en } from "../../src/content/en";
import { ar } from "../../src/content/ar";
import type { ChatMessage } from "../types";

const ask = (q: string, ui = "en", history: ChatMessage[] = []) => answer([...history, { role: "user", content: q }], ui, { provider: null });
const FORBIDDEN = /\b(the|this|our) (web)?site\b|according to (the|this|our) (web)?site|based on the information|here is what|الموقع|موقعنا/i;
const APOLOGY = { en: /^I'm sorry, I don't have the exact information regarding this request\./, ar: /^عذرًا، لا تتوفر لديّ المعلومة الدقيقة/ };

const KNOWN: [string, RegExp][] = [
  ["What services do you offer?", /three main services/], ["I want to study in Germany", /Academic assessment/], ["Which countries can I study in?", /Germany/],
  ["Which cities can I study in?", /Heidelberg/], ["Tell me about Munich", /^Munich is one of our study destinations/], ["Can I study engineering in Berlin?", /^Berlin/],
  ["Which study programmes are available?", /Master's/], ["I want a master in computer science", /Applied Computer Science/], ["What documents do I need?", /Passport copy/],
  ["Is admission guaranteed?", /provided you complete/], ["Do you help with the visa?", /German authorities/], ["Do you help with accommodation?", /^Yes/],
  ["What is a foundation year?", /secondary school qualifications/], ["Do you teach German?", /B2/], ["English courses", /C2/], ["Do you offer IELTS preparation?", /British Council/],
  ["What training do you offer?", /30 practical/], ["Do you offer Excel training?", /Microsoft Excel/], ["leadership training", /Leadership and Team Management/],
  ["Is the consultation free?", /free study abroad consultation/], ["Who are your partners?", /universities/], ["Who is Cambridge Middle East?", /Doha/],
  ["ما هي خدماتكم؟", /ثلاث خدمات/], ["ما الدول المتاحة للدراسة؟", /ألمانيا/], ["حدثني عن برلين", /^برلين/], ["ما هي المستندات المطلوبة؟", /جواز السفر/], ["هل القبول مضمون؟", /بشرط/],
  ["هل تساعدون في التأشيرة؟", /للسلطات الألمانية/], ["هل تقدمون دورات اللغة الإنجليزية؟", /C2/], ["تدريب على الإكسل", /إكسل/], ["هل الاستشارة مجانية؟", /مجانية/], ["كيف أدرس في ألمانيا؟", /التقييم الأكاديمي/],
];
test("known subjects get a direct answer that never mentions a website or a source", async () => {
  for (const [q, expected] of KNOWN) {
    const r = await ask(q);
    assert.notEqual(r.mode, "notfound", q);
    assert.match(r.answer, expected, q);
    assert.doesNotMatch(r.answer, FORBIDDEN, q);
    assert.equal(r.lang, /[\u0600-\u06FF]/.test(q) ? "ar" : "en", q);
  }
});

test("unknown subjects: apology, no invention, clickable email, phones and WhatsApp", async () => {
  for (const q of ["Do you offer scholarships?", "What are your opening hours?", "Do you offer online courses?", "When does the next German course start?", "Can I pay in installments?", "Is there parking?", "Who is the CEO?", "Can you guarantee a job?", "Do you do translation?", "Is it hot in Doha?", "Do you sell travel insurance?", "هل لديكم منح دراسية؟", "ما هي ساعات العمل؟", "متى تبدأ الدورة القادمة؟", "ما عاصمة فرنسا؟"]) {
    const r = await ask(q);
    const l = r.lang === "ar" ? "ar" : "en";
    assert.equal(r.mode, "notfound", q);
    assert.match(r.answer, APOLOGY[l], q);
    for (const part of ["(mailto:info@cme-qatar.com)", "(tel:+97477500212)", "(tel:+97477500252)", "(tel:+97477500373)", "(https://wa.me/97477500252)"]) assert.ok(r.answer.includes(part), `${q}: ${part}`);
  }
});

test("countries and languages outside the offer are not promised", async () => {
  for (const q of ["Can I study in Canada?", "هل يمكنني الدراسة في كندا؟", "Do you teach French?", "هل تدرّسون الفرنسية؟"]) {
    const r = await ask(q);
    assert.doesNotMatch(r.answer, /^(Yes|نعم)/, q);
    assert.match(r.answer, /mailto:info@cme-qatar\.com/, q);
  }
});

test("the same question twice does not produce the same text twice", async () => {
  for (const q of ["Do you teach German?", "Do you help with accommodation?", "هل تساعدون في السكن؟"]) {
    const first = await ask(q);
    const second = await ask(q, "en", [{ role: "user", content: q }, { role: "assistant", content: first.answer }]);
    assert.notEqual(first.answer, second.answer, q);
  }
});

test("the chat window texts do not mention the website as a source", () => {
  for (const l of ["en", "ar"] as const) for (const v of [chatText[l].welcome, chatText[l].sources, chatText[l].disclaimer]) assert.doesNotMatch(v, FORBIDDEN, v);
});

test("only the company's own numbers can become telephone links", () => {
  assert.equal(sanitizeAnswer("[call](tel:+97477500252) [bad](tel:+10000000000)", "en"), "[call](tel:+97477500252) bad");
});

test("guaranteed admission is promised only for the cities of North Rhine-Westphalia", async () => {
  for (const [q, re] of [
    ["Is admission guaranteed?", /^Yes, in the cities of North Rhine-Westphalia.*Bonn, Cologne, Düsseldorf, Geilenkirchen, Hamm, Leverkusen/s],
    ["Is admission guaranteed in Cologne?", /^Yes, in the cities of North Rhine-Westphalia/],
    ["Is admission guaranteed in Berlin?", /^Not in Berlin/], ["Do I get guaranteed admission if I study in Munich?", /^Not in Munich/],
    ["هل القبول مضمون؟", /^نعم، في مدن ولاية شمال الراين وستفاليا/], ["هل القبول مضمون في برلين؟", /^ليس في برلين/],
  ] as [string, RegExp][]) assert.match((await ask(q)).answer, re, q);
  for (const [c, word] of [[en, /guaranteed/i], [ar, /مضمون/]] as const)
    assert.deepEqual(c.destinations.cards.filter((x) => word.test(x.text)).map((x) => x.key), ["nrw", "cologne"]);
});
