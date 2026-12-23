"""Makes the game's lettering from Pixelify Sans Bold: only the letters the game uses, with B, C, G and e redrawn.

As drawn, those close up under an outline: B reads as G, C as 0, and a small e as o. The new shapes keep to the font's own grid.

    python3 scripts/font.py        needs fontTools and brotli
"""
from pathlib import Path

from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

APP = Path(__file__).resolve().parent.parent
SOURCE = APP.parent / "outside/assets/fonts/PixelifySans-Bold.ttf"
OUT = APP / "src/fonts/pixelify-sans-bold.woff2"
KEPT = [*range(0x20, 0x7F), 0xA0, 0xB0, 0x2019]

SHAPES = {
    # Square on the left like D, with a waist cut into the right.
    "B": [
        [(61, -11), (61, 638), (453, 638), (453, 552), (542, 552), (542, 362), (453, 362), (453, 265), (542, 265), (542, 74), (453, 74), (453, -11)],
        [(188, 125), (414, 125), (414, 265), (188, 265)],
        [(188, 362), (414, 362), (414, 501), (188, 501)],
    ],
    "C": [
        [(149, -11), (149, 74), (61, 74), (61, 552), (149, 552), (149, 638), (453, 638), (453, 552), (542, 552), (542, 416), (414, 416), (414, 501), (188, 501), (188, 125), (414, 125), (414, 211), (542, 211), (542, 74), (453, 74), (453, -11)],
    ],
    "G": [
        [(149, -11), (149, 74), (61, 74), (61, 552), (149, 552), (149, 638), (453, 638), (453, 552), (542, 552), (542, 440), (414, 440), (414, 501), (188, 501), (188, 125), (414, 125), (414, 211), (301, 211), (301, 297), (542, 297), (542, 74), (453, 74), (453, -11)],
    ],
    "e": [
        [(149, -11), (149, 74), (61, 74), (61, 381), (149, 381), (149, 467), (453, 467), (453, 381), (542, 381), (542, 180), (188, 180), (188, 100), (505, 100), (505, -11)],
        [(188, 262), (414, 262), (414, 360), (188, 360)],
    ],
}

font = TTFont(SOURCE)
names = font.getBestCmap()
for letter, contours in SHAPES.items():
    pen = TTGlyphPen(None)
    for contour in contours:
        pen.moveTo(contour[0])
        for point in contour[1:]:
            pen.lineTo(point)
        pen.closePath()
    font["glyf"][names[ord(letter)]] = pen.glyph()

options = subset.Options()
options.flavor = "woff2"
options.hinting = False
options.layout_features = ["kern"]
cut = subset.Subsetter(options)
cut.populate(unicodes=KEPT)
cut.subset(font)
subset.save_font(font, OUT, options)
print(OUT.name, OUT.stat().st_size, "bytes")
