// Confere que, com movimento reduzido ou sem JS, nenhum conteúdo fica invisível ou deslocado.
import { chromium } from "playwright";
const BASE = process.env.BASE_URL || "http://localhost:3100";
const routes = ["/", "/servicos/sistemas-sob-medida", "/contato", "/sobre"];
const b = await chromium.launch();
let bad = 0;
for (const [name, opts] of [["movimento reduzido", { reducedMotion: "reduce" }], ["sem JS", { javaScriptEnabled: false }]]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const p = await ctx.newPage();
  for (const r of routes) {
    await p.goto(BASE + r, { waitUntil: "load" });
    await p.waitForTimeout(300);
    const hidden = await p.evaluate(() =>
      [...document.querySelectorAll("main *")]
        .filter((el) => {
          const cs = getComputedStyle(el);
          // Ignora elementos decorativos (aria-hidden), como o aviso que só aparece durante o loop da demo
          if (el.closest("[aria-hidden=true]")) return false;
          return el.getClientRects().length && (parseFloat(cs.opacity) < 1 || (cs.transform !== "none" && !el.closest("[aria-hidden=true]") && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(cs.transform) && el.matches("[data-reveal],.hero-title,[class*=hero-step],.mock-bar")));
        })
        .map((el) => el.className.toString().slice(0, 60)),
    );
    const motionOk = await p.evaluate(() => document.documentElement.classList.contains("motion-ok"));
    if (hidden.length || motionOk) { bad++; console.log(`FALHA ${name} ${r}: motion-ok=${motionOk}`, hidden.slice(0, 5)); }
  }
  console.log(`${name}: verificado`);
  await ctx.close();
}
await b.close();
console.log(bad ? `${bad} falha(s)` : "Tudo visível, sem movimento.");
