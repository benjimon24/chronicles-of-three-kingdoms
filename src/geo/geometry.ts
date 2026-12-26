export type LngLat = [number, number];

/**
 * Generates a smooth quadratic Bezier arc between each pair of waypoints.
 * For 2-point routes, curvature offsets the midpoint perpendicular to the chord.
 * For multi-point routes, Catmull-Rom-inspired smoothing produces fluid campaign lines.
 */
export function buildCurvedArc(
  waypoints: LngLat[],
  curvature = 0.16,
  segmentsPerLeg = 28
): LngLat[] {
  if (waypoints.length < 2) return [...waypoints];

  if (waypoints.length === 2) {
    const [p0, p1] = waypoints;
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const mx = (p0[0] + p1[0]) / 2;
    const my = (p0[1] + p1[1]) / 2;
    const nx = -dy * curvature;
    const ny = dx * curvature;
    const ctrl: LngLat = [mx + nx, my + ny];

    const out: LngLat[] = [];
    for (let i = 0; i <= segmentsPerLeg; i++) {
      const t = i / segmentsPerLeg;
      const inv = 1 - t;
      out.push([
        inv * inv * p0[0] + 2 * inv * t * ctrl[0] + t * t * p1[0],
        inv * inv * p0[1] + 2 * inv * t * ctrl[1] + t * t * p1[1],
      ]);
    }
    return out;
  }

  // C1-continuous quadratic Bezier spline anchored at midpoints between interior waypoints
  const out: LngLat[] = [waypoints[0]];
  for (let i = 1; i < waypoints.length - 1; i++) {
    const startPt: LngLat =
      i === 1
        ? waypoints[0]
        : [(waypoints[i - 1][0] + waypoints[i][0]) / 2, (waypoints[i - 1][1] + waypoints[i][1]) / 2];
    const ctrl = waypoints[i];
    const endPt: LngLat =
      i === waypoints.length - 2
        ? waypoints[waypoints.length - 1]
        : [(waypoints[i][0] + waypoints[i + 1][0]) / 2, (waypoints[i][1] + waypoints[i + 1][1]) / 2];

    for (let s = 1; s <= segmentsPerLeg; s++) {
      const t = s / segmentsPerLeg;
      const inv = 1 - t;
      out.push([
        inv * inv * startPt[0] + 2 * inv * t * ctrl[0] + t * t * endPt[0],
        inv * inv * startPt[1] + 2 * inv * t * ctrl[1] + t * t * endPt[1],
      ]);
    }
  }
  return out;
}

/**
 * Slices a polyline from start up to normalized progress [0..1],
 * interpolating the tip position cleanly for smooth route animation.
 */
export function sliceArcByProgress(coords: LngLat[], progress: number): LngLat[] {
  if (coords.length < 2) return coords;
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) return coords;
  if (clamped <= 0) return [coords[0], coords[0]];

  const totalSegs = coords.length - 1;
  const scaled = clamped * totalSegs;
  const idx = Math.floor(scaled);
  const frac = scaled - idx;

  const result = coords.slice(0, idx + 1);
  if (idx < totalSegs && frac > 0) {
    const a = coords[idx];
    const b = coords[idx + 1];
    result.push([a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac]);
  }
  return result;
}

/**
 * Calculates clockwise screen-space bearing in degrees (0 = North, 90 = East)
 * from point a to point b, accounting for cosine latitude scaling.
 */
export function computeBearingDeg(from: LngLat, to: LngLat): number {
  const avgLatRad = (((from[1] + to[1]) / 2) * Math.PI) / 180;
  const dx = (to[0] - from[0]) * Math.cos(avgLatRad);
  const dy = to[1] - from[1];
  const rad = Math.atan2(dx, dy);
  return ((rad * 180) / Math.PI + 360) % 360;
}

/**
 * Returns the tip coordinate and bearing for placing a directional arrowhead
 * at the end of a route polyline.
 */
export function getRouteTipArrow(coords: LngLat[]): { point: LngLat; bearing: number } | null {
  if (coords.length < 2) return null;
  const tip = coords[coords.length - 1];
  const prevIdx = Math.max(0, coords.length - 3);
  const prev = coords[prevIdx];
  if (prev[0] === tip[0] && prev[1] === tip[1]) {
    if (coords.length >= 2) {
      return { point: tip, bearing: computeBearingDeg(coords[0], tip) };
    }
    return null;
  }
  return { point: tip, bearing: computeBearingDeg(prev, tip) };
}

/**
 * Computes a GeoJSON bounding box [[minLng, minLat], [maxLng, maxLat]]
 * across one or more coordinate lists, with optional padding in degrees.
 */
export function computeBounds(
  coords: LngLat[],
  padLng = 0.8,
  padLat = 0.6
): [[number, number], [number, number]] {
  if (coords.length === 0) {
    return [
      [95, 19],
      [124, 42],
    ];
  }
  let minLng = Infinity;
  let maxLng = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;

  for (const [lng, lat] of coords) {
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }

  return [
    [minLng - padLng, minLat - padLat],
    [maxLng + padLng, maxLat + padLat],
  ];
}

/**
 * Creates a small diagonal hatch pattern canvas suitable for MapLibre
 * `addImage` to indicate disputed or uncertain historical territories.
 */
export function createHatchPatternData(
  strokeColor: string,
  size = 16,
  lineWidth = 1.6,
  opacity = 0.55
): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new ImageData(size, size);
  }
  ctx.clearRect(0, 0, size, size);
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;

  ctx.beginPath();
  ctx.moveTo(-size / 2, size / 2);
  ctx.lineTo(size / 2, -size / 2);
  ctx.moveTo(0, size);
  ctx.lineTo(size, 0);
  ctx.moveTo(size / 2, size * 1.5);
  ctx.lineTo(size * 1.5, size / 2);
  ctx.stroke();

  return ctx.getImageData(0, 0, size, size);
}

/**
 * Smooths a closed GeoJSON polygon ring using Chaikin's corner-cutting algorithm.
 * Preserves ring closure and returns a shallow copy if the ring is too short.
 */
export function smoothPolygonRing(ring: LngLat[], iterations = 2): LngLat[] {
  if (ring.length < 4 || iterations <= 0) return ring.map((pt) => [pt[0], pt[1]]);

  const isClosed =
    ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1];
  let pts: LngLat[] = isClosed ? ring.slice(0, -1) : [...ring];

  for (let iter = 0; iter < iterations; iter++) {
    const next: LngLat[] = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % n];
      next.push([p0[0] * 0.75 + p1[0] * 0.25, p0[1] * 0.75 + p1[1] * 0.25]);
      next.push([p0[0] * 0.25 + p1[0] * 0.75, p0[1] * 0.25 + p1[1] * 0.75]);
    }
    pts = next;
  }

  if (pts.length > 0) {
    pts.push([pts[0][0], pts[0][1]]);
  }
  return pts;
}

/**
 * Returns the interpolated [lng, lat] point and forward compass bearing at normalized
 * progress [0..1] along a polyline — used to glide army counters cleanly along campaign arcs.
 */
export function interpolatePointAlongArc(
  coords: LngLat[],
  progress: number
): { point: LngLat; bearing: number } {
  if (coords.length === 0) return { point: [114.2, 35.1], bearing: 0 };
  if (coords.length === 1) return { point: [coords[0][0], coords[0][1]], bearing: 0 };

  const clamped = Math.max(0, Math.min(1, progress));
  const totalSegs = coords.length - 1;
  const scaled = clamped * totalSegs;
  const idx = Math.min(totalSegs - 1, Math.floor(scaled));
  const frac = scaled - idx;

  const a = coords[idx];
  const b = coords[idx + 1];
  const point: LngLat = [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac];
  const prevIdx = Math.max(0, idx - 1);
  const nextIdx = Math.min(totalSegs, idx + 1);
  const bearing = computeBearingDeg(coords[prevIdx], coords[nextIdx]);
  return { point, bearing };
}

