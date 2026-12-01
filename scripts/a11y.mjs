// Auditoria axe (WCAG 2.1 AA, inclui contraste) em todas as rotas, nos temas claro e escuro.
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const routes = [
  "/", "/servicos", "/servicos/landing-pages", "/servicos/sites-institucionais", "/servicos/sistemas-sob-medida",
  "/projetos", "/projetos/gauss-capacity-planning", "/sobre", "/contato", "/en", "/en/contact",
];
const browser = await chromium.launch();
let total = 0;
for (const scheme of ["light", "dark"]) {
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const r of routes) {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      // Abre os FAQs para auditar também as respostas
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
      const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      for (const v of res.violations) {
        total++;
        console.log(`[${scheme} ${width}] ${r} ${v.id}: ${v.help}`);
        v.nodes.slice(0, 4).forEach((n) => console.log("    ", n.target.join(" "), n.any[0]?.message?.slice(0, 140) || ""));
      }
    }
    await ctx.close();
  }
}
await browser.close();
console.log(total ? `${total} violação(ões)` : "axe: nenhuma violação WCAG 2.1 AA");
