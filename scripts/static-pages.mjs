/** After a build with VITE_SITE_URL: copies index.html to <page>.html for every page of the sitemap (GitHub Pages serves /about from about.html). */
import fs from "node:fs";
import path from "node:path";

const urls = [...fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const pages = [...new Set([...urls, "/confirmation", "/ar/confirmation"])].filter((p) => p !== "/");
for (const p of pages) {
  const file = path.join("dist", `${p}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.copyFileSync("dist/index.html", file);
}
fs.copyFileSync("dist/index.html", "dist/ar/index.html");
console.log(`${pages.length} page files written`);
