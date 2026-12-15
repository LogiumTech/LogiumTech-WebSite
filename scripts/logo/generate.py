"""Gera os SVGs do logo "Órbita" da Logium Tech.

Uso: python scripts/logo/generate.py
Saída: logium-site-handoff/logo/*.svg, public/logo/*.svg, public/favicon.svg
       e components/brand/logo-paths.ts (contornos do wordmark usados no site).

Fontes (OFL): Space Grotesk 700 e Inter 600, instâncias estáticas em scripts/logo/fonts/.
O wordmark é convertido em curvas com shaping do HarfBuzz (inclui kerning).
"""
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = Path(__file__).resolve().parent / "fonts"
OUT_HANDOFF = ROOT / "logium-site-handoff" / "logo"
OUT_PUBLIC = ROOT / "public" / "logo"

# Cores por fundo (BARRA, ACENTO)
LIGHT = ("#0B1F22", "#0F766E")
DARK = ("#F1F5F9", "#2DD4BF")
TEAL = ("#FFFFFF", "#FFFFFF")  # sobre #0F766E (para materiais fora do site)

# Desenho aprovado (viewBox 0 0 64 64). Não alterar.
SYMBOL = (
    '<path d="M4 36 C4 16 28 2 48 9" stroke="{a}" stroke-width="3" stroke-linecap="round"/>'
    '<path d="M24 20 V48 H44" stroke="{b}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
    '<circle cx="54" cy="12" r="5.5" fill="{a}"/>'
)
SYMBOL_SMALL = (
    '<path d="M18 10 V48 H42" stroke="{b}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
    '<circle cx="47" cy="16" r="8" fill="{a}"/>'
)

# Proporções na escala de um símbolo de 60px
SYMBOL_PX = 60
GAP_PX = 16
WORD_PX = 34          # "Logium"
WORD_TRACK = -0.02    # em
TECH_PX = 11          # "TECH" (não especificado; ~1/3 de "Logium")
TECH_TRACK = 0.34     # em
TECH_GAP = 5          # espaço entre "Logium" e "TECH"


def shape_text(font_file: Path, text: str, size: float, tracking_em: float):
    """Devolve (path_d, (xmin, ymin, xmax, ymax)) com origem na linha de base, y para baixo."""
    blob = hb.Blob.from_file_path(str(font_file))
    face = hb.Face(blob)
    hbfont = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": False})

    tt = TTFont(str(font_file))
    glyph_set = tt.getGlyphSet()
    upem = tt["head"].unitsPerEm
    scale = size / upem
    order = tt.getGlyphOrder()

    svg_pen = SVGPathPen(glyph_set, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    bounds_pen = BoundsPen(glyph_set)
    x = 0.0
    n = len(buf.glyph_infos)
    for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        name = order[info.codepoint]
        # Espelha o eixo y (fontes têm y para cima) e posiciona o glifo
        transform = (scale, 0, 0, -scale, x + pos.x_offset * scale, -pos.y_offset * scale)
        glyph_set[name].draw(TransformPen(svg_pen, transform))
        glyph_set[name].draw(TransformPen(bounds_pen, transform))
        x += pos.x_advance * scale
        if i < n - 1:
            x += tracking_em * size
    return svg_pen.getCommands(), bounds_pen.bounds


def build_wordmark():
    word_d, wb = shape_text(FONTS / "SpaceGrotesk-700.ttf", "Logium", WORD_PX, WORD_TRACK)
    tech_d, tb = shape_text(FONTS / "Inter-600.ttf", "TECH", TECH_PX, TECH_TRACK)
    # "TECH" fica 5px abaixo da parte mais baixa de "Logium" (o descendente do g)
    tech_dy = wb[3] + TECH_GAP - tb[1]
    top = wb[1]
    bottom = tb[3] + tech_dy
    left = min(wb[0], tb[0])
    right = max(wb[2], tb[2])
    return {
        "word_d": word_d,
        "tech_d": tech_d,
        "tech_dy": tech_dy,
        "top": top,
        "bottom": bottom,
        "left": left,
        "right": right,
    }


def svg(view_w, view_h, body, label="Logium Tech", w=None, h=None):
    size = f' width="{w}" height="{h}"' if w else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {view_w:g} {view_h:g}"{size} fill="none" '
        f'role="img" aria-label="{label}">{body}</svg>\n'
    )


def logo_svg(colors, wm):
    b, a = colors
    s = SYMBOL_PX / 64
    # Símbolo à esquerda, alinhado pelo centro vertical do quadro de 60px
    symbol = f'<g transform="scale({s:g})">{SYMBOL.format(a=a, b=b)}</g>'
    # Centro visual do símbolo (tinta de y 6 a 52.5 no quadro de 64), não o centro do quadro
    ink_center = (6 + 52.5) / 2 * s
    block_h = wm["bottom"] - wm["top"]
    ty = ink_center - block_h / 2 - wm["top"]
    tx = SYMBOL_PX + GAP_PX - wm["left"]
    word = (
        f'<g transform="translate({tx:.2f} {ty:.2f})">'
        f'<path fill="{b}" d="{wm["word_d"]}"/>'
        f'<path fill="{a}" transform="translate(0 {wm["tech_dy"]:.2f})" d="{wm["tech_d"]}"/>'
        f"</g>"
    )
    width = SYMBOL_PX + GAP_PX + (wm["right"] - wm["left"]) + 2
    return svg(round(width, 2), SYMBOL_PX, symbol + word), width, tx, ty


def main():
    OUT_HANDOFF.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    wm = build_wordmark()

    files = {
        "logium-symbol.svg": svg(64, 64, SYMBOL.format(a=LIGHT[1], b=LIGHT[0])),
        "logium-symbol-dark.svg": svg(64, 64, SYMBOL.format(a=DARK[1], b=DARK[0])),
        "logium-symbol-small.svg": svg(64, 64, SYMBOL_SMALL.format(a=LIGHT[1], b=LIGHT[0])),
        "logium-symbol-small-dark.svg": svg(64, 64, SYMBOL_SMALL.format(a=DARK[1], b=DARK[0])),
    }
    light_logo, width, tx, ty = logo_svg(LIGHT, wm)
    files["logium-logo.svg"] = light_logo
    files["logium-logo-dark.svg"] = logo_svg(DARK, wm)[0]

    favicon = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">'
        "<style>.b{stroke:#0B1F22}.a{fill:#0F766E}"
        "@media (prefers-color-scheme: dark){.b{stroke:#F1F5F9}.a{fill:#2DD4BF}}</style>"
        '<path class="b" d="M18 10 V48 H42" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
        '<circle class="a" cx="47" cy="16" r="8"/></svg>\n'
    )

    for name, content in files.items():
        (OUT_HANDOFF / name).write_text(content, encoding="utf-8")
        (OUT_PUBLIC / name).write_text(content, encoding="utf-8")
    (OUT_HANDOFF / "favicon.svg").write_text(favicon, encoding="utf-8")
    (ROOT / "public" / "favicon.svg").write_text(favicon, encoding="utf-8")

    # Contornos do wordmark para o componente <Logo/> do site (mesma geometria dos arquivos)
    ts = (
        "// Gerado por scripts/logo/generate.py. Não edite à mão.\n"
        "// Geometria do logo completo na escala de um símbolo de 60px.\n"
        f"export const LOGO_WIDTH = {width:.2f};\n"
        f"export const LOGO_HEIGHT = {SYMBOL_PX};\n"
        f"export const WORDMARK_X = {tx:.2f};\n"
        f"export const WORDMARK_Y = {ty:.2f};\n"
        f"export const TECH_DY = {wm['tech_dy']:.2f};\n"
        f'export const LOGIUM_PATH =\n  "{wm["word_d"]}";\n'
        f'export const TECH_PATH =\n  "{wm["tech_d"]}";\n'
    )
    (ROOT / "components" / "brand" / "logo-paths.ts").write_text(ts, encoding="utf-8")
    print(f"logo: {width:.1f} x {SYMBOL_PX}  wordmark em ({tx:.1f}, {ty:.1f})  bloco {wm['bottom']-wm['top']:.1f}px")


if __name__ == "__main__":
    main()
