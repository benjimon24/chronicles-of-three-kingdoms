import fs from 'node:fs';
import path from 'node:path';

const riversGeo = JSON.parse(fs.readFileSync(path.resolve('public/geo/east_asia_rivers.geojson'), 'utf8'));
const locSource = fs.readFileSync(path.resolve('src/data/locations.ts'), 'utf8');

function simplifyDP(pts, eps) {
  if (pts.length <= 2) return pts;
  let maxDist = 0;
  let idx = 0;
  const [x1, y1] = pts[0];
  const [x2, y2] = pts[pts.length - 1];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const denom = Math.hypot(dx, dy) || 1e-12;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const dist = Math.abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / denom;
    if (dist > maxDist) {
      maxDist = dist;
      idx = i;
    }
  }
  if (maxDist > eps) {
    const left = simplifyDP(pts.slice(0, idx + 1), eps);
    const right = simplifyDP(pts.slice(idx), eps);
    return left.slice(0, -1).concat(right);
  }
  return [pts[0], pts[pts.length - 1]];
}

function roundPt(p) {
  return [Number(p[0].toFixed(3)), Number(p[1].toFixed(3))];
}

function dedupe(pts) {
  const out = [];
  for (const p of pts) {
    const rp = roundPt(p);
    const prev = out[out.length - 1];
    if (!prev || Math.abs(prev[0] - rp[0]) > 0.002 || Math.abs(prev[1] - rp[1]) > 0.002) {
      out.push(rp);
    }
  }
  return out;
}

function closeRing(pts) {
  const d = dedupe(pts);
  if (d.length < 3) throw new Error('Ring has fewer than 3 points');
  const first = d[0];
  const last = d[d.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    d.push([first[0], first[1]]);
  }
  return d;
}

function extractLines(name) {
  const lines = [];
  for (const f of riversGeo.features) {
    if (f.properties?.name !== name) continue;
    const g = f.geometry;
    if (g.type === 'LineString') lines.push(g.coordinates);
    if (g.type === 'MultiLineString') lines.push(...g.coordinates);
  }
  return lines;
}

function findLongest(name, filterFn) {
  const candidates = extractLines(name).filter(filterFn);
  if (candidates.length === 0) throw new Error(`No river line found for ${name}`);
  return candidates.sort((a, b) => b.length - a.length)[0];
}

function sliceByX(line, minX, maxX) {
  const pts = line.filter((p) => p[0] >= minX && p[0] <= maxX);
  return pts;
}

// --- Real Natural Earth 10m river border chains ---
// 1. Yellow River (Tong Pass 110.27,34.64 -> Zhengzhou/Wuzhi 113.55,34.92)
const huangMidRaw = findLongest('Huang', (l) => l[0][0] > 110 && l[0][0] < 110.5 && l[l.length - 1][0] > 114.5);
const huangMidToZhengzhou = simplifyDP(sliceByX(huangMidRaw, 110.2, 113.6), 0.035);
// Ensure west-to-east ordering
if (huangMidToZhengzhou[0][0] > huangMidToZhengzhou[huangMidToZhengzhou.length - 1][0]) {
  huangMidToZhengzhou.reverse();
}

// Eastern Han Yellow River northern channel (200 CE) matching src/data/geo/chinaBaseGeo.ts
const hanYellowChannel200 = [
  [113.55, 34.92],
  [114.28, 35.18], // Baima / Yanjin front
  [114.88, 35.58],
  [115.65, 36.22], // North of Shandong
  [116.55, 36.98],
  [117.45, 37.75],
  [118.18, 38.28],
  [119.3, 38.6], // into Bohai Sea (clipped by ocean mask)
];

// Full 200 CE Yellow River front (Tong Pass -> Han northern channel -> Bohai)
const yellowRiverFront200 = dedupe([...huangMidToZhengzhou, ...hanYellowChannel200]);

// 2. Yangtze River east of Xiakou/Wuchang (114.30,30.59 -> Zhenjiang 119.61,32.20 -> sea)
const yangtzeLowerRaw = findLongest('Yangtze', (l) => l[0][0] > 119 && l[l.length - 1][0] < 115);
const yangtzeLower = simplifyDP([...yangtzeLowerRaw].reverse(), 0.035); // Wuchang -> Zhenjiang
// Extend downstream across estuary to offshore clip line
const yangtzeLowerToSea = dedupe([
  ...yangtzeLower,
  [120.2, 32.06],
  [121.0, 31.82],
  [122.2, 31.48],
]);

// 3. Yangtze middle section (Dongting 113.13,29.46 -> Red Cliffs 113.84 -> Wuchang 114.30)
const yangtzeMidRaw = findLongest('Yangtze', (l) => l[0][0] > 112.9 && l[0][0] < 113.3 && l[l.length - 1][0] > 114);
const yangtzeDongtingToWuchang = simplifyDP(yangtzeMidRaw, 0.025);
if (yangtzeDongtingToWuchang[0][0] > yangtzeDongtingToWuchang[yangtzeDongtingToWuchang.length - 1][0]) {
  yangtzeDongtingToWuchang.reverse();
}

// 4. Chang Jiang upper-middle section (Three Gorges 110.2 -> Yiling 111.3 -> Jiangling 112.2 -> Dongting 113.13)
const changJiangRaw = findLongest('Chang Jiang', (l) => l.length > 300);
const changJiangGorgesToJiangling = simplifyDP(sliceByX(changJiangRaw, 110.2, 112.82), 0.03);
if (changJiangGorgesToJiangling[0][0] > changJiangGorgesToJiangling[changJiangGorgesToJiangling.length - 1][0]) {
  changJiangGorgesToJiangling.reverse();
}
const changJiangShortRaw = findLongest('Chang Jiang', (l) => l.length > 20 && l.length < 100);
const changJiangToDongting = simplifyDP(changJiangShortRaw, 0.025);
if (changJiangToDongting[0][0] > changJiangToDongting[changJiangToDongting.length - 1][0]) {
  changJiangToDongting.reverse();
}

// Full continuous Yangtze river line: Three Gorges -> Yiling -> Jiangling -> Dongting -> Chibi -> Wuchang -> Jianye -> Sea
const yangtzeGorgesToWuchang = dedupe([
  ...changJiangGorgesToJiangling,
  ...changJiangToDongting,
  ...yangtzeDongtingToWuchang,
]);
const yangtzeGorgesToSea = dedupe([...yangtzeGorgesToWuchang, ...yangtzeLowerToSea]);

// 5. Lower Han River (Xiangyang 112.14,32.01 -> Xiakou/Wuchang 114.29,30.57)
const hanLowerRaw = findLongest('Han', (l) => l[0][0] > 111.3 && l[l.length - 1][0] > 114);
const hanXiangyangToWuchang = simplifyDP(sliceByX(hanLowerRaw, 112.15, 114.32), 0.03);
if (hanXiangyangToWuchang[0][0] > hanXiangyangToWuchang[hanXiangyangToWuchang.length - 1][0]) {
  hanXiangyangToWuchang.reverse();
}

// 6. Huai River (113.72,32.42 -> 116.52,32.50 -> east to coast)
const huaiWestRaw = findLongest('Huai', (l) => l[0][0] < 114 && l[l.length - 1][0] > 115.4);
const huaiEastRaw = findLongest('Huai', (l) => l[0][0] > 115.4 && l[l.length - 1][0] > 116.3);
const huaiLine = simplifyDP(dedupe([...huaiWestRaw, ...huaiEastRaw]), 0.03);

// --- Shared strategic boundary chains (exact reversed copies guarantee zero seams!) ---
// China's coast outer envelope (kept strictly west of Taiwan/Korea/Japan & north of Hainan Strait 20.3N)
// Used with ocean-mask-cutout above territory layers for razor-sharp Natural Earth 50m coastlines!
const NORTH_FRONTIER_STEPPE_TO_LIAODONG = [
  [94.8, 40.4],
  [97.4, 40.1],
  [99.8, 39.5],
  [101.8, 38.8],
  [103.8, 38.5],
  [105.6, 39.3],
  [107.4, 40.6],
  [109.6, 40.9],
  [112.2, 41.0],
  [114.8, 41.1],
  [117.6, 41.1],
  [120.2, 41.1],
  [122.4, 41.6],
  [124.2, 41.1],
  [124.45, 40.1], // Yalu River mouth
  [123.5, 39.3], // Liaodong Bay offshore
  [121.6, 38.6], // West of Liaodong Peninsula tip
  [119.5, 38.6], // Bohai Sea
];

// East coast offshore envelope south of Liaodong down to Zhejiang/Fujian/Guangdong/Beibu Gulf
const SHANDONG_TO_HUAI_OFFSHORE = [
  [120.5, 38.0],
  [123.0, 37.55], // Shandong Peninsula east tip offshore
  [122.8, 36.2],
  [121.4, 34.9],
  [121.0, 33.4],
];

const HUAI_TO_YANGTZE_OFFSHORE = [
  [121.0, 33.4],
  [122.0, 32.1],
  [122.2, 31.48],
];

const WU_COAST_OFFSHORE = [
  [122.2, 31.48],
  [122.6, 30.2],
  [122.1, 28.5],
  [120.6, 26.2], // Stop well west of Taiwan!
  [118.4, 24.1],
  [115.8, 22.4],
  [112.5, 21.3],
  [109.9, 20.4], // Leizhou Peninsula, stays north of Hainan Strait
  [107.6, 20.9], // Gulf of Tonkin
  [106.0, 19.6], // Red River / Jiao Province south frontier
];

// Shared Wei <-> Shu border (Qinling / Daba / Upper Han north rim; keeps Hanzhong & Dingjun inside Shu, Wuzhang & Jieting inside Wei)
const WEI_SHU_BORDER = [
  [103.1, 33.4],
  [104.2, 33.65],
  [105.05, 33.55],
  [106.1, 33.48],
  [106.85, 33.65],
  [107.65, 33.6], // Just south of Wuzhang Plains (34.22) and north of Hanzhong (33.08)!
  [108.6, 33.35],
  [109.45, 33.15],
  [110.05, 32.75], // Junction near Shangyong / Upper Han
];

// Shared Shu <-> Wu border (Three Gorges / Wushan / Wuling mountains; keeps Yiling inside Wu, Baidi/Chengdu inside Shu)
const SHU_WU_BORDER = [
  [110.05, 32.75],
  [110.15, 31.8],
  [110.35, 31.02], // Wu Gorge / west of Yiling (111.30)
  [110.1, 30.15],
  [109.45, 29.05],
  [108.95, 27.6],
  [108.25, 26.5],
  [107.25, 25.45],
  [106.05, 24.45],
  [105.2, 23.2],
  [104.6, 22.0],
];

// Shared Wei <-> Wu border (219-280 CE): Shangyong -> NW of Xiangyang -> Dabie Mountains -> Hefei bridgehead (north of Chaohu) -> Lower Yangtze to Sea!
// Keeps Xiangyang (112.14,32.01) & Hefei (117.28,31.86) cleanly inside Wei; Jiangling (112.22,30.33), Chibi, Wuchang, Jianye (118.78,32.06) inside Wu!
const WEI_WU_BORDER = dedupe([
  [110.05, 32.75],
  [110.45, 32.05],
  [111.15, 31.6],
  [111.95, 31.42], // Just south of Xiangyang (112.14, 32.01), north of Jiangling (112.22, 30.33)!
  [112.55, 31.18],
  [113.3, 31.28],
  [114.25, 31.32], // Dabie mountain crest north of Wuchang (114.30, 30.55)
  [115.35, 31.35],
  [116.4, 31.28],
  [117.0, 31.45], // Dip south around Hefei (117.28, 31.86)
  [117.7, 31.58],
  // Join real Yangtze east of Chaohu/Wuhu -> Jianye (118.78,32.06 stays south inside Wu!)
  [118.36, 31.52],
  ...yangtzeLowerToSea.filter((p) => p[0] >= 118.42),
]);

// Western Hexi Corridor & Qiang/Tibetan edge of Han/Wei/Jin
const WEST_EDGE_NORTH_TO_SOUTH = [
  [94.8, 40.4], // Dunhuang / Jade Gate Pass
  [95.4, 39.2],
  [97.4, 38.6],
  [99.6, 37.9],
  [101.6, 37.0],
  [102.8, 35.8],
  [102.8, 34.6],
  [103.1, 33.4],
];

// Western edge of Shu Han (Minshan / Hengduan edge)
const SHU_WEST_EDGE = [
  [103.1, 33.4],
  [102.2, 32.0],
  [101.5, 30.2],
  [101.4, 28.4],
  [102.4, 27.2],
  [104.2, 26.8],
  [105.6, 25.8],
  [107.25, 25.45], // meets Shu-Wu border
];

// --- Assemble Exact Era Territory Polygons ---
// 1. Eastern Han Empire (184 CE)
const HAN_EMPIRE_184 = closeRing([
  ...NORTH_FRONTIER_STEPPE_TO_LIAODONG,
  ...SHANDONG_TO_HUAI_OFFSHORE,
  ...HUAI_TO_YANGTZE_OFFSHORE.slice(1),
  ...WU_COAST_OFFSHORE.slice(1),
  [104.6, 22.0],
  [102.2, 22.8],
  [99.8, 24.4],
  [99.5, 26.8],
  [101.2, 28.6],
  ...SHU_WEST_EDGE.slice(0, 4).reverse(),
  ...WEST_EDGE_NORTH_TO_SOUTH.slice().reverse(),
]);

// 2. Northern Steppes (beyond Great Wall / Yinshan / Yanshan)
const NORTHERN_STEPPES = closeRing([
  [96.0, 41.2],
  [102.0, 43.2],
  [110.0, 43.8],
  [118.5, 43.8],
  [124.2, 42.9],
  [124.2, 41.1],
  ...NORTH_FRONTIER_STEPPE_TO_LIAODONG.slice(1, 11).reverse(),
  [97.5, 40.5],
]);

// 3. Yuan Shao (200 CE) — Ji, You, Bing & Qing (north of exact Han Yellow River channel + Shandong!)
const NORTH_YUAN_200 = closeRing([
  [110.27, 34.64], // Tong Pass / Shanxi SW corner
  [110.35, 36.8],
  [110.8, 38.8],
  [111.8, 40.4],
  [114.6, 40.8],
  [117.6, 41.0],
  [120.2, 40.8],
  [121.0, 39.2],
  [119.5, 38.6],
  ...SHANDONG_TO_HUAI_OFFSHORE.slice(0, 3), // East side of Shandong Peninsula (Qing Province!)
  [119.4, 35.4], // Southern border of Qing vs Xu (Cao Cao)
  [117.6, 35.35],
  [116.2, 35.5],
  [115.2, 35.62],
  [114.88, 35.58],
  ...yellowRiverFront200.slice(0, yellowRiverFront200.length - 4).reverse(),
]);

// Shared Dabie/Huainan/Lower-Yangtze northern edge of Sun Quan east of Wuchang (seals gap between Wei & Wu!)
const WU_NORTH_EAST_EDGE_FROM_WUCHANG = dedupe([
  [114.3, 30.59],
  [114.7, 31.15],
  [115.6, 31.38],
  [116.5, 31.3],
  [117.45, 31.55],
  [118.36, 31.52],
  ...yangtzeLowerToSea.filter((p) => p[0] >= 118.42),
]);

// 4. Cao Cao (200 CE) — Yan, Yu, Xu, eastern Sili, and Huainan (EXACTLY sharing Yuan Shao's Yellow River line & meeting Jing/Wu cleanly!)
const CAO_CENTRAL_200 = closeRing([
  ...yellowRiverFront200.slice(0, yellowRiverFront200.length - 4),
  [114.88, 35.58],
  [115.2, 35.62],
  [116.2, 35.5],
  [117.6, 35.35],
  [119.4, 35.4],
  [121.4, 34.9],
  [121.0, 33.4],
  [122.0, 32.1],
  ...yangtzeLowerToSea.slice().reverse().filter((p) => p[0] >= 118.42),
  [118.36, 31.52],
  [117.45, 31.55],
  [116.5, 31.3],
  [115.6, 31.38],
  [115.2, 31.8],
  [113.72, 32.42],
  [112.9, 32.65], // Nanyang / northern Jing divide
  [111.55, 33.35],
  [110.27, 34.64], // Tong Pass
]);

// 5. Guandu Contested Tactical Corridor (200 CE) — tight strip along Baima, Yanjin, Yangwu, Wuchao & Guandu
const GUANDU_CONTESTED_200 = closeRing([
  [113.78, 34.98],
  [114.12, 35.32],
  [114.62, 35.68],
  [114.82, 35.55],
  [114.64, 35.06],
  [114.32, 34.62],
  [113.86, 34.6],
  [113.68, 34.8],
]);

// 6. Sun Ce / Sun Quan (200 CE — Jiangdong / Yang Province south of Yangtze & Huainan edge)
const WU_JIANGDONG_200 = closeRing([
  [115.65, 29.85], // Jiujiang / Poyang west
  [115.2, 31.8],
  [115.6, 31.38],
  [116.5, 31.3],
  [117.45, 31.55],
  [118.36, 31.52],
  ...yangtzeLowerToSea.filter((p) => p[0] >= 118.42),
  ...WU_COAST_OFFSHORE.slice(1, 5), // Down to Fujian/Guangdong edge
  [116.2, 24.8],
  [115.25, 26.2],
  [115.1, 28.1],
]);

// 7. Liu Biao (200 CE — Jing Province)
const JING_LIU_BIAO_200 = closeRing([
  [110.05, 32.75],
  [111.55, 33.35],
  [112.9, 32.65],
  [113.72, 32.42],
  [115.2, 31.8],
  [115.65, 29.85],
  [115.1, 28.1],
  [115.25, 26.2],
  [114.4, 24.9],
  [111.4, 24.9],
  [109.1, 25.4],
  [108.95, 27.6],
  [109.45, 29.05],
  [110.1, 30.15],
  [110.35, 31.02],
  [110.15, 31.8],
]);

// 8. Liu Zhang (200 CE — Yi Province / Sichuan Basin)
const YI_LIU_ZHANG_200 = closeRing([
  ...SHU_WEST_EDGE,
  ...SHU_WU_BORDER.slice(0, 7).reverse(), // up to Shangyong
  [107.6, 33.2],
  [105.05, 33.55],
  [104.2, 33.65],
  [103.1, 33.4],
]);

// 9. Dong Zhuo (189–191 CE — Guanzhong, Chang'an, Luoyang to Hulao Pass)
const DONG_ZHUO_189 = closeRing([
  ...WEST_EDGE_NORTH_TO_SOUTH,
  [106.1, 33.48],
  [108.6, 33.35],
  [110.6, 33.35],
  [112.4, 33.45],
  [113.28, 34.45],
  [113.22, 34.92], // Hulao Pass east of Luoyang
  ...huangMidToZhengzhou.slice(0, -1).reverse(),
  [110.27, 36.2],
  [108.2, 36.8],
  [105.2, 37.2],
  [102.0, 38.4],
  [97.5, 40.5],
]);

// 10. Anti-Dong Zhuo Coalition (189–191 CE — eastern warlords east of Hulao Pass)
const COALITION_EAST_189 = closeRing([
  [113.22, 34.92],
  [113.28, 34.45],
  [112.4, 33.45],
  [113.72, 32.42],
  ...huaiLine,
  [118.4, 32.8],
  [121.0, 33.4],
  ...SHANDONG_TO_HUAI_OFFSHORE.slice().reverse(),
  [119.5, 38.6],
  [117.4, 38.8],
  [114.6, 38.4],
  [113.4, 36.6],
]);

// 11. Cao Wei (208 CE — Battle of Red Cliffs)
// Controls North China + Hexi + Liaodong + Northern Jing down to EXACT real Yangtze (Xiangyang, Jiangling, north shore of Chibi!)
const WEI_NORTH_208 = closeRing([
  ...WEST_EDGE_NORTH_TO_SOUTH,
  ...WEI_SHU_BORDER,
  ...SHU_WU_BORDER.slice(1, 3), // down to Three Gorges (110.35, 31.02)
  ...yangtzeGorgesToWuchang, // REAL Yangtze through Yiling, Jiangling, Dongting, Chibi -> Wuchang!
  ...WU_NORTH_EAST_EDGE_FROM_WUCHANG.slice(1),
  ...HUAI_TO_YANGTZE_OFFSHORE.slice().reverse(),
  ...SHANDONG_TO_HUAI_OFFSHORE.slice().reverse(),
  ...NORTH_FRONTIER_STEPPE_TO_LIAODONG.slice().reverse(),
]);

// 12. Eastern Wu (208 CE) — Jiangdong + Dabie/Yangtze south bank seamlessly matching Wei east of Wuchang!
const WU_208 = closeRing([
  ...WU_NORTH_EAST_EDGE_FROM_WUCHANG,
  ...WU_COAST_OFFSHORE.slice(1),
  [109.2, 23.8],
  [111.0, 25.0],
  [114.1, 25.4],
  [114.35, 27.6],
  [114.42, 29.2],
  [114.15, 29.95],
  [114.3, 30.59],
]);

// 13. Liu Bei Allied Camp (208 CE) — tight south-bank corridor hugging real Yangtze opposite Jiangling & Chibi!
const LIU_BEI_208 = closeRing([
  [113.13, 29.46], // Dongting mouth
  ...yangtzeDongtingToWuchang, // exact real Yangtze past Chibi!
  [114.15, 29.95],
  [114.42, 29.2],
  [113.85, 28.45],
  [112.9, 28.65],
]);

// 14. Tripartite Cao Wei (219-263 CE)
const WEI_TRIPARTITE = closeRing([
  ...WEST_EDGE_NORTH_TO_SOUTH,
  ...WEI_SHU_BORDER,
  ...WEI_WU_BORDER.slice(1),
  ...HUAI_TO_YANGTZE_OFFSHORE.slice().reverse(),
  ...SHANDONG_TO_HUAI_OFFSHORE.slice().reverse(),
  ...NORTH_FRONTIER_STEPPE_TO_LIAODONG.slice().reverse(),
]);

// 15. Tripartite Shu Han (214-263 CE)
const SHU_TRIPARTITE = closeRing([
  ...SHU_WEST_EDGE,
  ...SHU_WU_BORDER.slice(0, 8).reverse(), // Wait: ensure exact match to WEI_SHU_BORDER junction [110.05, 32.75]!
  ...WEI_SHU_BORDER.slice(0, -1).reverse(),
]);

// Wait: let's fix SHU_TRIPARTITE junction cleanly — SHU_WEST_EDGE ends at [107.25, 25.45] (index 7 of SHU_WU_BORDER)
const shuWuToJunction = SHU_WU_BORDER.slice(0, 8).reverse(); // [107.25,25.45] -> [110.05,32.75]
const SHU_TRIPARTITE_CLEAN = closeRing([
  ...SHU_WEST_EDGE,
  ...shuWuToJunction.slice(1),
  ...WEI_SHU_BORDER.slice(0, -1).reverse(),
]);

// 16. Tripartite Eastern Wu (219-280 CE) — exact shared borders with Wei AND Shu + full Jiao Province!
const WU_TRIPARTITE = closeRing([
  ...WEI_WU_BORDER,
  ...WU_COAST_OFFSHORE.slice(1),
  [104.6, 22.0],
  ...SHU_WU_BORDER.slice(0, -1).reverse(),
]);

// 17. Nanzhong Autonomous Frontier (220-263 CE)
const NANZHONG_FRONTIER = closeRing([
  [100.0, 27.6],
  ...SHU_WEST_EDGE.slice(4), // [102.4,27.2] -> [107.25,25.45]
  ...SHU_WU_BORDER.slice(8), // [106.05,24.45] -> [104.6,22.0]
  [101.8, 21.8],
  [99.6, 23.8],
  [99.3, 26.0],
]);

// 18. Western Jin (280 CE — seamless union of Wei + Shu + Nanzhong against Wu!)
const JIN_280 = closeRing([
  ...WEST_EDGE_NORTH_TO_SOUTH,
  ...SHU_WEST_EDGE.slice(1, 5),
  [100.0, 27.6],
  [99.3, 26.0],
  [99.6, 23.8],
  [101.8, 21.8],
  [104.6, 22.0],
  ...SHU_WU_BORDER.slice(0, -1).reverse(),
  ...WEI_WU_BORDER.slice(1),
  ...HUAI_TO_YANGTZE_OFFSHORE.slice().reverse(),
  ...SHANDONG_TO_HUAI_OFFSHORE.slice().reverse(),
  ...NORTH_FRONTIER_STEPPE_TO_LIAODONG.slice().reverse(),
]);

// Post-Guandu Cao Cao (200 CE Moment 5 — pushes across to northern edge of Baima/Yanjin)
const CAO_CENTRAL_200_POST = closeRing([
  ...huangMidToZhengzhou,
  [114.28, 35.18],
  [114.62, 35.68],
  [115.2, 35.68],
  [116.2, 35.5],
  [117.6, 35.35],
  [119.4, 35.4],
  [121.4, 34.9],
  [121.0, 33.4],
  [122.0, 32.1],
  ...yangtzeLowerToSea.slice().reverse().filter((p) => p[0] >= 118.42),
  [118.36, 31.52],
  [117.45, 31.55],
  [116.5, 31.3],
  [115.6, 31.38],
  [115.2, 31.8],
  [113.72, 32.42],
  [112.9, 32.65],
  [111.55, 33.35],
  [110.27, 34.64],
]);

// Yellow Turban uprising zones (184 CE) — realistic spread across Julu, Yingchuan & Qingzhou
const YELLOW_TURBAN_184 = closeRing([
  [113.2, 34.5],
  [113.6, 35.2],
  [114.6, 37.6],
  [115.8, 38.0],
  [117.6, 37.5],
  [118.6, 36.8],
  [118.0, 35.2],
  [116.8, 34.2],
  [115.2, 33.6],
  [113.7, 33.6],
]);

// --- Point-in-polygon verification against ALL key historical cities! ---
function pointInRing(pt, ring) {
  const [x, y] = pt;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-18) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

const cities = {};
const re = /id:\s*'([^']+)'[\s\S]*?coordinates:\s*\[([0-9.\-]+),\s*([0-9.\-]+)\]/g;
let m;
while ((m = re.exec(locSource))) {
  cities[m[1]] = [Number(m[2]), Number(m[3])];
}

const checks = [
  ['HAN_EMPIRE_184', HAN_EMPIRE_184, ['luoyang', 'changan', 'xuchang', 'ye', 'chengdu', 'jianye', 'xiangyang', 'jiangling', 'hanzhong', 'hefei', 'xiapi', 'julu', 'wuchang', 'panyu', 'wuwei', 'xiangping']],
  ['NORTH_YUAN_200', NORTH_YUAN_200, ['ye', 'julu']],
  ['CAO_CENTRAL_200', CAO_CENTRAL_200, ['xuchang', 'luoyang', 'guandu', 'chenliu', 'xiapi', 'hulao-pass']],
  ['GUANDU_CONTESTED_200', GUANDU_CONTESTED_200, ['baima', 'yanjin', 'yangwu', 'wuchao', 'guandu']],
  ['WU_JIANGDONG_200', WU_JIANGDONG_200, ['jianye']],
  ['JING_LIU_BIAO_200', JING_LIU_BIAO_200, ['xiangyang', 'jiangling', 'wuchang', 'chibi']],
  ['YI_LIU_ZHANG_200', YI_LIU_ZHANG_200, ['chengdu']],
  ['DONG_ZHUO_189', DONG_ZHUO_189, ['changan', 'luoyang', 'wuwei']],
  ['COALITION_EAST_189', COALITION_EAST_189, ['xuchang', 'ye', 'julu', 'xiapi']],
  ['WEI_NORTH_208', WEI_NORTH_208, ['luoyang', 'changan', 'xuchang', 'ye', 'xiangyang', 'jiangling', 'hefei', 'xiapi', 'wuwei', 'xiangping']],
  ['WU_208', WU_208, ['jianye', 'panyu']],
  ['WEI_TRIPARTITE', WEI_TRIPARTITE, ['luoyang', 'changan', 'xuchang', 'ye', 'xiangyang', 'hefei', 'xiapi', 'julu', 'wuzhang', 'jieting', 'wuwei', 'xiangping']],
  ['SHU_TRIPARTITE', SHU_TRIPARTITE_CLEAN, ['chengdu', 'hanzhong', 'dingjun', 'jiange', 'yinping']],
  ['WU_TRIPARTITE', WU_TRIPARTITE, ['jianye', 'wuchang', 'jiangling', 'chibi', 'yiling', 'panyu']],
  ['NANZHONG_FRONTIER', NANZHONG_FRONTIER, ['dian']],
  ['JIN_280', JIN_280, ['luoyang', 'changan', 'chengdu', 'hanzhong', 'xiangyang', 'hefei', 'dian', 'wuwei', 'xiangping']],
];

let failed = 0;
for (const [label, ring, expectedCities] of checks) {
  for (const c of expectedCities) {
    if (!cities[c]) {
      console.error(`MISSING city coord: ${c}`);
      failed++;
      continue;
    }
    if (!pointInRing(cities[c], ring)) {
      console.error(`FAIL: ${c} ${JSON.stringify(cities[c])} is NOT inside ${label}`);
      failed++;
    }
  }
}

// Negative checks (ensure opposing capitals are strictly OUTSIDE rival territories!)
const negChecks = [
  ['NORTH_YUAN_200', NORTH_YUAN_200, ['xuchang', 'luoyang', 'chenliu']],
  ['CAO_CENTRAL_200', CAO_CENTRAL_200, ['ye', 'julu', 'xiangyang', 'jianye']],
  ['WEI_TRIPARTITE', WEI_TRIPARTITE, ['chengdu', 'hanzhong', 'jianye', 'wuchang', 'jiangling', 'yiling']],
  ['SHU_TRIPARTITE', SHU_TRIPARTITE_CLEAN, ['wuzhang', 'jieting', 'changan', 'yiling', 'xiangyang']],
  ['WU_TRIPARTITE', WU_TRIPARTITE, ['xiangyang', 'hefei', 'chengdu', 'xuchang']],
  ['JIN_280', JIN_280, ['jianye', 'wuchang', 'jiangling', 'yiling']],
];
for (const [label, ring, forbiddenCities] of negChecks) {
  for (const c of forbiddenCities) {
    if (pointInRing(cities[c], ring)) {
      console.error(`FAIL (bleed): ${c} ${JSON.stringify(cities[c])} SHOULD NOT be inside ${label}`);
      failed++;
    }
  }
}

if (failed > 0) {
  console.error(`\n${failed} assertion(s) failed.`);
  process.exit(1);
}

function fmtRing(ring) {
  return ring.map((p) => `[${p[0]},${p[1]}]`).join(',');
}

const out = `/**
 * Historically accurate, river-aligned Three Kingdoms territory polygons.
 * Generated deterministically from Natural Earth 10m rivers (Chang Jiang, Yangtze, Han, Huang, Huai)
 * and the Eastern Han Yellow River northern channel. Coastal edges extend offshore and are clipped
 * razor-sharp by the Natural Earth 50m ocean mask layer.
 */

import type { TerritoryZone } from '../types/atlas';

export const POLY_HAN_EMPIRE_BASE: TerritoryZone = {
  id: 'han-empire-184',
  name: { en: 'Eastern Han Empire', zh: '東漢帝國' },
  factionId: 'han',
  certainty: 'defined',
  note: 'Nominal imperial territories across the thirteen provinces, Hexi Corridor, Liaodong, and Jiao.',
  coordinates: [[${fmtRing(HAN_EMPIRE_184)}]],
};

export const POLY_YELLOW_TURBAN_184: TerritoryZone = {
  id: 'yellow-turban-hotspots',
  name: { en: 'Yellow Turban Uprising Zones', zh: '黃巾軍起義區' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Fluid peasant rebellion centers spanning Julu, Yingchuan, and Qingzhou.',
  coordinates: [[${fmtRing(YELLOW_TURBAN_184)}]],
};

export const POLY_NORTHERN_STEPPES: TerritoryZone = {
  id: 'northern-steppes',
  name: { en: 'Northern Frontier / Steppes (Uncertain)', zh: '塞外游牧部落' },
  factionId: 'contested',
  certainty: 'uncertain',
  note: 'Xianbei, Xiongnu, and Wuhuan tribal territories beyond direct Han/Wei administration.',
  coordinates: [[${fmtRing(NORTHERN_STEPPES)}]],
};

export const POLY_DONG_ZHUO_189: TerritoryZone = {
  id: 'dz-west',
  name: { en: 'Dong Zhuo Regime', zh: '董卓政權' },
  factionId: 'han',
  subFaction: { en: 'Dong Zhuo', zh: '董卓' },
  certainty: 'defined',
  note: 'Control of Guanzhong, Chang’an, Liang Province, and Luoyang west of Hulao Pass.',
  coordinates: [[${fmtRing(DONG_ZHUO_189)}]],
};

export const POLY_COALITION_EAST_189: TerritoryZone = {
  id: 'coalition-east',
  name: { en: 'Anti-Dong Zhuo Coalition', zh: '討董聯軍' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Loosely allied eastern warlords east of Hulao Pass under Yuan Shao, Cao Cao, and Sun Jian.',
  coordinates: [[${fmtRing(COALITION_EAST_189)}]],
};

export const POLY_NORTH_YUAN: TerritoryZone = {
  id: 'north-yuan',
  name: { en: 'Yuan Shao’s Four Provinces', zh: '袁紹四州' },
  factionId: 'han',
  subFaction: { en: 'Yuan Shao', zh: '袁紹' },
  certainty: 'defined',
  note: 'Ji, Qing, You, and Bing provinces north of the Han-era Yellow River channel after absorbing Gongsun Zan (199 CE).',
  coordinates: [[${fmtRing(NORTH_YUAN_200)}]],
};

export const POLY_CAO_CENTRAL_200: TerritoryZone = {
  id: 'cao-central-200',
  name: { en: 'Cao Cao’s Central Plains', zh: '曹魏中原' },
  factionId: 'wei',
  subFaction: { en: 'Cao Cao (Court at Xuchang)', zh: '曹操 (許都)' },
  certainty: 'defined',
  note: 'Yan, Yu, Xu, and eastern Sili provinces defending the Huai-to-Yellow River heartland.',
  coordinates: [[${fmtRing(CAO_CENTRAL_200)}]],
};

export const POLY_CAO_CENTRAL_200_POST: TerritoryZone = {
  ...POLY_CAO_CENTRAL_200,
  coordinates: [[${fmtRing(CAO_CENTRAL_200_POST)}]],
  note: 'Cao Cao advances to control the southern Yellow River bank and Baima crossing after Guandu.',
};

export const POLY_GUANDU_CONTESTED: TerritoryZone = {
  id: 'guandu-contested',
  name: { en: 'Yellow River Front (Contested)', zh: '黃河前線交戰區' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Fluid battle zone along the Han Yellow River & Bian Canal between Baima, Yanjin, Wuchao, and Guandu.',
  coordinates: [[${fmtRing(GUANDU_CONTESTED_200)}]],
};

export const POLY_WU_JIANGDONG_200: TerritoryZone = {
  id: 'wu-jiangdong-200',
  name: { en: 'Sun Ce / Sun Quan (Jiangdong)', zh: '孫氏江東' },
  factionId: 'wu',
  subFaction: { en: 'Eastern Wu', zh: '東吳' },
  certainty: 'defined',
  note: 'Yang Province south of the Yangtze consolidated by Sun Ce (195–200 CE).',
  coordinates: [[${fmtRing(WU_JIANGDONG_200)}]],
};

export const POLY_JING_LIU_BIAO: TerritoryZone = {
  id: 'jing-liu-biao',
  name: { en: 'Jing Province (Liu Biao)', zh: '劉表荊州' },
  factionId: 'han',
  subFaction: { en: 'Liu Biao', zh: '劉表' },
  certainty: 'defined',
  note: 'Neutral Han governor holding the strategic middle Yangtze and Han River basin.',
  coordinates: [[${fmtRing(JING_LIU_BIAO_200)}]],
};

export const POLY_YI_LIU_ZHANG: TerritoryZone = {
  id: 'yi-liu-zhang',
  name: { en: 'Yi Province (Liu Zhang)', zh: '劉璋益州' },
  factionId: 'han',
  subFaction: { en: 'Liu Zhang', zh: '劉璋' },
  certainty: 'defined',
  note: 'Isolated Sichuan Basin shielded by the Qinling, Daba, and Three Gorges barriers.',
  coordinates: [[${fmtRing(YI_LIU_ZHANG_200)}]],
};

export const POLY_WEI_NORTH_208: TerritoryZone = {
  id: 'wei-north-208',
  name: { en: 'Cao Wei Territory (North China)', zh: '曹魏版圖' },
  factionId: 'wei',
  certainty: 'defined',
  note: 'Unified northern China plus northern Jing Province down to the Yangtze shore in autumn 208 CE.',
  coordinates: [[${fmtRing(WEI_NORTH_208)}]],
};

export const POLY_WU_208: TerritoryZone = {
  id: 'wu-208',
  name: { en: 'Eastern Wu (Sun Quan)', zh: '孫權東吳' },
  factionId: 'wu',
  certainty: 'defined',
  note: 'Controls Jiangdong and lower Yangtze naval approaches south of the river.',
  coordinates: [[${fmtRing(WU_208)}]],
};

export const POLY_LIU_BEI_208: TerritoryZone = {
  id: 'liu-bei-208',
  name: { en: 'Liu Bei Allied Camp', zh: '劉備軍' },
  factionId: 'shu',
  certainty: 'uncertain',
  note: 'Allied foothold along the south bank of the Yangtze between Dongting and Xiakou.',
  coordinates: [[${fmtRing(LIU_BEI_208)}]],
};

export const POLY_WEI_TRIPARTITE: TerritoryZone = {
  id: 'wei-tripartite',
  name: { en: 'Cao Wei Empire', zh: '曹魏' },
  factionId: 'wei',
  certainty: 'defined',
  note: 'Hexi Corridor, Central Plains, Liaodong, Xiangyang, and Hefei north of the Qinling–Han–Yangtze frontier.',
  coordinates: [[${fmtRing(WEI_TRIPARTITE)}]],
};

export const POLY_SHU_TRIPARTITE: TerritoryZone = {
  id: 'shu-tripartite',
  name: { en: 'Shu Han Empire', zh: '蜀漢' },
  factionId: 'shu',
  certainty: 'defined',
  note: 'Sichuan Basin and Hanzhong behind the Qinling and Three Gorges natural barriers.',
  coordinates: [[${fmtRing(SHU_TRIPARTITE_CLEAN)}]],
};

export const POLY_NANZHONG_FRONTIER: TerritoryZone = {
  id: 'nanzhong-frontier',
  name: { en: 'Nanzhong (Autonomous / Tributary)', zh: '南中諸部' },
  factionId: 'contested',
  certainty: 'uncertain',
  note: 'Autonomous southwestern tribal highlands; indirect control with periodic rebellions.',
  coordinates: [[${fmtRing(NANZHONG_FRONTIER)}]],
};

export const POLY_WU_TRIPARTITE: TerritoryZone = {
  id: 'wu-tripartite',
  name: { en: 'Eastern Wu Empire', zh: '東吳' },
  factionId: 'wu',
  certainty: 'defined',
  note: 'Southern & central Jing, Yang, and Jiao provinces from the Three Gorges to the Red River Delta.',
  coordinates: [[${fmtRing(WU_TRIPARTITE)}]],
};

export const POLY_JIN_280: TerritoryZone = {
  id: 'jin-280',
  name: { en: 'Western Jin Empire', zh: '西晉' },
  factionId: 'jin',
  certainty: 'defined',
  note: 'Successor to Cao Wei and conqueror of Shu (263 CE), poised across the Yangtze to reunite China.',
  coordinates: [[${fmtRing(JIN_280)}]],
};
`;

fs.writeFileSync(path.resolve('src/data/historicalTerritories.ts'), out, 'utf8');
console.log('Generated src/data/historicalTerritories.ts — all city containment & exclusion assertions PASSED!');
console.log('Sizes (vertices):', {
  HAN_EMPIRE_184: HAN_EMPIRE_184.length,
  NORTH_YUAN_200: NORTH_YUAN_200.length,
  CAO_CENTRAL_200: CAO_CENTRAL_200.length,
  WEI_NORTH_208: WEI_NORTH_208.length,
  WEI_TRIPARTITE: WEI_TRIPARTITE.length,
  SHU_TRIPARTITE: SHU_TRIPARTITE_CLEAN.length,
  WU_TRIPARTITE: WU_TRIPARTITE.length,
  JIN_280: JIN_280.length,
});
