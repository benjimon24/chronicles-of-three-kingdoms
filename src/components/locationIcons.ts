import { siteSizes, counters } from './iconStandards';
import type { LocationCategory } from '../types/atlas';

// One set of engraved paths for MapLibre sprites and the HTML legend.
const marks: Record<LocationCategory, string> = {
  fort: 'M4 19V6H7V9H10V6H14V9H17V6H20V19H14V16A2 2 0 0 0 10 16V19ZM4 12H20M7 15V16M17 15V16',
  capital: 'M12 4V6M6 8Q9 8 12 5Q15 8 18 8M8 9H16M9 9V12M15 9V12M5 13Q9 13 12 10Q15 13 19 13M7 14V18H17V14M11 18V15H13V18',
  city: 'M5 11Q9 11 12 7Q15 11 19 11M7 12H17V17H7ZM10 17V14H14V17',
  camp: 'M12 9V4L16 5.5L12 7M5 18L12 9L19 18ZM10 18L12 14L14 18',
  depot: 'M5 10L12 5L19 10ZM7 11V17H17V11M7 14H17M12 11V17',
  pass: 'M5 17V8H8V11H16V8H19V17H14V15A2 2 0 0 0 10 15V17ZM10 8L12 6L14 8',
  crossing: 'M5 13Q12 3 19 13M7 11V14M17 11V14M5 16Q7 14 10 16T15 16T19 16',
  battlefield: 'M6 18L17 7M18 18L7 7M6 13L11 18M13 18L18 13M14 7L18 6L17 10M10 7L6 6L7 10',
};
export const PICTORIAL_LOCATION_CATEGORIES = Object.keys(marks) as LocationCategory[];

function seal(category: LocationCategory, accent: string) {
  const frame = category === 'capital' || category === 'city'
    ? 'M5 2H19L22 5V19L19 22H5L2 19V5Z'
    : 'M8 2H16L22 8V16L16 22H8L2 16V8Z';
  const accents: Partial<Record<LocationCategory, string>> = { crossing: '#7ADCD6', depot: '#E8BC62', battlefield: '#EF9270' };
  const rim = accents[category] ?? accent;
  return { frame, rim, ink: category === 'capital' ? '#FFDA81' : '#FFF1CD' };
}

export function sitePixels(category: LocationCategory) {
  return siteSizes[category];
}

export function createLocationBadgeImageData(category: LocationCategory, accent: string, size = 2 * sitePixels(category)): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new ImageData(size, size);
  ctx.scale(size / 24, size / 24);
  ctx.lineJoin = ctx.lineCap = 'round';
  const { frame, rim, ink } = seal(category, accent);
  const path = new Path2D(frame);
  ctx.fillStyle = '#1B1C1C';
  ctx.fill(path);
  ctx.strokeStyle = '#21160D';
  ctx.lineWidth = 3;
  ctx.stroke(path);
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.4;
  ctx.stroke(path);
  ctx.strokeStyle = ink;
  ctx.stroke(new Path2D(marks[category]));
  return ctx.getImageData(0, 0, size, size);
}

export function getLocationLegendSvg(category: LocationCategory): string {
  const { frame, rim, ink } = seal(category, '#D9B57A');
  return `<svg width="${counters.legend}" height="${counters.legend}" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" aria-hidden="true"><path d="${frame}" fill="#1B1C1C" stroke="${rim}"/><path d="${marks[category]}" fill="none" stroke="${ink}"/></svg>`;
}
