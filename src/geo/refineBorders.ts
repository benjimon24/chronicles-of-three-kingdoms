import { buildCurvedArc, type LngLat } from './geometry';
import { YELLOW_RIVER_HAN_COURSE_GEOJSON } from '../data/geo/chinaBaseGeo';
import type { TerritoryZone } from '../types/atlas';

const river = YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates;
const course = buildCurvedArc(river, 0, 12);
const riverIndex = new Map(river.map((p,i) => [p.join(), i]));
const mix = (a: LngLat, b: LngLat, t: number): LngLat =>
  [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t];

// Round only two-way corners. The same corner traversed backwards must have
// exactly the same samples, including when a neighbouring realm is hidden.
export function refineBorders(zones: TerritoryZone[]) {
  const neighbours = new Map<string, Set<string>>();
  for (const zone of zones) for (const ring of zone.coordinates) {
    for (let i = 1; i < ring.length; i++) {
      const a = ring[i-1].join(), b = ring[i].join();
      if (!neighbours.has(a)) neighbours.set(a, new Set());
      if (!neighbours.has(b)) neighbours.set(b, new Set());
      neighbours.get(a)!.add(b);
      neighbours.get(b)!.add(a);
    }
  }
  function refine(ring: LngLat[]) {
    const out: LngLat[] = [];
    const n = ring.length - 1;
    if (n < 3 || ring[0].join() !== ring[n].join()) return ring;
    for (let i = 0; i < n; i++) {
      const p = ring[i], prev = ring[(i+n-1)%n], next = ring[i+1];
      const ri = riverIndex.get(p.join());
      if (ri !== undefined && ri > 0 && ri < river.length-1 &&
          [prev, next].every(v => Math.abs((riverIndex.get(v.join()) ?? -2) - ri) === 1)) {
        const segment = course.slice((ri-1)*12, ri*12+1);
        if (prev.join() !== river[ri-1].join()) segment.reverse();
        if (out.length && out[out.length-1].join() === segment[0].join()) segment.shift();
        out.push(...segment);
        continue;
      }
      // Where a realm leaves the river, follow its half of the bend, so it matches the realm that carries on.
      const beside = ri !== undefined && ri > 0 && ri < river.length-1
        ? [prev, next].filter(v => Math.abs((riverIndex.get(v.join()) ?? -2) - ri) === 1) : [];
      if (ri !== undefined && beside.length === 1) {
        const middle = (ri-1)*12+6, downstream = riverIndex.get(beside[0].join())! > ri;
        // Both halves run outward from the middle of the bend.
        const half = downstream ? course.slice(middle, ri*12+1) : course.slice((ri-1)*12, middle+1).reverse();
        out.push(...(beside[0] === next ? half : half.reverse()));
        continue;
      }
      if (ri !== undefined || neighbours.get(p.join())?.size !== 2) {
        out.push(p);
        continue;
      }
      const reverse = prev.join() > next.join();
      const [a,b] = reverse ? [next,prev] : [prev,next];
      const length = (q: LngLat) => Math.hypot(q[0]-p[0], q[1]-p[1]);
      const radius = Math.min(.19, length(a)*.26, length(b)*.26);
      if (radius < .025) { out.push(p); continue; }
      const start = mix(p,a,radius/length(a)), end = mix(p,b,radius/length(b));
      const curve = Array.from({length: 9}, (_, j) => {
        const t = j/8;
        return mix(mix(start,p,t),mix(p,end,t),t);
      });
      out.push(...(reverse ? curve.reverse() : curve));
    }
    out.push(out[0]);
    return out;
  }
  return new Map(zones.map(zone => [zone.id, zone.coordinates.map(refine)]));
}
