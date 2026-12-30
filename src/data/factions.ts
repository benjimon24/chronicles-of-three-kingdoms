import type { EraDef, FactionDef, FactionFamilyId, FactionId } from '../types/atlas';

export const FACTIONS: Record<FactionId, FactionDef> = {
  wei: {
    id: 'wei',
    family: 'wei',
    name: { en: 'Cao Wei', zh: '曹魏' },
    shortName: 'Wei',
    color: '#2361B2',
    softTint: '#DBEAFE',
    fillOpacity: 0.28,
    borderColor: '#60A5FA',
    description:
      'Founded by Cao Cao’s political and military consolidation of the Central Plains; formally established as the dynasty of Wei by Cao Pi in 220 CE.',
  },
  shu: {
    id: 'shu',
    family: 'shu',
    name: { en: 'Shu Han', zh: '蜀漢' },
    shortName: 'Shu',
    color: '#228449',
    softTint: '#DCFCE7',
    fillOpacity: 0.28,
    borderColor: '#4ADE80',
    description:
      'Established by Liu Bei in Yi Province (Sichuan) as the legitimate continuation of the Han imperial house, guided by Zhuge Liang.',
  },
  wu: {
    id: 'wu',
    family: 'wu',
    name: { en: 'Eastern Wu', zh: '東吳' },
    shortName: 'Wu',
    color: '#C53329',
    softTint: '#FEE2E2',
    fillOpacity: 0.28,
    borderColor: '#F87171',
    description:
      'Forged across Jiangdong and the lower Yangtze by Sun Jian, Sun Ce, and Sun Quan, anchored by naval power and riverine defense.',
  },
  han: {
    id: 'han',
    family: 'han',
    name: { en: 'Han & Warlords', zh: '漢室 / 群雄' },
    shortName: 'Han / Warlords',
    color: '#AD6033',
    softTint: '#FEF3C7',
    fillOpacity: 0.25,
    // Copper, so other warlords' towns are not mistaken for Yuan Shao's yellow.
    borderColor: '#DB8A5C',
    description:
      'The declining Eastern Han court, Yellow Turban rebels, Dong Zhuo, Yuan Shao, and independent regional warlords of the late 2nd century.',
  },
  jin: {
    id: 'jin',
    family: 'wei',
    name: { en: 'Western Jin', zh: '西晉' },
    shortName: 'Jin (ex-Wei)',
    color: '#168CA4',
    softTint: '#E0E7FF',
    fillOpacity: 0.28,
    borderColor: '#70DFEB',
    description:
      'Successor state founded by the Sima clan after supplanting Cao Wei (265 CE), completing the reunification of China in 280 CE.',
  },
  contested: {
    id: 'contested',
    family: 'han',
    name: { en: 'Contested / Frontier', zh: '交戰 / 邊疆' },
    shortName: 'Contested',
    color: '#92400E',
    softTint: '#FEF3C7',
    fillOpacity: 0.14,
    borderColor: '#D97706',
    description:
      'Disputed borderlands, autonomous tribal confederations (e.g., Nanzhong, northern steppes), or regions where historical control is uncertain.',
  },
};

export const FACTION_FAMILIES: { id: FactionFamilyId; label: string; zh: string; color: string; tint: string }[] = [
  { id: 'wei', label: 'Cao Wei', zh: '魏', color: '#2361B2', tint: '#DBEAFE' },
  { id: 'shu', label: 'Shu Han', zh: '蜀漢', color: '#228449', tint: '#DCFCE7' },
  { id: 'wu', label: 'Eastern Wu', zh: '東吳', color: '#C53329', tint: '#FEE2E2' },
  { id: 'han', label: 'Han & Early Warlords', zh: '漢室 / 群雄', color: '#AD6033', tint: '#FEF3C7' },
];

export const ERAS: EraDef[] = [
  {
    id: 'han_collapse',
    label: 'Fall of Han',
    rangeLabel: '184–191',
    startYear: 184,
    endYear: 193,
  },
  {
    id: 'warlords',
    label: 'Warlord Era',
    rangeLabel: '192–219',
    startYear: 192,
    endYear: 219,
  },
  {
    id: 'three_kingdoms',
    label: 'Three Kingdoms',
    rangeLabel: '220–249',
    startYear: 220,
    endYear: 259,
  },
  {
    id: 'reunification',
    label: 'Reunification',
    rangeLabel: '260–280',
    startYear: 260,
    endYear: 280,
  },
];

export const CHINA_FULL_VIEW: {
  center: [number, number];
  zoom: number;
  bounds: [[number, number], [number, number]];
} = {
  center: [109.5, 32.8],
  zoom: 4.15,
  bounds: [
    [93.5, 18.0],
    [125.5, 43.2],
  ],
};

export function getFactionColor(factionId: FactionId): string {
  return FACTIONS[factionId]?.color ?? FACTIONS.han.color;
}

export function getFactionBorderColor(factionId: FactionId): string {
  return FACTIONS[factionId]?.borderColor ?? FACTIONS.han.borderColor;
}

export function getFactionName(factionId: FactionId): string {
  const f = FACTIONS[factionId];
  return f ? `${f.name.en} / ${f.name.zh}` : 'Unknown';
}
