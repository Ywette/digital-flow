"""
Builds public/fonts/df-capital-f.woff2: a one-glyph font with a hollow,
rounded capital "F" drawn to match STCaiyun (whose own "F" looks like "f").

It is used in front of STCaiyun with `unicode-range: U+0046`, so only the
capital F comes from here. It keeps STCaiyun's cap height and outline weight,
with a rounded upper-left shoulder, straight bars and an open notch.

    pip install fonttools brotli
    python scripts/make-capital-f.py
"""
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
CAP = 701
LEFT = 31
RIGHT = 567
STROKE = 37
ADVANCE = RIGHT + 17

pen = TTGlyphPen(None)

# Clockwise outer edge. The two bars share a square right edge.
pen.moveTo((LEFT, 0))
pen.lineTo((LEFT, 460))
pen.qCurveTo((LEFT, 560), (99, 630))
pen.qCurveTo((168, CAP), (263, CAP))
pen.lineTo((RIGHT, CAP))
pen.lineTo((RIGHT, 467))
pen.lineTo((283, 467))
pen.qCurveTo((265, 467), (265, 457))
pen.qCurveTo((265, 447), (283, 447))
pen.lineTo((RIGHT, 447))
pen.lineTo((RIGHT, 247))
pen.lineTo((294, 247))
pen.qCurveTo((269, 247), (269, 222))
pen.lineTo((269, 0))
pen.closePath()

# Counterclockwise inner edge. The hollow stays continuous around the notch.
pen.moveTo((LEFT + STROKE, STROKE))
pen.lineTo((269 - STROKE, STROKE))
pen.lineTo((269 - STROKE, 222))
pen.qCurveTo((269 - STROKE, 284), (294, 284))
pen.lineTo((RIGHT - STROKE, 284))
pen.lineTo((RIGHT - STROKE, 430))
pen.lineTo((283, 430))
pen.qCurveTo((231, 430), (231, 457))
pen.qCurveTo((231, 484), (283, 484))
pen.lineTo((RIGHT - STROKE, 484))
pen.lineTo((RIGHT - STROKE, CAP - STROKE))
pen.lineTo((263, CAP - STROKE))
pen.qCurveTo((183, CAP - STROKE), (125, 604))
pen.qCurveTo((LEFT + STROKE, 545), (LEFT + STROKE, 460))
pen.closePath()

glyph_f = pen.glyph()

notdef = TTGlyphPen(None).glyph()

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder([".notdef", "F"])
fb.setupCharacterMap({ord("F"): "F"})
fb.setupGlyf({".notdef": notdef, "F": glyph_f})
fb.setupHorizontalMetrics({".notdef": (500, 0), "F": (ADVANCE, LEFT)})
# vertical metrics copied from STCaiyun so the line box does not change
fb.setupHorizontalHeader(ascent=810, descent=-226, lineGap=0)
fb.setupNameTable({"familyName": "DF Capital F", "styleName": "Regular"})
fb.setupOS2(
    sTypoAscender=800, sTypoDescender=-200, sTypoLineGap=144,
    usWinAscent=810, usWinDescent=226, sCapHeight=CAP, sxHeight=500,
)
fb.setupPost()
fb.font.flavor = "woff2"

out = Path(__file__).resolve().parent.parent / "public" / "fonts" / "df-capital-f.woff2"
fb.save(str(out))
print(f"wrote {out} ({out.stat().st_size} bytes)")
