"""
Builds public/fonts/df-capital-f.woff2: a one-glyph font with a hollow,
rounded capital "F" drawn to match STCaiyun (whose own "F" looks like "f").

It is used in front of STCaiyun with `unicode-range: U+0046`, so only the
capital F comes from here. The glyph is drawn from scratch with the same
proportions as STCaiyun's capital E (1000 units per em):
  cap height 701, outline 37, wall between arms 63, top-left radius ~205.

    pip install fonttools brotli shapely
    python scripts/make-capital-f.py
"""
import math
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import RecordingPen
from shapely.geometry import LineString, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

# ---- design parameters (font units) ----
CAP = 701          # cap height (same as STCaiyun E/D/L/T)
LEFT = 31          # left edge
STEM_R = 232       # right edge of the stem
TOP_R = 464        # right end of the top arm
MID_R = 440        # right end of the middle arm (a bit shorter, like E)
SLIT_Y = 451       # wall between top and middle arm (centre)
MID_BOTTOM = 248   # bottom of the middle arm
OUTLINE = 37       # outline thickness
WALL = 63          # thickness of the wall between arms
ADVANCE = 481      # same advance width as STCaiyun's F


def rounded_box(x0, y0, x1, y1, tl=0, tr=0, br=0, bl=0, seg=24):
    """Rectangle with an individual radius per corner (y up)."""
    pts = []

    def arc(cx, cy, r, a0, a1):
        for i in range(seg + 1):
            a = math.radians(a0 + (a1 - a0) * i / seg)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))

    arc(x1 - tr, y1 - tr, tr, 0, 90) if tr else pts.append((x1, y1))
    arc(x0 + tl, y1 - tl, tl, 90, 180) if tl else pts.append((x0, y1))
    arc(x0 + bl, y0 + bl, bl, 180, 270) if bl else pts.append((x0, y0))
    arc(x1 - br, y0 + br, br, 270, 360) if br else pts.append((x1, y0))
    return Polygon(pts)


# silhouette: stem + top arm + middle arm
stem = rounded_box(LEFT, 0, STEM_R, CAP, tl=150, bl=110, br=36)
top_arm = rounded_box(LEFT, SLIT_Y, TOP_R, CAP, tl=205, tr=40, br=30)
mid_arm = rounded_box(LEFT, MID_BOTTOM, MID_R, SLIT_Y, tr=30, br=40)
silhouette = unary_union([stem, top_arm, mid_arm])
silhouette = silhouette.buffer(22).buffer(-22)  # soften the inside corners

# hole: silhouette inset by the outline, split by the wall between the arms
wall = LineString([(STEM_R - 6, SLIT_Y), (TOP_R + 50, SLIT_Y)]).buffer(WALL / 2)
hole = silhouette.buffer(-OUTLINE).difference(wall)
hole = hole.buffer(-6).buffer(6)

ink = orient(silhouette.difference(hole), sign=-1.0)  # TrueType: outer clockwise
assert ink.geom_type == "Polygon", ink.geom_type


def draw(pen, ring):
    coords = list(ring.coords)[:-1]
    pen.moveTo(tuple(round(v) for v in coords[0]))
    for c in coords[1:]:
        pen.lineTo(tuple(round(v) for v in c))
    pen.closePath()


pen = TTGlyphPen(None)
draw(pen, ink.exterior)
for interior in ink.interiors:
    draw(pen, interior)
glyph_f = pen.glyph()

notdef = TTGlyphPen(None).glyph()

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder([".notdef", "F"])
fb.setupCharacterMap({ord("F"): "F"})
fb.setupGlyf({".notdef": notdef, "F": glyph_f})
xmin = int(min(x for x, _ in ink.exterior.coords))
fb.setupHorizontalMetrics({".notdef": (500, 0), "F": (ADVANCE, xmin)})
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
print(f"wrote {out} ({out.stat().st_size} bytes), contours: 1 outer + {len(ink.interiors)} hole(s)")
