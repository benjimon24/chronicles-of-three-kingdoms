import type { LocationCategory } from '../types/atlas';

export type PictorialLocationCategory = Exclude<LocationCategory, 'capital' | 'city'>;

export const PICTORIAL_LOCATION_CATEGORIES: PictorialLocationCategory[] = [
  'camp',
  'depot',
  'crossing',
  'pass',
  'battlefield',
];

const BADGE_BG: Record<PictorialLocationCategory, string> = {
  camp: '#101824',
  depot: '#1D140C',
  crossing: '#0B1D2C',
  pass: '#16171A',
  battlefield: '#1D1210',
};

/**
 * Renders a crisp 2x HiDPI circular landmark badge on an offscreen canvas for MapLibre
 * `addImage(..., { pixelRatio: 2 })`. Keeps icons small, dark-themed, and distinct from
 * rectangular army unit counters.
 */
export function createLocationBadgeImageData(
  category: PictorialLocationCategory,
  borderColor: string,
  size = 44
): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new ImageData(size, size);

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;

  ctx.clearRect(0, 0, size, size);

  // Subtle dark drop shadow
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy + 1.5, r + 1, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fill();
  ctx.restore();

  // Badge disc background
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = BADGE_BG[category];
  ctx.fill();

  // Ring accent (water-cyan for crossings, amber for depots, faction color otherwise)
  ctx.lineWidth = 2.6;
  ctx.strokeStyle =
    category === 'crossing' ? '#67C3F3' : category === 'depot' ? '#FBBF24' : borderColor;
  if (category === 'depot') {
    ctx.setLineDash([5, 3]);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Scale inner glyph neatly from a 24x24 viewBox centered on (cx, cy)
  const glyphScale = 1.04;
  ctx.save();
  ctx.translate(cx - 12 * glyphScale, cy - 12 * glyphScale);
  ctx.scale(glyphScale, glyphScale);
  ctx.strokeStyle = '#F5F1E8';
  ctx.fillStyle = '#F5F1E8';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (category === 'camp') {
    // Peaked command tent + small pennant flag
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(12, 4.5);
    ctx.lineTo(12, 8.2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(12, 4.5);
    ctx.lineTo(16.2, 5.9);
    ctx.lineTo(12, 7.3);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(5.2, 18);
    ctx.lineTo(12, 8.2);
    ctx.lineTo(18.8, 18);
    ctx.closePath();
    ctx.stroke();

    // Tent entrance flap
    ctx.beginPath();
    ctx.moveTo(10, 18);
    ctx.lineTo(12, 13.4);
    ctx.lineTo(14, 18);
    ctx.closePath();
    ctx.fill();
  } else if (category === 'depot') {
    // Pitched grain storehouse with arched doorway
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(4.6, 11.4);
    ctx.lineTo(12, 5.6);
    ctx.lineTo(19.4, 11.4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(6.8, 10.6);
    ctx.lineTo(6.8, 18.2);
    ctx.lineTo(17.2, 18.2);
    ctx.lineTo(17.2, 10.6);
    ctx.stroke();

    // Horizontal grain crate slats / door
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(9.8, 18.2);
    ctx.lineTo(9.8, 13.4);
    ctx.lineTo(14.2, 13.4);
    ctx.lineTo(14.2, 18.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6.8, 10.8);
    ctx.lineTo(17.2, 10.8);
    ctx.stroke();
  } else if (category === 'crossing') {
    // River wave + ford/bridge plank overhead
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(5.2, 15.8);
    ctx.quadraticCurveTo(8.5, 13.4, 12, 15.8);
    ctx.quadraticCurveTo(15.5, 18.2, 18.8, 15.8);
    ctx.stroke();

    ctx.strokeStyle = '#F5F1E8';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(5.2, 10.6);
    ctx.lineTo(18.8, 10.6);
    ctx.stroke();

    // Bridge piers
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(8.2, 10.6);
    ctx.lineTo(8.2, 13.8);
    ctx.moveTo(15.8, 10.6);
    ctx.lineTo(15.8, 13.8);
    ctx.stroke();

    // Small arch span hint
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(8.2, 10.6);
    ctx.quadraticCurveTo(12, 7.2, 15.8, 10.6);
    ctx.stroke();
  } else if (category === 'pass') {
    // Fortified twin-tower mountain gate with battlement arch
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.moveTo(5.5, 18.2);
    ctx.lineTo(5.5, 8.2);
    ctx.lineTo(9.2, 8.2);
    ctx.lineTo(9.2, 11.2);
    ctx.lineTo(14.8, 11.2);
    ctx.lineTo(14.8, 8.2);
    ctx.lineTo(18.5, 8.2);
    ctx.lineTo(18.5, 18.2);
    ctx.closePath();
    ctx.stroke();

    // Gate archway cut
    ctx.beginPath();
    ctx.arc(12, 18.2, 2.5, Math.PI, 0, false);
    ctx.fill();
  } else if (category === 'battlefield') {
    // Minimal crossed spears / battlefield X emblem
    ctx.strokeStyle = '#FDBA74';
    ctx.lineWidth = 1.85;
    ctx.beginPath();
    ctx.moveTo(6.8, 17.2);
    ctx.lineTo(17.2, 6.8);
    ctx.moveTo(17.2, 17.2);
    ctx.lineTo(6.8, 6.8);
    ctx.stroke();

    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(17.2, 6.8);
    ctx.lineTo(14.0, 6.9);
    ctx.lineTo(17.1, 10.0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6.8, 6.8);
    ctx.lineTo(10.0, 6.9);
    ctx.lineTo(6.9, 10.0);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
  return ctx.getImageData(0, 0, size, size);
}

/** Inline legend SVG matching the exact canvas landmark glyphs. */
export function getLocationLegendSvg(category: PictorialLocationCategory): string {
  const ring =
    category === 'crossing'
      ? '#67C3F3'
      : category === 'depot'
      ? '#FBBF24'
      : category === 'battlefield'
      ? '#F97316'
      : '#CFCBC1';
  const dash = category === 'depot' ? ' stroke-dasharray="3 2"' : '';
  const inner =
    category === 'camp'
      ? '<path d="M12 4.5V8.2M12 4.5L16.2 5.9L12 7.3Z" stroke="#F5F1E8" stroke-width="1.5" fill="#F5F1E8"/><path d="M5.2 18L12 8.2L18.8 18Z" stroke="#F5F1E8" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M10 18L12 13.4L14 18Z" fill="#F5F1E8"/>'
      : category === 'depot'
      ? '<path d="M4.6 11.4L12 5.6L19.4 11.4M6.8 10.6V18.2H17.2V10.6M6.8 10.8H17.2M9.8 18.2V13.4H14.2V18.2" stroke="#F5F1E8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
      : category === 'crossing'
      ? '<path d="M5.2 15.8Q8.5 13.4 12 15.8T18.8 15.8" stroke="#BAE6FD" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M5.2 10.6H18.8M8.2 10.6V13.8M15.8 10.6V13.8M8.2 10.6Q12 7.2 15.8 10.6" stroke="#F5F1E8" stroke-width="1.7" stroke-linecap="round" fill="none"/>'
      : category === 'pass'
      ? '<path d="M5.5 18.2V8.2H9.2V11.2H14.8V8.2H18.5V18.2Z" stroke="#F5F1E8" stroke-width="1.65" stroke-linejoin="round" fill="none"/><path d="M9.5 18.2A2.5 2.5 0 0 1 14.5 18.2Z" fill="#F5F1E8"/>'
      : '<path d="M6.8 17.2L17.2 6.8M17.2 17.2L6.8 6.8" stroke="#FDBA74" stroke-width="1.85" stroke-linecap="round"/><path d="M17.2 6.8L14 6.9L17.1 10Z M6.8 6.8L10 6.9L6.9 10Z" fill="#FEF3C7"/>';
  return `<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2" fill="${BADGE_BG[category]}" stroke="${ring}" stroke-width="1.8"${dash}/>${inner}</svg>`;
}
