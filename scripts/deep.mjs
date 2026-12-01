// Lista elementos-folha (com texto ou sem filhos) de uma seção com altura, para achar diferenças.
// Uso: node scripts/deep.mjs <Ref> <rota> <largura> <índice da seção (0=header)>
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const [refName, route, w, idx] = process.argv.slice(2);
const width = Number(w);
const variant = width >= 1024 ? "wide" : "compact";
const refUrl = pathToFileURL(resolve(`keelcode-site-handoff/referencias/html/S-${refName}-${variant}.html`)).href;
const siteUrl = (process.env.BASE_URL || "http://localhost:3100") + route;

const measure = (page) =>
  page.evaluate((i) => {
    const els = [document.querySelector("header"), ...document.querySelectorAll("main > section"), document.querySelector("footer")];
    const root = els[i];
    const base = root.getBoundingClientRect().top;
    const out = [];
    root.querySelectorAll("*").forEach((el) => {
      if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") return;
      const hasElChild = [...el.children].some((c) => c.tagName.toLowerCase() !== "svg");
      if (hasElChild) return;
      const r = el.getBoundingClientRect();
      if (!r.height) return;
      out.push(`${Math.round(r.top - base)}\t${Math.round(r.height)}\t${el.tagName.toLowerCase()}\t${(el.textContent || "").trim().slice(0, 28)}`);
    });
    return out;
  }, Number(idx));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(refUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const a = await measure(page);
await page.goto(siteUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const b = await measure(page);
for (let i = 0; i < Math.max(a.length, b.length); i++) console.log((a[i] || "").padEnd(60), "|", b[i] || "");
await browser.close();
