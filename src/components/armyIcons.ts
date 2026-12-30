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
const BLOCK = 'x="2" y="2" width="44" height="26" rx="4"';
// The block is drawn on a 50-unit wide box.
const px = 50 / counters.army.w;

/** The emperor commands no army: a round ivory seal with his beaded crown, never an army block. */
export function renderEmperorSvg(size = counters.emperor, selected = false): string {
  const unit = 24 / size;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="display:block">
    <circle cx="12" cy="12" r="10.2" fill="${IVORY}" stroke="${INK}" stroke-width="${OUTLINE * unit}"/>
    <circle cx="12" cy="12" r="10.2" fill="none" stroke="${selected ? '#FDE68A' : '#B3261E'}" stroke-width="${RIM * unit}"/>
    <path transform="translate(3.7 3.4) scale(.69)" d="${glyphs.emperor}" fill="#B3261E"/>
  </svg>`;
}

/**
 * Every army is this block, alone or in battle. Its color shows the side and its emblem the kind of force.
 * A dashed rim means the army is pulling back. A dark, cracked block means it is beaten.
 */
export function renderArmyCounterSvg(
  kind: ArmyUnitKind | 'command',
  factionColor: string,
  borderColor: string,
  status: ArmyUnitStatus,
  isSelected = false,
  facesLeft = false
): string {
  const { w, h } = counters.army;
  const isRouted = status === 'routed';
  const fill = isRouted ? '#3B2326' : factionColor;
  const rim = isSelected ? '#FDE68A' : isRouted ? '#F87171' : status === 'retreating' ? '#FDBA74' : borderColor;
  const dash = isRouted || status === 'retreating' ? 'stroke-dasharray="4 2.5"' : '';
  const ink = isRouted ? '#FCA5A5' : factionColor === '#F0C326' ? INK : IVORY;
  // People keep their spear hand. A horse turns to face the enemy.
  const emblem = facesLeft && kind === 'cavalry'
    ? 'transform="translate(36 3) scale(-1 1)"'
    : 'transform="translate(12 3)"';
  return `<svg width="${w}" height="${h}" viewBox="-1 -1 50 32" aria-hidden="true" style="display:block">
    <rect ${BLOCK} fill="none" stroke="${INK}" stroke-width="${OUTLINE * px}"/>
    <rect ${BLOCK} fill="${fill}" stroke="${rim}" stroke-width="${RIM * px}" ${dash}/>
    ${isRouted ? '' : '<rect x="4" y="4" width="40" height="5" rx="1.5" fill="#FFFFFF" fill-opacity=".16"/>'}
    <path ${emblem} d="${glyphs[emblems[kind]]}" fill="${ink}"/>
    ${isRouted ? `<path d="M19 3L25 11L21 17L28 27" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` : ''}
  </svg>`;
}

/** The same emblem on its own, for lists in the side panel. */
export function getArmyIconSvg(kind: ArmyUnitKind): string {
  return glyphSvg(emblems[kind] ?? 'soldier');
}
