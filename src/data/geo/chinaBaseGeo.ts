/**
 * Historical overlays and cartographic annotations paired with the high-resolution
 * Natural Earth 10m/50m vector datasets served from /public/geo/*.geojson.
 */

import type { GeoFeatureCollection, GeoLineString, GeoPoint } from '../../types/atlas';

// Historical Eastern Han / Three Kingdoms (200 CE) Yellow River northern channel
// flowing past Yangwu, Yanjin & Baima north of Shandong into the Bohai Sea
// Between Xingyang and Baima it runs north of the Han seats of Juan, Yuanwu, Suanzao and Yan,
// and south of Huojia and Ji (CHGIS hvd_82523, 82531, 82282, 82289, 82260, 82254).
// Between those towns it follows the raised old riverbed that modern elevation data still shows. The river kept
// that bed for centuries after 200, so the exact line in 200 is a reconstruction.
// (seamless join at [113.546, 34.976] with upstream Natural Earth Yellow River).
export const YELLOW_RIVER_HAN_COURSE_GEOJSON: GeoFeatureCollection<GeoLineString> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'yellow-river-han-200',
        kind: 'river',
        name: 'Yellow River (200 CE Course)',
        zh: '黃河故道',
        note: 'Primary northern river frontier between Yuan Shao (north bank) and Cao Cao (south bank). Post-1855 shifts moved today’s course southeast.',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [113.546, 34.976], // Joins Natural Earth upstream Yellow River near Xingyang
          [113.72, 35.1],
          [113.88, 35.185],
          [114.02, 35.32],
          [114.2, 35.41], // Yanjin Ferry
          [114.34, 35.46],
          [114.48, 35.53],
          [114.62, 35.645], // Ford between Liyang and Baima
          [114.88, 35.75],
          [115.22, 35.94],
          [115.65, 36.22], // North of Shandong
          [116.12, 36.58],
          [116.58, 36.98],
          [117.04, 37.38],
          [117.48, 37.76],
          [117.88, 38.06],
          [118.22, 38.30], // Bohai Sea mouth
        ],
      },
    },
  ],
};

// Bian / Honggou Canal (鴻溝 / 汴水) — Guandu tactical & grain supply waterway
export const HISTORICAL_CANALS_GEOJSON: GeoFeatureCollection<GeoLineString> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'bian-canal',
        kind: 'canal',
        name: 'Bian Canal',
        zh: '汴水 / 鴻溝',
        note: 'Man-made Eastern Han canal linking the Yellow River past Guandu and Chenliu toward the Huai basin—a vital grain supply line.',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [113.62, 35.016], // Branches off Yellow River east of Xingyang
          [113.86, 34.83],
          [114.08, 34.72], // Guandu Camp / Zhongmu
          [114.35, 34.78], // Chenliu
          [114.74, 34.62],
          [115.20, 34.40],
          [115.84, 34.14],
          [116.50, 33.90],
          [117.10, 33.62],
          [117.60, 33.40],
          [118.35, 33.12],
        ],
      },
    },
  ],
};

export const HISTORICAL_YELLOW_RIVER_HAN_GEOJSON: GeoFeatureCollection<GeoLineString> = {
  type: 'FeatureCollection',
  features: [...YELLOW_RIVER_HAN_COURSE_GEOJSON.features, ...HISTORICAL_CANALS_GEOJSON.features],
};

const RIVER_DISPLAY_META: Record<string, { en: string; zh: string; note: string }> = {
  Huang: { en: 'Yellow River', zh: '黃河', note: 'Major northern river shaping the Central Plains frontier.' },
  'Chang Jiang': { en: 'Yangtze River', zh: '長江', note: 'Great southern river barrier separating Cao Wei from Eastern Wu.' },
  Yangtze: { en: 'Yangtze River', zh: '長江', note: 'Great southern river barrier separating Cao Wei from Eastern Wu.' },
  Jinsha: { en: 'Jinsha River (Upper Yangtze)', zh: '金沙江', note: 'Upper gorge reaches of the Yangtze.' },
  Han: { en: 'Han River', zh: '漢水', note: 'Strategic tributary running from Hanzhong past Xiangyang to the Yangtze.' },
  Huai: { en: 'Huai River', zh: '淮河', note: 'Contested frontier river between Cao Wei and Eastern Wu.' },
  Wei: { en: 'Wei River', zh: '渭河', note: 'Key river valley running past Chang’an and Tong Pass.' },
  Xiang: { en: 'Xiang River', zh: '湘江', note: 'Major north–south waterway of southern Jing Province.' },
  Yuan: { en: 'Yuan River', zh: '沅水', note: 'Western tributary feeding Dongting Lake in Jing Province.' },
  Gan: { en: 'Gan River', zh: '贛江', note: 'River corridor feeding Poyang Lake in Yang Province.' },
  Liao: { en: 'Liao River', zh: '遼河', note: 'Principal river of Liaodong in the far northeast.' },
  Yalu: { en: 'Yalu River', zh: '鴨綠江', note: 'Northeast frontier river.' },
  Min: { en: 'Min River', zh: '岷江', note: 'Key irrigation and transit river of the Sichuan Basin.' },
  Jialing: { en: 'Jialing River', zh: '嘉陵江', note: 'River corridor linking Hanzhong to the Sichuan Basin.' },
  Pearl: { en: 'Pearl River', zh: '珠江', note: 'Main river system of Lingnan (Jiao Province).' },
};

const HAN_YELLOW_RIVER_SPLIT_LNG = 113.546;

export interface RawRiverCollection {
  type: 'FeatureCollection';
  features: Array<{
    type: 'Feature';
    properties?: { name?: string | null; rank?: number; [k: string]: unknown };
    geometry:
      | { type: 'LineString'; coordinates: [number, number][] }
      | { type: 'MultiLineString'; coordinates: [number, number][][] };
  }>;
}

/**
 * Splits the Natural Earth `east_asia_rivers.geojson` dataset into:
 *  - `historicalRivers`: all rivers minus the post-1855 modern downstream Yellow River channel
 *    (replaced by `YELLOW_RIVER_HAN_COURSE_GEOJSON` so 200 CE maps never show two Yellow Rivers),
 *  - `modernYellowRiver`: the post-1855 downstream Yellow River channel for optional comparison
 *    when the user turns on the "Modern Reference" layer.
 */
export function splitModernYellowRiver(raw: RawRiverCollection): {
  historicalRivers: GeoFeatureCollection<GeoLineString>;
  modernYellowRiver: GeoFeatureCollection<GeoLineString>;
} {
  const historicalRivers: GeoFeatureCollection<GeoLineString>['features'] = [];
  const modernYellowRiver: GeoFeatureCollection<GeoLineString>['features'] = [];

  for (const feat of raw.features) {
    const rawName = feat.properties?.name ?? '';
    const rank = typeof feat.properties?.rank === 'number' ? feat.properties.rank : 5;
    const meta = RIVER_DISPLAY_META[rawName];
    const displayName = meta?.en ?? (rawName ? `${rawName} River` : 'Tributary River');
    const zh = meta?.zh ?? '';
    const note = meta?.note ?? 'Major natural waterway from Natural Earth 10m river data.';

    const parts: [number, number][][] =
      feat.geometry.type === 'LineString'
        ? [feat.geometry.coordinates]
        : feat.geometry.coordinates;

    const isLowerHuang =
      rawName === 'Huang' &&
      parts.some((p) => p.some(([lng, lat]) => lng > 113.5 && lat >= 34.4 && lat <= 38.4));

    if (!isLowerHuang) {
      for (const coords of parts) {
        if (coords.length < 2) continue;
        historicalRivers.push({
          type: 'Feature',
          properties: {
            id: `river-${rawName || 'unnamed'}-${historicalRivers.length}`,
            kind: 'river',
            name: displayName,
            zh,
            note,
            rank,
          },
          geometry: { type: 'LineString', coordinates: coords },
        });
      }
      continue;
    }

    // Separate upstream Yellow River (unchanged west of Xingyang) from post-1855 downstream course
    for (const coords of parts) {
      if (coords.length < 2) continue;
      const splitIdx = coords.findIndex(([lng]) => lng >= HAN_YELLOW_RIVER_SPLIT_LNG);
      if (splitIdx === -1) {
        historicalRivers.push({
          type: 'Feature',
          properties: { id: `huang-upstream-${historicalRivers.length}`, kind: 'river', name: displayName, zh, note, rank },
          geometry: { type: 'LineString', coordinates: coords },
        });
      } else if (splitIdx === 0) {
        modernYellowRiver.push({
          type: 'Feature',
          properties: {
            id: `huang-modern-${modernYellowRiver.length}`,
            kind: 'modern-river',
            name: 'Modern Yellow River Course',
            zh: '今黃河河道',
            note: 'Post-1855 channel shown for comparison. In 200 CE the river flowed farther north past Yanjin and Baima.',
            rank,
          },
          geometry: { type: 'LineString', coordinates: coords },
        });
      } else {
        historicalRivers.push({
          type: 'Feature',
          properties: { id: `huang-upstream-${historicalRivers.length}`, kind: 'river', name: displayName, zh, note, rank },
          geometry: { type: 'LineString', coordinates: coords.slice(0, splitIdx + 1) },
        });
        modernYellowRiver.push({
          type: 'Feature',
          properties: {
            id: `huang-modern-${modernYellowRiver.length}`,
            kind: 'modern-river',
            name: 'Modern Yellow River Course',
            zh: '今黃河河道',
            note: 'Post-1855 channel shown for comparison. In 200 CE the river flowed farther north past Yanjin and Baima.',
            rank,
          },
          geometry: { type: 'LineString', coordinates: coords.slice(splitIdx) },
        });
      }
    }
  }

  return {
    historicalRivers: { type: 'FeatureCollection', features: historicalRivers },
    modernYellowRiver: { type: 'FeatureCollection', features: modernYellowRiver },
  };
}

// Ancient Han 13 Provinces (十三州) approximate schematic dividing lines & labels
export const HAN_PROVINCES_LINES_GEOJSON: GeoFeatureCollection<GeoLineString> = {
  type: 'FeatureCollection',
  features: [
    // Jing / Yi divider
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[109.7, 32.8], [109.5, 30.8], [108.9, 28.0], [108.4, 25.5]] } },
    // Yi / Liang divider
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[103.5, 33.4], [106.2, 33.2], [109.7, 32.8]] } },
    // Sili / Liang / Bing / Ji approximate divisions
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[109.7, 32.8], [110.2, 34.8], [110.8, 36.5], [112.4, 35.8], [113.7, 35.1]] } },
    // Bing / Ji (Taihang)
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[113.0, 35.3], [113.8, 37.4], [114.8, 39.8]] } },
    // You / Ji
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[114.8, 39.8], [116.5, 38.9], [118.2, 38.4]] } },
    // Ji / Yan / Qing
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[114.2, 35.1], [116.2, 36.2], [118.2, 37.4]] } },
    // Yan / Xu / Yu
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[113.7, 35.1], [113.8, 33.5], [114.5, 32.2]] } },
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[116.2, 36.2], [117.1, 34.5], [116.8, 32.8]] } },
    // Yu / Jing
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[111.5, 33.5], [113.2, 32.5], [115.2, 31.8]] } },
    // Jing / Yang
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[115.2, 31.8], [115.6, 29.8], [115.0, 27.6], [114.2, 25.0]] } },
    // Yang / Xu (Huai)
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[115.2, 31.8], [117.0, 32.5], [119.5, 32.8], [120.8, 33.2]] } },
    // Jiao (Lingnan) / Jing & Yang (Nanling)
    { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[108.4, 25.5], [111.5, 25.2], [114.2, 25.0], [116.8, 24.4]] } },
  ],
};

export const HAN_PROVINCES_LABELS_GEOJSON: GeoFeatureCollection<GeoPoint> = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { en: 'You', zh: '幽州' }, geometry: { type: 'Point', coordinates: [117.6, 40.3] } },
    { type: 'Feature', properties: { en: 'Ji', zh: '冀州' }, geometry: { type: 'Point', coordinates: [115.5, 37.6] } },
    { type: 'Feature', properties: { en: 'Bing', zh: '并州' }, geometry: { type: 'Point', coordinates: [112.1, 37.8] } },
    { type: 'Feature', properties: { en: 'Qing', zh: '青州' }, geometry: { type: 'Point', coordinates: [119.2, 36.8] } },
    { type: 'Feature', properties: { en: 'Yan', zh: '兗州' }, geometry: { type: 'Point', coordinates: [115.8, 35.1] } },
    { type: 'Feature', properties: { en: 'Sili', zh: '司隸' }, geometry: { type: 'Point', coordinates: [111.2, 34.4] } },
    { type: 'Feature', properties: { en: 'Yu', zh: '豫州' }, geometry: { type: 'Point', coordinates: [114.6, 33.5] } },
    { type: 'Feature', properties: { en: 'Xu', zh: '徐州' }, geometry: { type: 'Point', coordinates: [118.2, 34.2] } },
    { type: 'Feature', properties: { en: 'Liang', zh: '涼州' }, geometry: { type: 'Point', coordinates: [103.1, 36.7] } },
    { type: 'Feature', properties: { en: 'Yi', zh: '益州' }, geometry: { type: 'Point', coordinates: [104.5, 29.5] } },
    { type: 'Feature', properties: { en: 'Jing', zh: '荊州' }, geometry: { type: 'Point', coordinates: [112.3, 29.8] } },
    { type: 'Feature', properties: { en: 'Yang', zh: '揚州' }, geometry: { type: 'Point', coordinates: [118.3, 29.6] } },
    { type: 'Feature', properties: { en: 'Jiao', zh: '交州' }, geometry: { type: 'Point', coordinates: [110.2, 22.8] } },
  ],
};

// Subtle graticule lines for authentic atlas orientation
export const GRATICULE_GEOJSON: GeoFeatureCollection<GeoLineString> = {
  type: 'FeatureCollection',
  features: [
    ...[85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135].map((lng) => ({
      type: 'Feature' as const,
      properties: { label: `${lng}°E` },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [lng, 12] as [number, number],
          [lng, 50] as [number, number],
        ],
      },
    })),
    ...[15, 20, 25, 30, 35, 40, 45].map((lat) => ({
      type: 'Feature' as const,
      properties: { label: `${lat}°N` },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [80, lat] as [number, number],
          [138, lat] as [number, number],
        ],
      },
    })),
  ],
};

// Geographic region, sea & major river labels aligned with Natural Earth 10m/50m geography
export const GEO_LABELS_GEOJSON: GeoFeatureCollection<GeoPoint> = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { en: 'BOHAI SEA', zh: '渤海', kind: 'sea' }, geometry: { type: 'Point', coordinates: [119.9, 38.65] } },
    { type: 'Feature', properties: { en: 'YELLOW SEA', zh: '黃海', kind: 'sea' }, geometry: { type: 'Point', coordinates: [123.3, 35.1] } },
    { type: 'Feature', properties: { en: 'EAST CHINA SEA', zh: '東海', kind: 'sea' }, geometry: { type: 'Point', coordinates: [124.4, 28.0] } },
    { type: 'Feature', properties: { en: 'SOUTH CHINA SEA', zh: '南海', kind: 'sea' }, geometry: { type: 'Point', coordinates: [115.2, 19.6] } },
    { type: 'Feature', properties: { en: 'Hexi Corridor', zh: '河西走廊', kind: 'region' }, geometry: { type: 'Point', coordinates: [99.6, 39.2] } },
    { type: 'Feature', properties: { en: 'Northern Steppes', zh: '塞外草原', kind: 'region' }, geometry: { type: 'Point', coordinates: [111.5, 42.6] } },
    { type: 'Feature', properties: { en: 'Liaodong', zh: '遼東', kind: 'region' }, geometry: { type: 'Point', coordinates: [123.0, 41.3] } },
    { type: 'Feature', properties: { en: 'Sichuan Basin', zh: '巴蜀盆地', kind: 'region' }, geometry: { type: 'Point', coordinates: [105.2, 30.2] } },
    { type: 'Feature', properties: { en: 'Nanzhong', zh: '南中', kind: 'region' }, geometry: { type: 'Point', coordinates: [102.6, 25.0] } },
    { type: 'Feature', properties: { en: 'Taiwan (Yizhou)', zh: '夷洲', kind: 'region' }, geometry: { type: 'Point', coordinates: [121.0, 23.7] } },
    { type: 'Feature', properties: { en: 'Hainan', zh: '珠崖', kind: 'region' }, geometry: { type: 'Point', coordinates: [109.75, 19.15] } },
    { type: 'Feature', properties: { en: 'Yellow River', zh: '黃河', kind: 'river' }, geometry: { type: 'Point', coordinates: [108.9, 40.6] } },
    { type: 'Feature', properties: { en: 'Yangtze River', zh: '長江', kind: 'river' }, geometry: { type: 'Point', coordinates: [116.8, 30.15] } },
  ],
};
