"""Compara a altura total de cada screenshot com a referência correspondente."""
from pathlib import Path
from PIL import Image

for ref in sorted(Path("keelcode-site-handoff/referencias/imagens").glob("*.jpg")):
    cur = Path("screenshots") / (ref.stem + ".png")
    if not cur.exists():
        continue
    rh = Image.open(ref).height
    ch = Image.open(cur).height
    print(f"{ref.stem:55} ref={rh:5} cur={ch:5} diff={ch - rh:+5}")
