from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import json, sys

FONT = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap(); hmtx = f['hmtx']; upm = f['head'].unitsPerEm

def text_path(text, x, baseline, size, tracking=0):
    """Outline `text` at (x, baseline) and return (svg path d, end x)."""
    s = size / upm
    pen = SVGPathPen(gs)
    for ch in text:
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, x, baseline))
        gs[g].draw(tp)
        x += hmtx[g][0] * s + tracking
    return pen.getCommands(), x

# Mark: house with chimney, shield with a tick (100 x 100 box)
def mark(house, shield):
    return f'''<g fill="none" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M6 47 50 12l44 35" stroke="{house}" stroke-width="9"/>
    <path d="M73 30V12h9v25" fill="{house}" stroke="none"/>
    <path d="M20 44v48h14M80 44v48H66" stroke="{house}" stroke-width="9"/>
    <path d="M50 31.5 70.5 39v19.5c0 15-9 26-20.5 32.5C38.5 84.5 29.5 73.5 29.5 58.5V39Z" stroke="{shield}" stroke-width="7" stroke-linejoin="round"/>
    <path d="m40 60 8 8 14-15" stroke="{shield}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>'''

SIZE = 56; BASE = 80; GAP = 16
d1, x1 = text_path('Secure Homes', 100 + GAP, BASE, SIZE, tracking=-0.6)
d2, x2 = text_path('NI', x1 + SIZE * 0.26, BASE, SIZE, tracking=-0.6)
W = round(x2 + 2)

def logo(house, text, accent, title='Secure Homes NI'):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 100" role="img" aria-label="{title}">
  <title>{title}</title>
  {mark(house, accent)}
  <path d="{d1}" fill="{text}"/>
  <path d="{d2}" fill="{accent}"/>
</svg>
'''

def mark_only(house, shield, bg=None):
    rect = f'<rect width="100" height="100" rx="18" fill="{bg}"/>' if bg else ''
    inner = mark(house, shield)
    if bg:  # shrink a little inside the rounded square
        inner = f'<g transform="translate(10 8) scale(.8)">{inner}</g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">{rect}{inner}</svg>\n'

NAVY, EMERALD, SOFT, WHITE = '#142638', '#16835d', '#6fd9aa', '#ffffff'
files = {
  'secure-homes-ni-logo.svg': logo(NAVY, NAVY, EMERALD),           # on light backgrounds
  'secure-homes-ni-logo-white.svg': logo(WHITE, WHITE, SOFT),      # on navy / dark backgrounds
  'secure-homes-ni-mark.svg': mark_only(NAVY, EMERALD),
  'secure-homes-ni-mark-white.svg': mark_only(WHITE, SOFT),
  'favicon.svg': mark_only(WHITE, SOFT, bg=NAVY),
}
for name, svg in files.items():
    open(name, 'w').write(svg)
print('width', W)
