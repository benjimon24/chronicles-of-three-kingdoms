import { siteSizes, counters } from './iconStandards';
import { glyphs, IVORY, type Glyph } from './iconGlyphs';
import type { LocationCategory } from '../types/atlas';

const marks: Record<LocationCategory, Glyph> = {
  fort: 'fort', capital: 'pagoda', city: 'house', camp: 'tent',
  depot: 'granary', pass: 'pass', crossing: 'boat', battlefield: 'swords',
};
export const PICTORIAL_LOCATION_CATEGORIES = Object.keys(marks) as LocationCategory[];

// Both the map sprite and legend use the draft's 40-unit seal and a centered 24-unit glyph.
const outer = 'M13 2H27L38 13V27L27 38H13L2 27V13Z';
const rim = 'M13 3H27L37 13V27L27 37H13L3 27V13Z';
const field = '#201916';
const outline = '#180F09';
const outerWidth = 3.6;
const rimWidth = 2.5;
const markOffset = 8;
// The rim always shows who holds the place. A ferry or an old battlefield belongs to no one.
const rimColor = (category: LocationCategory, accent: string) =>
  category === 'crossing' || category === 'battlefield' ? '#CEC8B7' : accent;

export function sitePixels(category: LocationCategory) {
  return siteSizes[category];
}

export function createLocationBadgeImageData(category: LocationCategory, accent: string, size = 2 * sitePixels(category)): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new ImageData(size, size);
  ctx.scale(size / 40, size / 40);
  ctx.lineJoin = 'round';
  const path = new Path2D(outer);
  ctx.fillStyle = field;
  ctx.fill(path);
  ctx.strokeStyle = outline;
  ctx.lineWidth = outerWidth;
  ctx.stroke(path);
  ctx.strokeStyle = rimColor(category, accent);
  ctx.lineWidth = rimWidth;
  ctx.stroke(new Path2D(rim));
  ctx.translate(markOffset, markOffset);
  ctx.fillStyle = IVORY;
  ctx.fill(new Path2D(glyphs[marks[category]]), 'evenodd');
  return ctx.getImageData(0, 0, size, size);
}

export function getLocationLegendSvg(category: LocationCategory): string {
  return `<svg width="${counters.legend}" height="${counters.legend}" viewBox="0 0 40 40" aria-hidden="true" stroke-linejoin="round">
    <path d="${outer}" fill="${field}" stroke="${outline}" stroke-width="${outerWidth}"/>
    <path d="${rim}" fill="none" stroke="${rimColor(category, '#E3B970')}" stroke-width="${rimWidth}"/>
    <path transform="translate(${markOffset} ${markOffset})" d="${glyphs[marks[category]]}" fill="${IVORY}" fill-rule="evenodd"/>
  </svg>`;
}
