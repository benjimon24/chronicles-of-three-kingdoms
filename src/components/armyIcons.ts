import { counters } from './iconStandards';
import { glyphs, glyphSvg, INK, IVORY, OUTLINE, RIM, type Glyph } from './iconGlyphs';
import { portraitStyle } from '../data/portraits';
import type { ArmyUnitKind, ArmyUnitStatus, BilingualName } from '../types/atlas';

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

const emblems: Record<ArmyUnitKind, Glyph> = {
  infantry: 'soldier', cavalry: 'horse', navy: 'boat', garrison: 'fort', supply: 'cart',
};
/** The emperor commands no army: a round ivory seal with his beaded crown, never an army block. */
export function renderEmperorSvg(size = counters.emperor, selected = false): string {
  const unit = 24 / size;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="display:block">
    <circle cx="12" cy="12" r="10.2" fill="${IVORY}" stroke="${INK}" stroke-width="${OUTLINE * unit}"/>
    <circle cx="12" cy="12" r="10.2" fill="none" stroke="${selected ? '#FDE68A' : '#B3261E'}" stroke-width="${RIM * unit}"/>
    <path transform="translate(3.7 3.4) scale(.69)" d="${glyphs.emperor}" fill="#B3261E"/>
  </svg>`;
}

/** Bands without a named leader are called by what they are, such as "Relief cavalry" or "Zhang Jue’s riders". */
const isPerson = (name: string) => /^\p{Lu}[\p{L}’]*( \p{Lu}[\p{L}’]*)*$/u.test(name) && !/Turbans|Retreat|Fleet|’s /.test(name);
/** The first person in a label such as "Liu Bei, Guan Yu & Zhang Fei" or "曹操 / 劉備", without notes such as "(Wei)" or "†". */
export function leaderOf(label: BilingualName): BilingualName | undefined {
  const en = label.en.split(/, | & | \/ /)[0].replace(/ (\(.*\)|†)$/, '');
  return isPerson(en) ? { en, zh: label.zh.split(/、| \/ /)[0] } : undefined;
}

/** Most faces one frame shows. The label under it still names everyone. */
const FACES = 3;
/** The people who travel with an army, its leader first, when the label names more than one. */
export function companyOf(label: BilingualName): BilingualName[] {
  const zh = label.zh.split(/、| \/ /);
  return label.en.split(/, | & | \/ /).flatMap((en, i) => {
    const person = leaderOf({ en, zh: zh[i] ?? '' });
    return person?.zh ? [person] : [];
  }).slice(0, FACES);
}

interface ArmyIcon {
  /** Whose army it is. Without a named leader the icon shows the kind of force. */
  leader?: BilingualName;
  /** Everyone to show side by side in one frame, leader first. One person or none leaves the plain icon. */
  company?: BilingualName[];
  kind: ArmyUnitKind;
  color: string;
  borderColor: string;
  status: ArmyUnitStatus;
  selected?: boolean;
  facesLeft?: boolean;
  /** Pixels, when it is not drawn at the size the map asks for. */
  size?: number;
}
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** A painted face, or a name seal for someone nobody has painted yet. */
function likeness({ en, zh }: BilingualName): string {
  const face = portraitStyle(en);
  return face
    ? `<span class="army-portrait" style="background-image:${face.backgroundImage};background-size:${face.backgroundSize};background-position:${face.backgroundPosition}"></span>`
    : `<span class="army-seal" lang="zh-Hant" data-letters="${Math.min(4, [...zh].length)}">${escape(zh)}</span>`;
}

/**
 * Every army is this square frame in its side's color, alone or in battle. Inside is its leader's face,
 * a name seal for a leader nobody has painted yet, or an emblem for a band with no named leader.
 * A dashed rim means the army is pulling back. A dark, cracked frame means it is beaten.
 */
export function renderArmyIcon({ leader, company = [], kind, color, borderColor, status, selected, facesLeft, size }: ArmyIcon): string {
  const ink = status === 'routed' ? '#FCA5A5' : status !== 'retreating' && ['#F0C326', '#F6EBD3'].includes(color) ? INK : IVORY;
  const flip = facesLeft && kind === 'cavalry' ? ' transform="translate(24 0) scale(-1 1)"' : '';
  const together = company.length > 1;
  const inside = together
    ? `<span class="army-company">${company.map((p) => `<span>${likeness(p)}</span>`).join('')}</span>`
    : leader
      ? likeness(leader)
      : `<svg viewBox="0 0 24 24"><path${flip} d="${glyphs[emblems[kind]]}" fill="${ink}"/></svg>`;
  const crack = status === 'routed'
    ? `<svg class="army-crack" viewBox="0 0 40 40"><path d="M22 0L28 12L19 22L26 40" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></svg>` : '';
  const vars = `--army:${color};--rim:${selected ? '#FDE68A' : borderColor};--ink:${ink}${size ? `;--army-size:${size}px` : ''}`;
  return `<span class="army-icon"${together ? ` data-faces="${company.length}"` : ''} data-status="${status}" aria-hidden="true" style="${vars}">${inside}${crack}</span>`;
}

/** The same emblem on its own, for lists in the side panel. */
export function getArmyIconSvg(kind: ArmyUnitKind): string {
  return glyphSvg(emblems[kind] ?? 'soldier');
}
