import { existsSync, readFileSync } from "node:fs";

/** Minimal .env loader (KEY=value, # comments, optional quotes). Real environment variables always win. */
export function loadDotEnv(file: string, target: Record<string, string | undefined> = process.env) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (!m || m[1].startsWith("#")) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    else v = v.replace(/\s+#.*$/, "");
    if (target[m[1]] === undefined) target[m[1]] = v;
  }
}
