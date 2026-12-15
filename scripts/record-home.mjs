// Grava um vídeo curto (WebM) da Início rolando, para ver as animações.
// Uso: node scripts/record-home.mjs [claro|escuro] [largura]   (site rodando em BASE_URL)
import { chromium } from "playwright";
import { mkdirSync, renameSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const theme = process.argv[2] === "escuro" ? "dark" : "light";
const width = Number(process.argv[3] || 1440);
const height = width < 600 ? 844 : 900;
const out = "screenshots/video";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height },
  colorScheme: theme,
  recordVideo: { dir: out, size: { width, height } },
});
const page = await ctx.newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle" });
await page.waitForTimeout(2600); // hero, logo e mockup
// Passa o mouse num card e num botão
await page.locator("main a[href*='landing-pages']").first().scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await page.locator("main a[href*='landing-pages']").first().hover();
await page.waitForTimeout(700);
await page.mouse.move(5, 5);
// Rola a página devagar até o fim
const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
for (let y = page.viewportSize().height * 0.6; y < total; y += 14) {
  await page.mouse.wheel(0, 14);
  await page.waitForTimeout(16);
}
await page.waitForTimeout(1200);
await page.evaluate(() => scrollTo({ top: 0, behavior: "smooth" }));
await page.waitForTimeout(1500);
const video = page.video();
await ctx.close();
const file = `${out}/inicio-${theme === "dark" ? "escuro" : "claro"}-${width}.webm`;
renameSync(await video.path(), file);
await browser.close();
console.log(file);
