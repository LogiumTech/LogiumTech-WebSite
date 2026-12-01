// Screenshots de página inteira de todas as rotas (390px e 1440px, claro e escuro) e
// montagem lado a lado com as referências de keelcode-site-handoff/referencias/imagens.
// Uso: npm run build && npx next start -p 3100  (em outro terminal)
//      node scripts/screenshots.mjs [filtro]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const OUT = "screenshots";
const filter = process.argv[2];

const pages = [
  ["01-inicio", "/"],
  ["02-servicos", "/servicos"],
  ["03-servico-landing-pages", "/servicos/landing-pages"],
  ["04-servico-sites-institucionais", "/servicos/sites-institucionais"],
  ["05-servico-sistemas-sob-medida", "/servicos/sistemas-sob-medida"],
  ["06-projetos", "/projetos"],
  ["07-case-gauss-capacity-planning", "/projetos/gauss-capacity-planning"],
  ["08-sobre", "/sobre"],
  ["09-contato", "/contato"],
];
const viewports = [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
];
const themes = [
  ["claro", "light"],
  ["escuro", "dark"],
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [vpName, width, height] of viewports) {
  for (const [themeName, scheme] of themes) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      if (filter && !name.includes(filter)) continue;
      await page.goto(BASE + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const file = `${OUT}/${name}--${vpName}-${themeName}.png`;
      await page.screenshot({ path: file, fullPage: true });
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      console.log(file, h);
    }
    await ctx.close();
  }
}
await browser.close();
