"""Paint the ground of the Guandu battlefields for close views: public/geo/guandu-ground.webp

Input: elevation tiles (Terrarium, the same set the app's relief uses). Usage:
  python3 scripts/paint_ground.py --urls          print a curl config for the tiles
  python3 scripts/paint_ground.py TILES_FOLDER    paint from the downloaded tiles
Needs numpy and Pillow.

The plain is almost flat, so ordinary relief shading shows nothing but modern villages. This keeps the real
shape of the land, stretches its height, and takes out what was not there in 200: the villages, and the raised
beds the Yellow River built later. The gap is filled from the land on both sides.

Nothing is added: no noise, no texture. Marshes, dunes and streams are drawn as map shapes, so they stay sharp at any zoom.
"""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

Z = 10
WEST, SOUTH, EAST, NORTH = 112.95, 34.12, 115.75, 36.25
SCALE = 1.2
fx = lambda lon: (lon + 180) / 360 * 2**Z
fy = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2**Z
X0, X1, Y0, Y1 = int(fx(WEST)), int(fx(EAST)), int(fy(NORTH)), int(fy(SOUTH))
px = lambda p: ((fx(p[0]) - X0) * 256, (fy(p[1]) - Y0) * 256)
KM = 256 * 2**Z / 40075 / math.cos(math.radians(35))  # pixels in a kilometer

if sys.argv[1] == '--urls':
    for x in range(X0, X1 + 1):
        for y in range(Y0, Y1 + 1):
            print(f'url = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png"\noutput = "{Z}_{x}_{y}.png"')
    sys.exit()

def blur(a, sigma):
    """Gaussian blur by FFT, with mirrored edges. Wide blurs work on a smaller copy."""
    if sigma > 12:
        k = int(sigma / 5); h, w = a.shape; size = (max(1, w // k), max(1, h // k))
        small = np.asarray(Image.fromarray(a.astype('float32')).resize(size, Image.BOX)).astype(float)
        return np.asarray(Image.fromarray(blur(small, sigma / k).astype('float32')).resize((w, h), Image.BICUBIC)).astype(float)
    n = int(sigma * 3) + 1
    p = np.pad(a, n, mode='reflect')
    gy = np.exp(-2 * (math.pi * sigma * np.fft.fftfreq(p.shape[0]))**2)[:, None]
    gx = np.exp(-2 * (math.pi * sigma * np.fft.rfftfreq(p.shape[1]))**2)[None]
    return np.fft.irfft2(np.fft.rfft2(p) * gy * gx, p.shape)[n:-n, n:-n]

def extreme(a, r, f):
    """Lowest or highest value within r pixels, in a round window."""
    p = np.pad(a, r, mode='edge'); out = a.copy(); h, w = a.shape
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy <= r * r: out = f(out, p[r + dy:r + dy + h, r + dx:r + dx + w])
    return out

def shape(size, draw):
    im = Image.new('L', size, 0); draw(ImageDraw.Draw(im)); return np.asarray(im).astype(float) / 255

tiles = sys.argv[1]
H = np.zeros(((Y1 - Y0 + 1) * 256, (X1 - X0 + 1) * 256))
for x in range(X0, X1 + 1):
    for y in range(Y0, Y1 + 1):
        a = np.asarray(Image.open(f'{tiles}/{Z}_{x}_{y}.png').convert('RGB')).astype(float)
        H[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
size = (H.shape[1], H.shape[0])

# Villages are small bumps: an opening removes anything raised and narrower than about 1.7 km.
plain = 1 / (1 + np.exp((blur(H, 6) - 125) / 12))
H = H * (1 - plain) + blur(extreme(extreme(H, 7, np.minimum), 7, np.maximum), 3) * plain

# Beds the river built after it left its old course: today's, and the Ming and Qing one toward the southeast.
later = [([(112.8, 34.88), (113.3, 34.93), (113.7, 34.925), (114.0, 34.915), (114.35, 34.895), (114.62, 34.87), (114.8, 34.86)], 10.5),
         ([(114.75, 34.86), (114.83, 34.98), (114.9, 35.1), (115.02, 35.24), (115.2, 35.4), (115.45, 35.58), (115.8, 35.82)], 12),
         ([(114.75, 34.86), (115.0, 34.8), (115.2, 34.72), (115.45, 34.64), (115.85, 34.56)], 15),
         # A raised fan beside the old bed east of Baima, most likely left by later floods.
         ([(114.71, 35.655), (114.8, 35.655), (114.92, 35.66), (115.0, 35.69)], 6)]
def beds(g):
    for line, km in later:
        g.line([px(p) for p in line], fill=255, width=int(2 * km * KM), joint='curve')
        for p in line:
            x, y = px(p); r = km * KM; g.ellipse((x - r, y - r, x + r, y + r), fill=255)
gap = shape(size, beds) * (blur(H, 6) < 135)
known = 1 - (gap > .5)
fill = np.zeros_like(H); got = np.zeros_like(H)
for s in (110, 60, 30, 14, 7):  # nearer land counts for more
    w = blur(known, s); v = blur(H * known, s) / np.maximum(w, 1e-6); k = np.clip(w * 2.2, 0, 1)
    fill = np.where(got > 0, fill * (1 - k) + v * k, v); got[:] = 1
soft = np.clip(blur(1 - known, 5), 0, 1)
H = H * (1 - soft) + blur(fill, 5) * soft

W2, H2 = int(size[0] * SCALE), int(size[1] * SCALE)
up = lambda a: np.asarray(Image.fromarray(a.astype('float32')).resize((W2, H2), Image.BICUBIC)).astype(float)
Hu = up(H); flat = up(plain); K = KM * SCALE

def light(h, metres, s):
    """Slope toward a northwest sun, with heights stretched by `metres`."""
    gy, gx = np.gradient(blur(h, s)); t = (gx + gy) * metres
    return t / np.sqrt(1 + t * t)
def swell(h, metres, s):
    """The same for level ground. Steep slopes drop out, since the hills are lit on their own."""
    gy, gx = np.gradient(blur(h, s)); t = (gx + gy) * metres
    return t / np.sqrt(1 + t * t) * np.exp(-(np.hypot(gx, gy) * metres / 2.2)**2)
hills = light(Hu, .055, 1.0)
low = np.where(flat > .02, np.minimum(Hu, 140), 140)
plains = .3 * swell(low, 1.2, 5) + .5 * swell(low, 1.2, 12)
lit = hills * (1 - flat) + np.clip(plains, -1, 1) * flat

# Height against the land around it: low ground is damp and darker, rises are dry and pale.
rel = np.clip((blur(low, 3) - blur(low, 9 * K)) / 3.2, -1.4, 1.4)
damp = np.clip(-rel, 0, 1) * flat; dry = np.clip(rel, 0, 1) * flat

R = np.zeros((H2, W2, 3)); A = np.zeros((H2, W2))
def lay(color, alpha):
    global R, A
    alpha = np.clip(alpha, 0, 1); out = alpha + A * (1 - alpha)
    R = (np.array(color)[None, None] * alpha[..., None] + R * (A * (1 - alpha))[..., None]) / np.maximum(out, 1e-6)[..., None]; A = out
lay((70, 84, 62), .20 * damp)
lay((226, 199, 146), .16 * dry)

lay((38, 25, 16), .66 * np.clip(-lit, 0, 1))
lay((250, 226, 178), .50 * np.clip(lit, 0, 1))

# Fade out at the edges, then trim to the bounds.
l, t = [int(v * SCALE) for v in px((WEST, NORTH))]; r, b = [int(v * SCALE) for v in px((EAST, SOUTH))]
R, A = R[t:b, l:r], A[t:b, l:r]
yy, xx = np.mgrid[0:b - t, 0:r - l]
d = np.minimum(np.minimum(xx, r - l - 1 - xx), np.minimum(yy, b - t - 1 - yy)) / (14 * K)
A = A * np.clip(d, 0, 1)**1.5
out = Image.fromarray(np.dstack([R, A * 255]).clip(0, 255).astype('uint8'), 'RGBA')
path = os.path.join(os.path.dirname(__file__), '..', 'public', 'geo', 'guandu-ground.webp')
out.save(path, quality=62, alpha_quality=55, method=4)
print(out.size, os.path.getsize(path) // 1024, 'KB', 'bounds', WEST, SOUTH, EAST, NORTH)
