import { counters } from './iconStandards';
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
 * Classifies an army's echelon scale (1 = garrison/raiders, 2 = field corps, 3 = grand host)
 * from its human-readable strength estimate so formation blocks visually convey relative size.
 */
export function getArmyUnitTier(strengthLabel?: string): 1 | 2 | 3 {
  if (!strengthLabel) return 2;
  const s = strengthLabel.toLowerCase();
  if (
    s.includes('200,000') ||
    s.includes('100,000') ||
    s.includes('90,000') ||
    s.includes('60,000') ||
    s.includes('50,000') ||
    s.includes('main host')
  ) {
    return 3;
  }
  if (
    s.includes('800') ||
    s.includes('5,000') ||
    s.includes('garrison') ||
    s.includes('supply') ||
    s.includes('overrun') ||
    s.includes('remnant') ||
    s.includes('secured')
  ) {
    return 1;
  }
  return 2;
}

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

/**
 * Returns crisp tactical NATO/atlas formation counter dimensions (px) scaled by army echelon.
 */
export function getCounterSize(kind: ArmyUnitKind | 'command', tier: 1 | 2 | 3): { w: number; h: number } {
  if (kind === 'supply') return counters.supply;
  if (kind === 'navy') return tier === 3 ? counters.flagship : counters.fleet;
  return counters.army[tier-1];
}

/**
 * Returns the crisp inner emblem SVG markup for a given unit kind inside a 48×30 counter box.
 */
function renderCounterEmblem(kind: ArmyUnitKind | 'command', innerStroke: string, fill: string, isRouted: boolean): string {
  const op = isRouted ? 0.65 : 0.96;
  const subOp = isRouted ? 0.45 : 0.85;

  if (kind === 'infantry' || kind === 'command') {
    // Helmeted soldier bust with upright spear — unmistakable army/infantry silhouette
    return `
      <!-- Spear shaft & point -->
      <line x1="33.5" y1="24.5" x2="33.5" y2="8.2" stroke="${innerStroke}" stroke-width="2" stroke-linecap="round" stroke-opacity="${op}" />
      <path d="M33.5 4.2 L36.6 10.2 L33.5 9.0 L30.4 10.2 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <!-- Helmet crest & dome -->
      <path d="M21.8 4.4 C23.2 4.4 24.4 5.2 24.9 6.5 L19.1 6.5 C19.6 5.2 20.6 4.4 21.8 4.4 Z" fill="${innerStroke}" fill-opacity="${subOp}" />
      <path d="M16.2 11.8 C16.2 7.8 18.7 5.8 22 5.8 C25.3 5.8 27.8 7.8 27.8 11.8 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <rect x="15.2" y="10.7" width="13.6" height="1.6" rx="0.8" fill="${innerStroke}" fill-opacity="${op}" />
      <!-- Face -->
      <circle cx="22" cy="14.1" r="2.7" fill="${innerStroke}" fill-opacity="${op}" />
      <!-- Broad armored shoulders & torso -->
      <path d="M13.2 24.8 C13.5 19.6 16.9 16.9 22 16.9 C27.1 16.9 30.5 19.6 30.8 24.8 Z" fill="${innerStroke}" fill-opacity="${op}" />
    `;
  }

  if (kind === 'cavalry') {
    // Bold warhorse head & arched neck profile (facing right) — crystal clear at any scale
    return `
      <path d="M13.2 25.0 C12.4 19.8 14.0 13.8 18.8 9.2 L20.2 7.6 L21.4 4.5 L24.2 7.2 L26.0 5.0 L27.3 8.1 C31.0 9.6 33.8 12.6 36.2 16.2 C36.9 17.3 36.6 18.8 35.4 19.4 C34.1 20.0 32.1 19.4 30.2 18.4 C28.6 17.6 27.6 16.8 26.6 15.8 C25.6 18.6 26.6 22.0 29.0 25.0 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <!-- Flowing mane edge notches for dynamic motion -->
      <path d="M14.2 11.4 L10.6 12.8 M12.2 16.2 L8.8 17.4 M11.4 21.0 L8.4 21.9" stroke="${innerStroke}" stroke-width="1.8" stroke-linecap="round" stroke-opacity="${subOp}" />
      <!-- Cutout eye & bridle detail -->
      <circle cx="28.6" cy="11.5" r="1.3" fill="${fill}" />
      <path d="M31.6 17.8 L34.6 16.8" stroke="${fill}" stroke-width="1.05" stroke-linecap="round" />
    `;
  }

  if (kind === 'navy') {
    // Warship hull + twin river sails
    return `
      <path d="M9 19 L13 24 H35 L39 19 Z" fill="${innerStroke}" fill-opacity="${isRouted ? 0.55 : 0.92}" />
      <line x1="21" y1="7" x2="21" y2="19" stroke="${innerStroke}" stroke-width="1.8" />
      <path d="M21 7 L31 16 H21 Z" fill="${innerStroke}" fill-opacity="${isRouted ? 0.45 : 0.88}" />
      <path d="M20 9 L13 17 H20 Z" fill="${innerStroke}" fill-opacity="${isRouted ? 0.35 : 0.65}" />
    `;
  }

  if (kind === 'garrison') {
    // Fortified rampart battlements across top + vertical wall lines
    return `
      <path d="M8 9 H14 V13 H20 V9 H28 V13 H34 V9 H40 V23 H8 Z" fill="none" stroke="${innerStroke}" stroke-width="2" stroke-opacity="${isRouted ? 0.55 : 0.94}" />
    `;
  }

  // Peaked granary / supply storehouse
  return `
    <path d="M12 13 L24 6 L36 13 V24 H12 Z" fill="none" stroke="${innerStroke}" stroke-width="2" stroke-opacity="${isRouted ? 0.6 : 0.94}" />
    <rect x="20" y="17" width="8" height="7" fill="${innerStroke}" fill-opacity="${isRouted ? 0.3 : 0.68}" />
  `;
}

/**
 * Generates an unmistakable historical formation block SVG (helmeted soldier for infantry,
 * warhorse profile for cavalry, warship hull for fleets, battlement fort for garrisons,
 * dashed granary for depots, and a cracked/tilted ash-crimson block for routed armies).
 */
export function renderArmyCounterSvg(
  kind: ArmyUnitKind | 'command',
  factionColor: string,
  borderColor: string,
  status: ArmyUnitStatus,
  tier: 1 | 2 | 3,
  isSelected: boolean,
  isKeyFigure = false
): string {
  const { w, h } = getCounterSize(kind, tier);
  const isRouted = status === 'routed';
  const isRetreating = status === 'retreating';
  const fill = isRouted ? '#3B2326' : factionColor;
  const stroke = isSelected ? '#FDE68A' : isRouted ? '#F87171' : isRetreating ? '#FDBA74' : borderColor;
  const dashAttr = isRouted
    ? 'stroke-dasharray="4 2.5"'
    : kind === 'supply' || isRetreating
    ? 'stroke-dasharray="3.5 2"'
    : '';
  const innerStroke = isRouted ? '#FCA5A5' : factionColor === '#F0C326' ? '#38250A' : '#FFF4D6';
  const inner = renderCounterEmblem(kind, innerStroke, fill, isRouted);

  // Fracture crack overlay for routed/broken armies
  const crackSvg = isRouted
    ? `<path d="M19 3 L25 11 L21 17 L28 27" fill="none" stroke="#FCA5A5" stroke-width="1.8" stroke-linecap="round" />`
    : '';

  // Echelon indicator dots above counter
  const echelonPips = Array.from({ length: tier })
    .map((_, idx) => {
      const cx = 24 + (idx - (tier - 1) / 2) * 7;
      return `<circle cx="${cx}" cy="-3.5" r="1.9" fill="${isRouted ? '#F87171' : '#F8F6F0'}" fill-opacity="${isRouted ? 0.75 : 0.92}" stroke="#0B0F14" stroke-width="0.9" />`;
    })
    .join('');

  // Subtle gold diamond pip marking commands led by a Key Figure featured in this moment
  const keyFigurePip = isKeyFigure
    ? `<polygon points="46,-3 50,1 46,5 42,1" fill="#FDE68A" stroke="#0B0F14" stroke-width="1.1" />`
    : '';

  // Scattered retreating remnant pips trailing off to bottom-left on routed blocks
  const remnantsSvg = isRouted
    ? `<circle cx="-5" cy="24" r="1.6" fill="#EF4444" fill-opacity="0.72" />
       <circle cx="-10" cy="18" r="1.2" fill="#F87171" fill-opacity="0.55" />
       <circle cx="-3" cy="13" r="1.1" fill="#FCA5A5" fill-opacity="0.48" />`
    : '';

  const banner = kind === 'navy' ? 'M2 2H46L41 25L24 30L7 25Z'
    : kind === 'supply' ? 'M6 2H42L46 6V24L42 28H6L2 24V6Z'
    : 'M3 2H46L42 15L46 28H3Z';

  return `<svg width="${w + 16}" height="${h + 14}" viewBox="-8 -8 64 40" overflow="visible" aria-hidden="true" style="filter:drop-shadow(0 2px 3px #21180dcc);">
    ${remnantsSvg}
    ${echelonPips}
    <path d="${banner}" fill="${fill}" stroke="#271B12" stroke-width="4" stroke-linejoin="round"/>
    <path d="${banner}" fill="none" stroke="${isSelected ? '#FFF5C4' : stroke}" stroke-width="${isSelected ? 3 : 1.6}" ${dashAttr}/>
    <path d="M3 0V32" stroke="#422D18" stroke-width="4"/>
    <path d="M3 0V32M6 5H41M6 25H41" stroke="#F9DA91" stroke-width="1.2" opacity=".85"/>
    <path d="M3 -6L6 -1L3 1L0 -1Z" fill="#F9DA91" stroke="#39210D"/>
    ${inner}
    ${crackSvg}
    ${keyFigurePip}
  </svg>`;
}

/**
 * Compact formation block SVG used side-by-side in Battle Clash versus lockups on the map.
 */
export function renderMiniClashCounterSvg(
  kind: ArmyUnitKind | 'command',
  factionColor: string,
  borderColor: string,
  status: ArmyUnitStatus,
  flipHorizontal = false
): string {
  const isRouted = status === 'routed';
  const fill = isRouted ? '#3B2326' : factionColor;
  const stroke = isRouted ? '#F87171' : borderColor;
  const dashAttr = isRouted ? 'stroke-dasharray="4 2.5"' : kind === 'supply' ? 'stroke-dasharray="3.5 2"' : '';
  const innerStroke = isRouted ? '#FCA5A5' : factionColor === '#F0C326' ? '#38250A' : '#FFF4D6';
  const rx = kind === 'navy' ? 11 : 4;
  const inner = renderCounterEmblem(kind, innerStroke, fill, isRouted);
  const crackSvg = isRouted
    ? `<path d="M19 3 L25 11 L21 17 L28 27" fill="none" stroke="#FCA5A5" stroke-width="2" stroke-linecap="round" />`
    : '';
  const innerTransform = flipHorizontal && kind === 'cavalry' ? 'transform="translate(48 0) scale(-1 1)"' : '';

  return `<svg width="${counters.engaged.w}" height="${counters.engaged.h}" viewBox="0 0 48 30" overflow="visible" aria-hidden="true" style="display:block;${isRouted ? 'transform:rotate(-8deg);' : ''}filter:drop-shadow(0 2px 5px rgba(0,0,0,0.75));">
    <rect x="2" y="2" width="44" height="26" rx="${rx}" fill="${fill}" fill-opacity="0.95" stroke="${stroke}" stroke-width="2.4" ${dashAttr} />
    ${!isRouted ? `<rect x="4" y="4" width="40" height="5" rx="1.5" fill="#FFFFFF" fill-opacity="0.16" />` : ''}
    <g ${innerTransform}>
      ${inner}
    </g>
    ${crackSvg}
  </svg>`;
}

/**
 * Compact inline glyph helper used in the Forces tab, clash headers, and narrow UI slots.
 */
export function getArmyIconSvg(kind: ArmyUnitKind): string {
  switch (kind) {
    case 'cavalry':
      // Compact warhorse profile silhouette
      return `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M2.6 13.8 C2.2 10.6 3.2 7.0 5.9 4.5 L6.9 3.6 L7.5 1.8 L9.1 3.4 L10.3 2.1 L10.9 3.9 C12.8 4.8 14.0 6.5 14.8 8.6 C15.1 9.4 14.8 10.2 14.0 10.5 C13.2 10.8 12.1 10.3 11.1 9.6 C10.3 9.0 9.6 8.4 9.0 7.7 C8.2 9.7 8.8 11.9 10.2 13.8 Z" />
      </svg>`;
    case 'navy':
      return `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 10L4 13H12L14 10H2Z" /><path d="M8 3V10" /><path d="M8 3.5L12 8H8" />
      </svg>`;
    case 'supply':
      return `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2.5 6.5L8 3L13.5 6.5V12.5H2.5V6.5Z" /><path d="M6 12.5V8.8H10V12.5" />
      </svg>`;
    case 'garrison':
      return `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 4V6.5H13V4M6 4V6.5M10 4V6.5" /><path d="M4 6.5V13H12V6.5" />
      </svg>`;
    case 'infantry':
    default:
      // Compact helmeted soldier bust + spear
      return `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <rect x="11.6" y="4.2" width="1.3" height="9.8" rx="0.6" />
        <path d="M12.25 1.8 L14.1 5.0 H10.4 Z" />
        <path d="M4.2 5.4 C4.2 3.4 5.5 2.4 7.0 2.4 C8.5 2.4 9.8 3.4 9.8 5.4 Z" />
        <circle cx="7.0" cy="7.2" r="1.55" />
        <path d="M2.6 14.0 C2.8 11.0 4.4 9.4 7.0 9.4 C9.6 9.4 11.2 11.0 11.4 14.0 Z" />
      </svg>`;
  }
}
