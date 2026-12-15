// Grava ~10s da demo do painel (um ciclo completo do loop) → screenshots/video/demo-<tema>.webm
import { chromium } from "playwright";
import { mkdirSync, renameSync } from "node:fs";
const BASE = process.env.BASE_URL || "http://localhost:3100";
const theme = process.argv[2] === "escuro" ? "dark" : "light";
mkdirSync("screenshots/video", { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, colorScheme: theme, recordVideo: { dir: "screenshots/video", size: { width: 1280, height: 720 } } });
const p = await ctx.newPage();
await p.goto(BASE + "/", { waitUntil: "networkidle" });
await p.evaluate(() => scrollTo({ top: document.querySelector("figure").getBoundingClientRect().top + scrollY - 90, behavior: "instant" }));
await p.waitForTimeout(10000);
const v = p.video();
await ctx.close();
const out = `screenshots/video/demo-${theme === "dark" ? "escuro" : "claro"}.webm`;
renameSync(await v.path(), out);
await b.close();
console.log(out);
