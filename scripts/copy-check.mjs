// Confere se cada texto do CONTEUDO.md aparece exatamente na página PT correspondente.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const md = readFileSync("logium-site-handoff/docs/CONTEUDO.md", "utf8");
const pages = md.split(/^## /m).slice(1);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
let missing = 0;
let checked = 0;

for (const block of pages) {
  const route = block.match(/Rota PT: `([^`]+)`/)?.[1];
  const isGlobal = block.startsWith("Global");
  if (!route && !isGlobal) continue;
  await page.goto(BASE + (route || "/"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
  // textContent: o texto como está no HTML, sem o text-transform do CSS (os rótulos ficam em maiúsculas)
  const text = (await page.evaluate(() => [...document.querySelectorAll("body *")].filter((el) => !el.children.length).map((el) => el.textContent).join("\n") + "\n" +
    [...document.querySelectorAll("input,textarea")].map((e) => e.placeholder).join("\n") + "\n" +
    [...document.querySelectorAll("option")].map((o) => o.textContent).join("\n"))).replace(/\s+/g, " ");

  const strings = [];
  for (const line of block.split("\n")) {
    if (/Rota PT|Imagens:|Imagem|Visual:|Breadcrumb:|Card clicável|Chips de tecnologia|Resposta:\*\*\s*$/.test(line)) continue;
    let m = line.match(/^\s*-\s+\*\*[^*]+:\*\*\s+(.+)$/);
    if (m) {
      let v = m[1].replace(/\s+→\s+\S+$/, "").trim();
      // "Etapa 01: Título — Texto"
      const step = v.split(" — ");
      if (/Etapa \d+/.test(line) && step.length === 2) { strings.push(step[0], step[1]); continue; }
      if (/Campo:/.test(line)) {
        const [label, rest] = v.split(" — ");
        strings.push(label.replace(/ \(opcional\)$/, ""));
        const ph = rest?.match(/placeholder: "(.+)"/)?.[1];
        if (ph) strings.push(ph);
        const opts = rest?.match(/opções: (.+)/)?.[1];
        if (opts) strings.push(...opts.split(" / "));
        continue;
      }
      if (/Opção \(card de rádio\)/.test(line)) { strings.push(...v.split(" — ")); continue; }
      strings.push(v.replace(/^"|"$/g, ""));
      continue;
    }
    m = line.match(/^\s{2,}-\s+(.+)$/);
    if (m && !/\*\*/.test(m[1])) strings.push(m[1].trim());
  }
  for (const s of strings) {
    if (isGlobal) continue;
    checked++;
    if (!text.includes(s.replace(/\s+/g, " "))) { missing++; console.log(`AUSENTE em ${route}: "${s}"`); }
  }
}
await browser.close();
console.log(`${checked} textos conferidos, ${missing} ausentes`);
