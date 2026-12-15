// Gera os PNGs da marca a partir dos SVGs (rode antes: python scripts/logo/generate.py).
// Uso: node scripts/logo/render.mjs [--preview <arquivo.png>]
// Saída: logium-site-handoff/logo/png/* e public/ (favicon.ico, apple-touch-icon, ícones do manifest, og-image).
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const LOGO = `${ROOT}/logium-site-handoff/logo`;
const PNG = `${LOGO}/png`;
const PUBLIC = `${ROOT}/public`;
mkdirSync(PNG, { recursive: true });

const read = (f) => readFileSync(`${LOGO}/${f}`, "utf8");
const inter = readFileSync(`${ROOT}/scripts/logo/fonts/Inter-400.ttf`).toString("base64");

// Símbolo simplificado: L com elétron. Ink (com espessura do traço) vai de x 13..55 e y 5..53.
const SMALL = (b, a) =>
  `<path d="M18 10 V48 H42" stroke="${b}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="47" cy="16" r="8" fill="${a}"/>`;
const INK = { x0: 13, x1: 55, y0: 5, y1: 53 };

/** Ícone quadrado: fundo, raio opcional e símbolo ocupando `share` da largura, centralizado pela tinta. */
function iconSvg(size, { bg, radius = 0, share = 0.6 }) {
  const s = (size * share) / (INK.x1 - INK.x0);
  const tx = size / 2 - ((INK.x0 + INK.x1) / 2) * s;
  const ty = size / 2 - ((INK.y0 + INK.y1) / 2) * s;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">` +
    `<rect width="${size}" height="${size}" rx="${size * radius}" fill="${bg}"/>` +
    `<g transform="translate(${tx} ${ty}) scale(${s})">${SMALL("#F1F5F9", "#2DD4BF")}</g></svg>`
  );
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function shot(html, w, h, out, { transparent = false } = {}) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(
    `<!doctype html><html><head><style>
      @font-face{font-family:InterLocal;src:url(data:font/ttf;base64,${inter})}
      html,body{margin:0;padding:0;background:transparent}
    </style></head><body>${html}</body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
  console.log(out.replace(ROOT + "/", ""));
}

const preview = process.argv.indexOf("--preview");
if (preview > -1) {
  const out = process.argv[preview + 1];
  const html = `
  <div style="display:flex;flex-direction:column;width:900px">
    <div style="background:#fff;padding:32px;display:flex;gap:40px;align-items:center">
      ${read("logium-logo.svg").replace("<svg ", '<svg height="120" ')}
      ${read("logium-symbol.svg").replace("<svg ", '<svg height="120" ')}
      ${read("logium-symbol-small.svg").replace("<svg ", '<svg height="64" ')}
      ${read("logium-symbol-small.svg").replace("<svg ", '<svg height="32" ')}
    </div>
    <div style="background:#071416;padding:32px;display:flex;gap:40px;align-items:center">
      ${read("logium-logo-dark.svg").replace("<svg ", '<svg height="120" ')}
      ${read("logium-symbol-dark.svg").replace("<svg ", '<svg height="120" ')}
      ${read("logium-symbol-small-dark.svg").replace("<svg ", '<svg height="64" ')}
      ${read("logium-symbol-small-dark.svg").replace("<svg ", '<svg height="32" ')}
    </div>
    <div style="background:#0F766E;padding:24px 32px;display:flex;gap:24px;align-items:center">
      ${iconSvg(96, { bg: "#0B1F22", radius: 0.22 })} ${iconSvg(96, { bg: "#0B1F22", share: 0.48 })} ${iconSvg(32, { bg: "#0B1F22", radius: 0.22, share: 0.7 })}
    </div>
  </div>`;
  await shot(html, 900, 520, out);
  await browser.close();
  process.exit(0);
}

// Ícones do manifest: fundo #0B1F22, raio de 22% e símbolo em ~60% da largura
for (const size of [192, 512]) {
  await shot(iconSvg(size, { bg: "#0B1F22", radius: 0.22 }), size, size, `${PNG}/icon-${size}.png`, { transparent: true });
}
// Maskable: fundo cheio e símbolo menor, dentro da zona segura (círculo de 80%)
await shot(iconSvg(512, { bg: "#0B1F22", share: 0.48 }), 512, 512, `${PNG}/icon-maskable-512.png`);
// apple-touch-icon: fundo opaco sem raio (o iOS aplica a máscara)
await shot(iconSvg(180, { bg: "#0B1F22" }), 180, 180, `${PNG}/apple-touch-icon.png`);
// favicon.ico 32px: versão com fundo, legível em abas claras e escuras
for (const size of [16, 32, 48]) {
  await shot(iconSvg(size, { bg: "#0B1F22", radius: 0.22, share: 0.7 }), size, size, `${PNG}/favicon-${size}.png`, { transparent: true });
}

// Logos em PNG @2x (para documentos e redes)
for (const [file, bg] of [["logium-logo.svg", null], ["logium-logo-dark.svg", null]]) {
  const svg = read(file).replace("<svg ", '<svg height="120" ');
  const w = Math.ceil((parseFloat(svg.match(/viewBox="0 0 ([\d.]+)/)[1]) / 60) * 120);
  await shot(`<div style="display:flex">${svg}</div>`, w, 120, `${PNG}/${file.replace(".svg", "@2x.png")}`, { transparent: !bg });
}

// Imagem OG 1200×630
const og = `
<div style="width:1200px;height:630px;background:#071416;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px">
  ${read("logium-logo-dark.svg").replace("<svg ", '<svg height="150" ')}
  <div style="font-family:InterLocal;font-size:34px;color:#A3B4B6;letter-spacing:-0.005em">Sites, landing pages e sistemas sob medida</div>
</div>`;
await shot(og, 1200, 630, `${PNG}/og-image.png`);
await browser.close();

// Copia para public/ e monta o favicon.ico (16/32/48)
for (const f of ["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "og-image.png"]) {
  copyFileSync(`${PNG}/${f}`, `${PUBLIC}/${f}`);
}
console.log("ok");
