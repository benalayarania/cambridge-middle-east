/**
 * Production server:  npm run build && npm start
 * Serves the built website (dist/) and the assistant API from one process. Reads .env (no dotenv dependency needed).
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";
import { loadDotEnv } from "./env";
import { createChatHandler } from "./handler";

loadDotEnv(resolve(process.cwd(), ".env"));
const port = Number(process.env.PORT) || 8080;
const dist = resolve(process.cwd(), "dist");
const chat = createChatHandler();

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain", ".xml": "application/xml",
};

/** Security headers for every page and file (the chat API sets its own). */
const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "content-security-policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
};

createServer(async (req, res) => {
  try {
    if (await chat(req, res)) return;
  } catch {
    if (!res.headersSent) res.writeHead(500, { "content-type": "text/plain" });
    res.end();
    return;
  }
  let urlPath: string;
  try { urlPath = decodeURIComponent((req.url ?? "/").split("?")[0]); }
  catch { res.writeHead(400, { "content-type": "text/plain", ...SECURITY_HEADERS }); res.end("Bad request"); return; } // malformed %-escape: must not crash the server
  let file = normalize(join(dist, urlPath));
  if (file !== dist && !file.startsWith(dist + sep)) { res.writeHead(403, SECURITY_HEADERS); res.end(); return; } // also blocks sibling folders such as "dist-old"
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(dist, "index.html"); // single-page app fallback (/ar/..., /about, …)
  if (!existsSync(file)) { res.writeHead(404, { "content-type": "text/plain" }); res.end("Run `npm run build` first."); return; }
  const ext = extname(file);
  const immutable = file.includes(`${join(dist, "assets")}`);
  res.writeHead(200, {
    "content-type": types[ext] ?? "application/octet-stream",
    "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
    ...SECURITY_HEADERS,
  });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`Cambridge Middle East site + assistant on http://localhost:${port}  (provider: ${process.env.AI_PROVIDER || "none"})`));
