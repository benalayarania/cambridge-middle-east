// npm run kb:export  – writes server/knowledge.snapshot.json so you can read exactly what the assistant knows.
import { writeFileSync } from "node:fs";
import { getKnowledge } from "../server/knowledge";

const kb = getKnowledge();
writeFileSync(new URL("../server/knowledge.snapshot.json", import.meta.url), JSON.stringify(kb, null, 2));
const by = (k: string) => kb.filter((c) => c.lang === k).length;
console.log(`Knowledge base: ${kb.length} passages (en ${by("en")}, ar ${by("ar")}) → server/knowledge.snapshot.json`);
