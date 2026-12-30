/**
 * The one set of drawings behind every map symbol. Rules:
 * solid shapes on a 24-unit grid, one color each, parts separated by gaps rather than lines.
 * Army blocks, seals, the map key and the side panel all reuse these, so a boat is always the same boat.
 * Scenery is not a symbol: scripts/paint_ground.py paints it into the ground.
 */
export const INK = '#1D1611';
export const IVORY = '#FFF1CD';
/** Outline and rim widths in CSS pixels, whatever size the symbol is drawn at. */
export const OUTLINE = 4.8;
export const RIM = 2.4;

export const glyphs = {
  soldier: 'M19.6 6.5H21.6V22.3H19.6ZM20.6 1.7L23.7 7.7L20.6 6.5L17.5 7.7ZM8.9 1.9C10.3 1.9 11.5 2.7 12 4L6.2 4C6.7 2.7 7.7 1.9 8.9 1.9ZM3.3 9.3C3.3 5.3 5.8 3.3 9.1 3.3C12.4 3.3 14.9 5.3 14.9 9.3ZM2.3 8.2H15.9V9.8H2.3ZM0.3 22.3C0.6 17.1 4 14.4 9.1 14.4C14.2 14.4 17.6 17.1 17.9 22.3ZM6.4 11.6A2.7 2.7 0 1 1 11.8 11.6A2.7 2.7 0 1 1 6.4 11.6Z',
  horse: 'M3.9 20.7C3.3 15.9 4.8 10.5 8.9 6.8L10.4 5.4L11.3 2.7L13.7 5.1L15.5 3.2L16.4 5.9C19.2 7.2 21 9.8 22.2 12.9C22.7 14.1 22.2 15.3 21 15.8C19.8 16.2 18.2 15.5 16.7 14.4C15.5 13.5 14.4 12.6 13.5 11.6C12.3 14.6 13.2 17.9 15.3 20.7ZM15.3 9A1.1 1.1 0 1 0 17.5 9A1.1 1.1 0 1 0 15.3 9Z',
  boat: 'M2.5 14.5H21.5L18 20H6ZM11.2 3.5V13H4.5Q9.5 9.5 11.2 3.5ZM12.8 3Q14.5 9 20 13H12.8Z',
  fort: 'M3 20V5H7V8H10V5H14V8H17V5H21V20H14.6V16.2A2.6 2.6 0 0 0 9.4 16.2V20Z',
  pagoda: 'M12 2.5L18.5 8.5H5.5ZM8 9.7H16V11.7H8ZM6.5 12.9H17.5L21.5 16.4H2.5ZM5.5 17.6H18.5V21.5H14V18.8H10V21.5H5.5Z',
  house: 'M12 4L21.5 11.8H2.5ZM5.5 13H18.5V20H14.2V15.8H9.8V20H5.5Z',
  tent: 'M11.3 1.5H12.7L17 3.4L12.7 5.3V7L21.5 20.5H15.2L12 14.5L8.8 20.5H2.5L11.3 7Z',
  granary: 'M12 2.5L20.5 9.5H3.5ZM5.5 10.7H18.5V13.5H5.5ZM5.5 14.7H18.5V17.5H5.5ZM5.5 18.7H18.5V21.5H5.5Z',
  cart: 'M2.5 14V8.5Q2.5 4 7 4H15.5Q20 4 20 8.5V14ZM20.8 12.2H23.5V14H20.8ZM3.4 18.2A3.2 3.2 0 1 1 9.8 18.2A3.2 3.2 0 1 1 3.4 18.2ZM5.6 18.2A1 1 0 1 0 7.6 18.2A1 1 0 1 0 5.6 18.2ZM12.8 18.2A3.2 3.2 0 1 1 19.2 18.2A3.2 3.2 0 1 1 12.8 18.2ZM15 18.2A1 1 0 1 0 17 18.2A1 1 0 1 0 15 18.2Z',
  pass: 'M.8 20.5L5 9L7.8 15.5V20.5ZM23.2 20.5L19 9L16.2 15.5V20.5ZM12 4L17.5 9.3H6.5ZM9 10.5H15V20.5H13.4V16.2A1.4 1.4 0 0 0 10.6 16.2V20.5H9Z',
  swords: 'M3 3L6 3.5L16 13.5L13.5 16L3.5 6ZM17.8 11.9L19.3 13.4L13.4 19.3L11.9 17.8ZM17.5 16.1L21.6 20.2L20.2 21.6L16.1 17.5ZM21 3L20.5 6L15.2 11.3L12.7 8.8L18 3.5ZM11.3 15.2L10.3 16.2L7.8 13.7L8.8 12.7ZM6.2 11.9L12.1 17.8L10.6 19.3L4.7 13.4ZM6.5 16.1L7.9 17.5L3.8 21.6L2.4 20.2Z',
  emperor: 'M3.5 3.5H20.5V6.3H3.5ZM8 7.5H16V10.3H8ZM4 7.5H5.8V9.3H4ZM4 10.3H5.8V12.1H4ZM4 13.1H5.8V14.9H4ZM18.2 7.5H20V9.3H18.2ZM18.2 10.3H20V12.1H18.2ZM18.2 13.1H20V14.9H18.2ZM8.4 11.5H15.6V12.5A3.6 3.6 0 0 1 8.4 12.5ZM4 21.5Q4 17.3 8.8 17.3H15.2Q20 17.3 20 21.5Z',
} as const;
export type Glyph = keyof typeof glyphs;

/** An inline copy that takes the text color. */
export const glyphSvg = (name: Glyph, size = 14) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;
