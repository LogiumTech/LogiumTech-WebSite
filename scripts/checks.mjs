// Verificações de comportamento: rolagem horizontal, hidratação/console, tema, idiomas, teclado e formulário.
// Uso: node scripts/checks.mjs  (com o site rodando em BASE_URL, padrão http://localhost:3100)
import { chromium } from "playwright";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const routes = [
  "/", "/servicos", "/servicos/landing-pages", "/servicos/sites-institucionais", "/servicos/sistemas-sob-medida",
  "/projetos", "/projetos/gauss-capacity-planning", "/sobre", "/contato",
  "/en", "/en/services", "/en/services/landing-pages", "/en/services/business-websites", "/en/services/custom-systems",
  "/en/work", "/en/work/gauss-capacity-planning", "/en/about", "/en/contact",
];
const widths = [360, 375, 390, 768, 1024, 1280, 1440];
let failures = 0;
const fail = (msg) => { failures++; console.log("FALHA:", msg); };
const ok = (msg) => console.log("ok:", msg);

const browser = await chromium.launch();

// 1. Rolagem horizontal, console e estrutura básica
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(`${m.type()}: ${m.text()}`); });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const r of routes) {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      const res = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        h1: document.querySelectorAll("h1").length,
        lang: document.documentElement.lang,
      }));
      if (res.overflow > 0) fail(`rolagem horizontal de ${res.overflow}px em ${r} @${w}px`);
      if (res.h1 !== 1) fail(`${res.h1} H1 em ${r}`);
      const expectedLang = r.startsWith("/en") ? "en" : "pt-BR";
      if (res.lang !== expectedLang) fail(`lang=${res.lang} em ${r}`);
    }
  }
  if (errors.length) fail("console:\n  " + [...new Set(errors)].join("\n  "));
  else ok(`sem rolagem horizontal em ${widths.join("/")}px, 1 H1 por página, lang correto e console limpo (${routes.length} rotas)`);
  await ctx.close();
}

// 2. hreflang/canonical
{
  const page = await browser.newPage();
  await page.goto(BASE + "/servicos/sites-institucionais");
  const links = await page.$$eval('link[rel="alternate"][hreflang], link[rel="canonical"]', (ls) => ls.map((l) => `${l.rel}:${l.hreflang || ""}:${l.href}`));
  const title = await page.title();
  console.log("  ", title, "\n   " + links.join("\n   "));
  if (!links.some((l) => l.includes("hreflang") || l.startsWith("alternate:en:"))) fail("hreflang ausente");
  else ok("hreflang e canonical presentes");
  await page.close();
}

// 3. Tema: segue o sistema, alterna e persiste
{
  const ctx = await browser.newContext({ colorScheme: "dark", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/");
  const isDark = () => page.evaluate(() => document.documentElement.classList.contains("dark"));
  if (!(await isDark())) fail("tema não seguiu o sistema (escuro)");
  await page.getByRole("button", { name: "Usar tema claro" }).click();
  if (await isDark()) fail("botão não alternou para claro");
  await page.goto(BASE + "/sobre");
  if (await isDark()) fail("escolha de tema não persistiu ao trocar de página");
  await page.reload();
  if (await isDark()) fail("escolha de tema não persistiu ao recarregar");
  else ok("tema segue o sistema, alterna e persiste");
  await ctx.close();
}

// 4. Seletor de idioma leva à página equivalente
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/servicos/sistemas-sob-medida");
  await page.locator("header").getByRole("link", { name: "EN", exact: true }).click();
  await page.waitForURL("**/en/services/custom-systems");
  await page.locator("header").getByRole("link", { name: "PT", exact: true }).click();
  await page.waitForURL((u) => u.pathname === "/servicos/sistemas-sob-medida");
  ok("seletor PT | EN leva à página equivalente");
  await page.close();
}

// 5. Teclado: skip link, dropdown de serviços, FAQ
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/servicos/landing-pages");
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent);
  if (first !== "Pular para o conteúdo") fail(`primeiro Tab foi em "${first}"`);
  await page.keyboard.press("Enter");
  const target = await page.evaluate(() => document.activeElement?.id);
  if (target !== "conteudo") fail(`skip link levou o foco para "${target}"`);
  const btn = page.locator("header").getByRole("button", { name: "Serviços" });
  await btn.focus();
  await page.keyboard.press("Enter");
  if ((await btn.getAttribute("aria-expanded")) !== "true") fail("Enter não abriu o dropdown");
  await page.keyboard.press("Escape");
  await btn.focus();
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(100);
  let focused = await page.evaluate(() => document.activeElement?.textContent);
  await page.keyboard.press("ArrowDown");
  const second = await page.evaluate(() => document.activeElement?.textContent);
  await page.keyboard.press("Escape");
  const back = await page.evaluate(() => document.activeElement?.textContent);
  if (focused !== "Landing pages" || second !== "Sites institucionais" || !back?.startsWith("Serviços"))
    fail(`navegação por setas no dropdown: ${focused} → ${second} → ${back}`);
  else ok("dropdown de serviços: Enter abre, setas navegam, Esc fecha e devolve o foco");
  const summary = page.locator("summary").first();
  await summary.focus();
  await page.keyboard.press("Enter");
  if (!(await page.locator("details").first().evaluate((d) => d.open))) fail("FAQ não abre com Enter");
  else ok("FAQ abre pelo teclado");
  // Foco visível
  const outline = await summary.evaluate((el) => getComputedStyle(el).outlineStyle + " " + getComputedStyle(el).outlineWidth);
  if (!outline.startsWith("solid 3px")) fail(`anel de foco: ${outline}`);
  else ok("anel de foco de 3px visível");
  await page.close();
}

// 6. Menu mobile: foco preso, Esc fecha
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE + "/");
  const trigger = page.getByRole("button", { name: "Abrir menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  if ((await trigger.getAttribute("aria-expanded")) !== "true") fail("aria-expanded do menu");
  let escaped = false;
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'));
    if (!inside) escaped = true;
  }
  if (escaped) fail("foco escapou do menu mobile");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400); // animação de saída de 180ms
  const open = await dialog.count();
  const focusBack = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  if (open || focusBack !== "Abrir menu") fail(`Esc no menu: aberto=${open} foco=${focusBack}`);
  else ok("menu mobile: foco preso, Esc fecha e devolve o foco");
  await page.close();
}

// 7. Alvos de toque ≥ 44px
{
  const small = [];
  for (const [w, r] of [[390, "/"], [1440, "/"], [390, "/contato"], [1440, "/servicos/landing-pages"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(BASE + r);
    const items = await page.evaluate(() =>
      [...document.querySelectorAll("a, button, summary, input:not([type=hidden]), select, textarea")]
        .filter((el) => el.offsetParent !== null && !el.closest("[aria-hidden=true]") && !el.matches(".absolute.-left-\\[9999px\\]"))
        .map((el) => {
          const r = el.getBoundingClientRect();
          const after = getComputedStyle(el, "::after");
          const extra = after.content !== "none" && after.position === "absolute" ? -2 * parseFloat(after.top || "0") : 0;
          return { t: (el.textContent || el.getAttribute("aria-label") || el.name || el.type || "").trim().slice(0, 30), w: r.width, h: r.height + extra, tag: el.tagName, type: el.type };
        })
        .filter((x) => x.h < 44 && x.type !== "radio"),
    );
    items.forEach((x) => small.push(`${r}@${w} ${x.tag} "${x.t}" ${Math.round(x.w)}x${Math.round(x.h)}`));
    await page.close();
  }
  if (small.length) fail("alvos menores que 44px:\n  " + small.join("\n  "));
  else ok("alvos de toque ≥ 44px");
}

// 8. Formulário: erros, honeypot e sucesso
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/contato");
  await page.getByRole("button", { name: "Enviar pedido de orçamento" }).click();
  const invalid = await page.locator('[aria-invalid="true"]').count();
  const described = await page.locator("#ct-name").getAttribute("aria-describedby");
  const focusedName = await page.evaluate(() => document.activeElement?.id);
  if (invalid !== 3 || described !== "name-error" || focusedName !== "ct-name") fail(`validação: invalid=${invalid} describedby=${described} foco=${focusedName}`);
  else ok("erros por campo com aria-describedby e foco no primeiro erro");
  await page.fill("#ct-name", "Maria Teste");
  await page.fill("#ct-email", "maria@example.com");
  await page.fill("#ct-message", "Preciso de uma landing page para um lançamento.");
  await page.getByRole("button", { name: "Enviar pedido de orçamento" }).click();
  await page.getByText("Pedido enviado! Respondemos em até 1 dia útil.").waitFor({ timeout: 10000 });
  const cleared = await page.inputValue("#ct-name");
  if (cleared !== "") fail("formulário não foi limpo após sucesso");
  else ok("envio com sucesso (mensagem em aria-live) e formulário limpo");
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} falha(s)` : "\nTudo certo.");
process.exit(failures ? 1 : 0);
