"""Monta referência (esquerda) x implementação (direita) em pedaços para revisão visual.
Uso: python scripts/compare.py <nome-sem-extensão> [escala] [altura_do_pedaco]
Ex.: python scripts/compare.py 01-inicio--desktop-claro 0.5 1600
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

name = sys.argv[1]
scale = float(sys.argv[2]) if len(sys.argv) > 2 else 0.5
chunk = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
out_dir = Path(sys.argv[4]) if len(sys.argv) > 4 else Path("screenshots/compare")
out_dir.mkdir(parents=True, exist_ok=True)

ref = Image.open(f"keelcode-site-handoff/referencias/imagens/{name}.jpg").convert("RGB")
cur = Image.open(f"screenshots/{name}.png").convert("RGB")
w = ref.width
if cur.width != w:
    cur = cur.resize((w, round(cur.height * w / cur.width)))
h = max(ref.height, cur.height)
gap = 12
canvas = Image.new("RGB", (w * 2 + gap, h), (255, 0, 255))
canvas.paste(ref, (0, 0))
canvas.paste(cur, (w + gap, 0))
canvas = canvas.resize((round(canvas.width * scale), round(canvas.height * scale)))
print(f"ref={ref.height}px cur={cur.height}px")
for i, y in enumerate(range(0, canvas.height, chunk)):
    part = canvas.crop((0, y, canvas.width, min(canvas.height, y + chunk)))
    p = out_dir / f"{name}_{i}.jpg"
    part.save(p, quality=82)
    print(p)
