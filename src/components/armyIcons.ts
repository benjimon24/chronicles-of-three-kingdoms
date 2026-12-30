import { counters } from './iconStandards';
import { glyphs, glyphSvg, INK, IVORY, OUTLINE, RIM, type Glyph } from './iconGlyphs';
import type { ArmyUnitKind, ArmyUnitStatus } from '../types/atlas';

export const ARMY_STATUS_LABELS: Record<ArmyUnitStatus, string> = {
  marching: 'Marching',
  raiding: 'Night Raid / Strike',
  besieging: 'Besieging',
  retreating: 'Retreating',
  routed: 'Routed / Broken',
  sailing: 'Naval Advance',
  holding: 'Holding Line',
  stationed: 'Stationed Depot',
};

/**
 * Extracts a short numeric troop label (e.g. "100k", "20–40k", "5k", "800") for compact map badges.
 */
export function formatCompactStrength(strengthLabel?: string): string | null {
  if (!strengthLabel) return null;
  const rangeMatch = strengthLabel.match(/(\d+),000\s*[–-]\s*(\d+),000/);
  if (rangeMatch) return `${rangeMatch[1]}–${rangeMatch[2]}k`;
  const thousandMatch = strengthLabel.match(/(\d+),000/);
  if (thousandMatch) return `${thousandMatch[1]}k`;
  const hundredMatch = strengthLabel.match(/\b(\d{3,4})\b/);
  if (hundredMatch) return hundredMatch[1];
  return null;
}

const emblems: Record<ArmyUnitKind | 'command', Glyph> = {
  command: 'soldier', infantry: 'soldier', cavalry: 'horse', navy: 'boat', garrison: 'fort', supply: 'cart',
};
const FLAG = 'M3 2H47L43 15L47 28H3Z';
const POLE = 'M3 -3V33';
// The flag is drawn on a 53-unit wide box.
const px = 53 / counters.flag.w;

/** The emperor commands no army: a round ivory seal with his beaded crown, never a flag. */
export function renderEmperorSvg(size = counters.emperor, selected = false): string {
  const unit = 24 / size;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="display:block">
    <circle cx="12" cy="12" r="10.2" fill="${IVORY}" stroke="${INK}" stroke-width="${OUTLINE * unit}"/>
    <circle cx="12" cy="12" r="10.2" fill="none" stroke="${selected ? '#FDE68A' : '#B3261E'}" stroke-width="${RIM * unit}"/>
    <path transform="translate(3.7 3.4) scale(.69)" d="${glyphs.emperor}" fill="#B3261E"/>
  </svg>`;
}

/**
 * Every army flies this flag, alone or in battle. Its color shows the side and its emblem the kind of force.
 * A dashed rim means the army is pulling back. A dark, torn flag means it is beaten.
 */
export function renderArmyCounterSvg(
  kind: ArmyUnitKind | 'command',
  factionColor: string,
  borderColor: string,
  status: ArmyUnitStatus,
  isSelected = false,
  facesLeft = false
): string {
  const { w, h } = counters.flag;
  const isRouted = status === 'routed';
  const fill = isRouted ? '#3B2326' : factionColor;
  const rim = isSelected ? '#FDE68A' : isRouted ? '#F87171' : status === 'retreating' ? '#FDBA74' : borderColor;
  const dash = isRouted || status === 'retreating' ? 'stroke-dasharray="4 2.5"' : '';
  const ink = isRouted ? '#FCA5A5' : factionColor === '#F0C326' ? INK : IVORY;
  const mirror = facesLeft ? 'transform="translate(49 0) scale(-1 1)"' : '';
  // People keep their spear hand. A horse turns to face the enemy.
  const emblem = facesLeft && kind === 'cavalry'
    ? 'transform="translate(38 2.7) scale(-1 1) scale(1.03)"'
    : `transform="translate(${facesLeft ? 13.6 : 10.8} 2.7) scale(1.03)"`;
  return `<svg width="${w}" height="${h}" viewBox="-2 -5.6 53 41.2" aria-hidden="true" style="display:block">
    <g ${mirror} fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path d="${POLE}" stroke="${INK}" stroke-width="${OUTLINE * px}"/>
      <path d="${FLAG}" fill="${fill}" stroke="${INK}" stroke-width="${OUTLINE * px}"/>
      <path d="${FLAG}" stroke="${rim}" stroke-width="${RIM * px}" stroke-linecap="butt" ${dash}/>
      <path d="${POLE}" stroke="${IVORY}" stroke-width="${RIM * px}"/>
    </g>
    <path ${emblem} d="${glyphs[emblems[kind]]}" fill="${ink}"/>
    ${isRouted ? `<path d="M20 2L26 11L22 17L29 28" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` : ''}
  </svg>`;
}

/** The same emblem on its own, for lists in the side panel. */
export function getArmyIconSvg(kind: ArmyUnitKind): string {
  return glyphSvg(emblems[kind] ?? 'soldier');
}
