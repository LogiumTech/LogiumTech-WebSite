// Compara a posição/altura de cada seção entre o HTML de referência e o site.
// Uso: node scripts/sections.mjs <Ref> <rota> [largura]   ex.: node scripts/sections.mjs Home / 1440
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const [refName, route = "/", w = "1440"] = process.argv.slice(2);
const width = Number(w);
const variant = width >= 1024 ? "wide" : "compact";
const refUrl = pathToFileURL(resolve(`keelcode-site-handoff/referencias/html/S-${refName}-${variant}.html`)).href;
const siteUrl = (process.env.BASE_URL || "http://localhost:3100") + route;

const measure = async (page) =>
  page.evaluate(() => {
    const els = [document.querySelector("header"), ...document.querySelectorAll("main > section"), document.querySelector("footer")];
    return els.filter(Boolean).map((el) => {
      const r = el.getBoundingClientRect();
      const h = el.querySelector("h1,h2,h3");
      return { top: Math.round(r.top + scrollY), h: Math.round(r.height), t: (h?.textContent || "").slice(0, 30) };
    });
  });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: "light" });
await page.goto(refUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const a = await measure(page);
await page.goto(siteUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const b = await measure(page);
for (let i = 0; i < Math.max(a.length, b.length); i++) {
  const x = a[i] || {}, y = b[i] || {};
  console.log(`${String(x.h).padStart(5)} ${String(y.h).padStart(5)} d=${String((y.h ?? 0) - (x.h ?? 0)).padStart(4)}  ${x.t} | ${y.t}`);
}
await browser.close();
