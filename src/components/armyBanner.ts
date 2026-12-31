import type { ArmyUnitKind, ArmyUnitStatus } from '../types/atlas';

// Original 48 × 30 flag drawings from 0ab9024, with room around the pole and finial.
function renderCounterEmblem(kind: ArmyUnitKind, innerStroke: string, fill: string, isRouted: boolean): string {
  const op = isRouted ? 0.65 : 0.96;
  const subOp = isRouted ? 0.45 : 0.85;

  if (kind === 'infantry') {
    return `
      <line x1="33.5" y1="24.5" x2="33.5" y2="8.2" stroke="${innerStroke}" stroke-width="2" stroke-linecap="round" stroke-opacity="${op}" />
      <path d="M33.5 4.2 L36.6 10.2 L33.5 9.0 L30.4 10.2 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <path d="M21.8 4.4 C23.2 4.4 24.4 5.2 24.9 6.5 L19.1 6.5 C19.6 5.2 20.6 4.4 21.8 4.4 Z" fill="${innerStroke}" fill-opacity="${subOp}" />
      <path d="M16.2 11.8 C16.2 7.8 18.7 5.8 22 5.8 C25.3 5.8 27.8 7.8 27.8 11.8 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <rect x="15.2" y="10.7" width="13.6" height="1.6" rx="0.8" fill="${innerStroke}" fill-opacity="${op}" />
      <circle cx="22" cy="14.1" r="2.7" fill="${innerStroke}" fill-opacity="${op}" />
      <path d="M13.2 24.8 C13.5 19.6 16.9 16.9 22 16.9 C27.1 16.9 30.5 19.6 30.8 24.8 Z" fill="${innerStroke}" fill-opacity="${op}" />
    `;
  }

  if (kind === 'cavalry') {
    return `
      <path d="M13.2 25.0 C12.4 19.8 14.0 13.8 18.8 9.2 L20.2 7.6 L21.4 4.5 L24.2 7.2 L26.0 5.0 L27.3 8.1 C31.0 9.6 33.8 12.6 36.2 16.2 C36.9 17.3 36.6 18.8 35.4 19.4 C34.1 20.0 32.1 19.4 30.2 18.4 C28.6 17.6 27.6 16.8 26.6 15.8 C25.6 18.6 26.6 22.0 29.0 25.0 Z" fill="${innerStroke}" fill-opacity="${op}" />
      <path d="M14.2 11.4 L10.6 12.8 M12.2 16.2 L8.8 17.4 M11.4 21.0 L8.4 21.9" stroke="${innerStroke}" stroke-width="1.8" stroke-linecap="round" stroke-opacity="${subOp}" />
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

interface Banner {
  kind: ArmyUnitKind;
  color: string;
  borderColor: string;
  status: ArmyUnitStatus;
  selected?: boolean;
  facesLeft?: boolean;
  size: number;
}

export function armyBanner({ kind, color, borderColor, status, selected, facesLeft, size }: Banner) {
  const routed = status === 'routed';
  const fill = routed ? '#3B2326' : color;
  const stroke = routed ? '#F87171' : status === 'retreating' ? '#FDBA74' : borderColor;
  const dashAttr = routed || status === 'retreating' || kind === 'supply' ? 'stroke-dasharray="4 2.5"' : '';
  const ink = routed ? '#FCA5A5' : ['#F0C326', '#F6EBD3'].includes(color) ? '#38250A' : '#FFF4D6';
  const emblem = renderCounterEmblem(kind, ink, fill, routed);
  const inner = facesLeft && kind === 'cavalry'
    ? `<g transform="translate(48 0) scale(-1 1)">${emblem}</g>`
    : emblem;
  const crackSvg = routed
    ? '<path class="army-crack" d="M19 3 L25 11 L21 17 L28 27" fill="none" stroke="#FCA5A5" stroke-width="1.8" stroke-linecap="round"/>'
    : '';

  const banner = kind === 'navy' ? 'M2 2H46L41 25L24 30L7 25Z'
    : kind === 'supply' ? 'M6 2H42L46 6V24L42 28H6L2 24V6Z'
    : 'M3 2H46L42 15L46 28H3Z';

  return `<svg class="army-banner" data-kind="${kind}" width="${size * 1.3}" height="${size}" viewBox="-3 -8 54 42" aria-hidden="true">
    <path d="${banner}" fill="${fill}" stroke="#271B12" stroke-width="4" stroke-linejoin="round"/>
    <path d="${banner}" fill="none" stroke="${selected ? '#FFF5C4' : stroke}" stroke-width="${selected ? 3 : 1.6}" ${dashAttr}/>
    <path d="M3 0V32" stroke="#422D18" stroke-width="4"/>
    <path d="M3 0V32M6 5H41M6 25H41" stroke="#F9DA91" stroke-width="1.2" opacity=".85"/>
    <path d="M3 -6L6 -1L3 1L0 -1Z" fill="#F9DA91" stroke="#39210D"/>
    ${inner}
    ${crackSvg}
  </svg>`;
}
