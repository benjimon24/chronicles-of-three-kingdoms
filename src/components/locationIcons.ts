import { siteSizes, counters } from './iconStandards';
import { glyphs, INK, IVORY, OUTLINE, RIM, type Glyph } from './iconGlyphs';
import type { LocationCategory } from '../types/atlas';

const marks: Record<LocationCategory, Glyph> = {
  fort: 'fort', capital: 'pagoda', city: 'house', camp: 'tent',
  depot: 'granary', pass: 'pass', crossing: 'boat', battlefield: 'swords',
};
export const PICTORIAL_LOCATION_CATEGORIES = Object.keys(marks) as LocationCategory[];

const frame = 'M8 2H16L22 8V16L16 22H8L2 16V8Z';
/** The mark sits inside the rim at this share of the frame. */
const inset = 0.7;
// The rim always shows who holds the place. A ferry or an old battlefield belongs to no one.
const rimColor = (category: LocationCategory, accent: string) =>
  category === 'crossing' || category === 'battlefield' ? '#CFC9B8' : accent;

export function sitePixels(category: LocationCategory) {
  return siteSizes[category];
}

export function createLocationBadgeImageData(category: LocationCategory, accent: string, size = 2 * sitePixels(category)): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new ImageData(size, size);
  ctx.scale(size / 24, size / 24);
  ctx.lineJoin = 'round';
  const px = 24 / sitePixels(category);
  const path = new Path2D(frame);
  ctx.fillStyle = INK;
  ctx.fill(path);
  ctx.strokeStyle = INK;
  ctx.lineWidth = OUTLINE * px;
  ctx.stroke(path);
  ctx.strokeStyle = rimColor(category, accent);
  ctx.lineWidth = RIM * px;
  ctx.stroke(path);
  ctx.translate(12 * (1 - inset), 12 * (1 - inset));
  ctx.scale(inset, inset);
  ctx.fillStyle = IVORY;
  ctx.fill(new Path2D(glyphs[marks[category]]));
  return ctx.getImageData(0, 0, size, size);
}

export function getLocationLegendSvg(category: LocationCategory): string {
  return `<svg width="${counters.legend}" height="${counters.legend}" viewBox="0 0 24 24" aria-hidden="true"><path d="${frame}" fill="${INK}" stroke="${rimColor(category, '#D9B57A')}" stroke-width="1.5" stroke-linejoin="round"/><path transform="translate(${12 * (1 - inset)} ${12 * (1 - inset)}) scale(${inset})" d="${glyphs[marks[category]]}" fill="${IVORY}"/></svg>`;
}
