import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../../src/content/en";
import { ar } from "../../src/content/ar";
import { mbaPrograms, programmeAreas } from "../../src/data/programmeAreas";
import { programmeNamesAr } from "../../src/data/programmeNamesAr";

/** Identifiers and names that are the same in both languages. */
const SAME = /(^|\.)(key|lang|dir)$|tests\[0\]\.lead$/;
/** The Arabic titles say the whole title in the first part. */
const MAY_BE_EMPTY = new Set(["home.titleB", "home.destKickerB", "about.heroTitleGold", "about.heroTitleB"]);
/** The client wrote its own Arabic text for these lists, so the number of entries may differ from the English. */
const OWN_ARABIC_LIST = new Set(["about.consult.paragraphs"]);
/** The client wrote one Arabic paragraph for "Our approach" instead of the English list. */
const MAY_BE_EMPTY_LIST = new Set(["about.extra.approach.items"]);
/** English-only sections: the Arabic page follows its own Figma frame (see VERIFY-BEFORE-PUBLISH.md). */
const ENGLISH_ONLY = new Set(["about.extra"]);
const placeholders =(s: string) => ({ bold: s.split("**").length, vars: (s.match(/\{[^}]*\}|%[sd]/g) ?? []).join() });

function compare(a: unknown, b: unknown, path: string, problems: string[]) {
  if (ENGLISH_ONLY.has(path) && b === undefined) return;
  if (typeof a === "string") {
    if (typeof b !== "string") problems.push(`${path}: missing`);
    else if (SAME.test(path)) return;
    else if (!b.trim()) { if (a.trim() && !MAY_BE_EMPTY.has(path)) problems.push(`${path}: empty`); }
    else if (!/[\u0600-\u06ff]/.test(b)) problems.push(`${path}: not Arabic (${b})`);
    else if (JSON.stringify(placeholders(a)) !== JSON.stringify(placeholders(b))) problems.push(`${path}: formatting or variables differ`);
  } else if (a && typeof a === "object") {
    const x = a as Record<string, unknown>, y = (b ?? {}) as Record<string, unknown>;
    if (MAY_BE_EMPTY_LIST.has(path) && Array.isArray(b) && b.length === 0) return;
    if (OWN_ARABIC_LIST.has(path) && Array.isArray(b) && b.length > 0) { b.forEach((x, i) => { if (typeof x !== "string" || !/[\u0600-\u06ff]/.test(x)) problems.push(`${path}[${i}]: not Arabic`); }); return; }
    if (Array.isArray(a) && (!Array.isArray(b) || a.length !== b.length)) problems.push(`${path}: ${a.length} entries in English, ${Array.isArray(b) ? b.length : 0} in Arabic`);
    for (const k of Object.keys(x)) compare(x[k], y[k], path ? (Array.isArray(a) ? `${path}[${k}]` : `${path}.${k}`) : k, problems);
  }
}

test("every English text has an Arabic text with the same formatting", () => {
  const problems: string[] = [];
  compare(en, ar, "", problems);
  assert.deepEqual(problems, []);
});

test("every study programme has an Arabic name, and no name is left over", () => {
  const names = new Set([...mbaPrograms, ...programmeAreas.flatMap((a) => a.items.flatMap((i) => [i.label, ...(i.sub ?? [])]))]);
  assert.deepEqual([...names].filter((n) => !/[\u0600-\u06ff]/.test(programmeNamesAr[n] ?? "")), []);
  assert.deepEqual(Object.keys(programmeNamesAr).filter((n) => !names.has(n)), []);
});
