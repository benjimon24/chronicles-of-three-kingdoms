"""Paint the two maps on the start page: public/cover/han.webp and public/cover/realms.webp

Usage:
  python3 scripts/paint_cover.py --urls                  print a curl config for the elevation tiles
  python3 scripts/paint_cover.py TILES_FOLDER GEO_JSON   paint from the downloaded tiles
GEO_JSON comes from scripts/cover_geo.ts. Needs numpy and Pillow.
Both maps share the same relief, so one can fade into the other: the Han empire, then Wei, Shu and Wu.
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

Z, W, E, S, N = 6, 79.0, 128.5, 17.0, 45.6
fx = lambda lon: (lon + 180) / 360 * 2**Z * 256
fy = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2**Z * 256
x0, x1, y0, y1 = (int(v) for v in (fx(W), fx(E), fy(N), fy(S)))
T = lambda v: v // 256
if sys.argv[1] == '--urls':
    for x in range(T(x0), T(x1) + 1):
        for y in range(T(y0), T(y1) + 1):
            print(f'url = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png"\noutput = "{Z}_{x}_{y}.png"')
    sys.exit()
H = np.zeros(((T(y1) - T(y0) + 1) * 256, (T(x1) - T(x0) + 1) * 256))
for x in range(T(x0), T(x1) + 1):
    for y in range(T(y0), T(y1) + 1):
        a = np.asarray(Image.open(f'{sys.argv[1]}/{Z}_{x}_{y}.png').convert('RGB')).astype(float)
        H[(y - T(y0)) * 256:(y - T(y0) + 1) * 256, (x - T(x0)) * 256:(x - T(x0) + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
H = H[y0 - T(y0) * 256:y1 - T(y0) * 256, x0 - T(x0) * 256:x1 - T(x0) * 256]
h, w = H.shape
geo = json.load(open(sys.argv[2])); root = os.path.join(os.path.dirname(__file__), '..')
AA = 2
P = lambda p: ((fx(p[0]) - x0) * AA, (fy(p[1]) - y0) * AA)
def mask(draw):
    im = Image.new('L', (w * AA, h * AA), 0); draw(ImageDraw.Draw(im)); return im.resize((w, h), Image.LANCZOS)
arr = lambda im: np.asarray(im).astype(float) / 255
soft = lambda im, r: arr(im.filter(ImageFilter.GaussianBlur(r)))
def land(g):
    for f in json.load(open(root + '/public/geo/east_asia_land.geojson'))['features']:
        c = f['geometry']['coordinates']
        for poly in (c if f['geometry']['type'] == 'MultiPolygon' else [c]):
            g.polygon([P(p) for p in poly[0]], fill=255)
            for hole in poly[1:]: g.polygon([P(p) for p in hole], fill=0)
L = mask(land); landA = arr(L)
realm = {k: mask(lambda g: [g.polygon([P(p) for p in r], fill=255) for r in rings]) for k, rings in geo['realms'].items()}
def group(*ks):
    a = np.maximum.reduce([arr(realm[k]) for k in ks if k in realm]); return Image.fromarray((a * 255).astype('uint8'))
three = {'wei': group('wei'), 'shu': group('shu', *[k for k in realm if k.startswith('nanzhong')]), 'wu': group('wu')}
# Closing hides the hairlines where neighbors meet.
han = Image.fromarray((np.maximum.reduce([arr(m) for m in three.values()]) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))
# Inland frontiers fade out, since no line marked them. Coasts stay sharp.
k = np.clip((soft(Image.fromarray((np.maximum(arr(han), 1 - landA) * 255).astype('uint8')), 13) - .42) / .5, 0, 1)
frontier = k * k * (3 - 2 * k)

gy, gx = np.gradient(np.maximum(H, 0)); t = (gx + gy) * .0032
light = t / np.sqrt(1 + t * t)
C = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)
def mix(a, b, k): return a * (1 - k[..., None]) + b * k[..., None]
def lines(g):
    for r in geo['rivers']:
        for l in (r['coordinates'] if r['type'] == 'MultiLineString' else [r['coordinates']]): g.line([P(p) for p in l], fill=255, width=3, joint='curve')
    g.line([P(p) for p in geo['river']], fill=255, width=3, joint='curve')
rivers = arr(mask(lines))
def paint(fills, name):
    img = np.broadcast_to(C('#33322a'), (h, w, 3)).copy()
    for m, color, edge in fills:
        a = arr(m) * frontier; img = mix(img, C(color), a)
        # A brighter rim inside each border, like a wash of ink that pooled at the edge.
        rim = np.clip(arr(m) - soft(m, 7), 0, 1) * a * frontier; img = mix(img, C(edge), np.clip(rim * 1.1, 0, .6))
    img = mix(img, C('#0b0f0c'), np.clip(-light, 0, 1) * .78)
    img = mix(img, C('#ffe9bd'), np.clip(light, 0, 1) * .42)
    inside = np.maximum.reduce([arr(m) for m, *_ in fills]) * frontier
    img = mix(img, C('#8fd4cd'), rivers * (.12 + .6 * inside))
    glow = np.clip(soft(L, 9) * 1.5, 0, 1)
    sea = mix(np.broadcast_to(C('#0a1a1e'), (h, w, 3)), C('#1d4147'), glow * .8)
    img = mix(sea, img, landA)
    os.makedirs(root + '/public/cover', exist_ok=True); p = f'{root}/public/cover/{name}.webp'
    Image.fromarray(img.clip(0, 255).astype('uint8')).save(p, quality=78, method=6); print(name, (w, h), os.path.getsize(p) // 1024, 'KB')
paint([(han, '#96753f', '#efc987')], 'han')
paint([(three['wei'], '#2c5a96', '#8db9ee'), (three['shu'], '#2f7a4c', '#92dba8'), (three['wu'], '#a23c31', '#f3a093')], 'realms')
for k, p in (('wei', (113.5, 36.2)), ('shu', (104.6, 30.2)), ('wu', (115.2, 27.0))):
    print(k, f'{(fx(p[0]) - x0) / w:.4f} {(fy(p[1]) - y0) / h:.4f}')
