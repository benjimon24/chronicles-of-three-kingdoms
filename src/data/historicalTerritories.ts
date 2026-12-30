/**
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
  coordinates: [[[94.8,40.4],[97.4,40.1],[99.8,39.5],[101.8,38.8],[103.8,38.5],[105.6,39.3],[107.4,40.6],[109.6,40.9],[112.2,41],[114.8,41.1],[117.6,41.1],[120.2,41.1],[122.4,41.6],[124.2,41.1],[124.45,40.1],[123.5,39.3],[121.6,38.6],[119.5,38.6],[120.5,38],[123,37.55],[122.8,36.2],[121.4,34.9],[121,33.4],[122,32.1],[122.2,31.48],[122.6,30.2],[122.1,28.5],[120.6,26.2],[118.4,24.1],[115.8,22.4],[112.5,21.3],[109.9,20.4],[107.6,20.9],[106,19.6],[104.6,22],[102.2,22.8],[99.8,24.4],[99.5,26.8],[101.2,28.6],[101.4,28.4],[101.5,30.2],[102.2,32],[103.1,33.4],[102.8,34.6],[102.8,35.8],[101.6,37],[99.6,37.9],[97.4,38.6],[95.4,39.2],[94.8,40.4]]],
};

// The records name the commanderies that rose. Their outlines here are approximate.
export const POLY_TURBAN_NORTH: TerritoryZone = {
  id: 'turban:north',
  name: { en: 'Rising in Julu, Anping and Ganling', zh: '鉅鹿、安平、甘陵黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Zhang Jue’s home region. The rebels here seized the princes of Anping and Ganling.',
  coordinates: [[[114.5,36.75],[114.45,37.4],[114.6,38],[114.85,38.45],[115.6,38.5],[116.2,38.15],[116.5,37.6],[116.45,36.95],[116.1,36.5],[115.4,36.45],[114.95,36.5],[114.5,36.75]]],
};

export const POLY_TURBAN_YINGCHUAN: TerritoryZone = {
  id: 'turban:yingchuan',
  name: { en: 'Rising in Yingchuan', zh: '潁川黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Bo Cai’s rebels, southeast of Luoyang.',
  coordinates: [[[112.95,34.25],[113.3,34.5],[113.85,34.55],[114.3,34.35],[114.4,33.95],[114.05,33.55],[113.5,33.45],[113.05,33.75],[112.95,34.25]]],
};

export const POLY_TURBAN_RUNAN: TerritoryZone = {
  id: 'turban:runan',
  name: { en: 'Rising in Runan and Chen', zh: '汝南、陳國黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Peng Tuo’s rebels. They beat the grand administrator of Runan at Shaoling.',
  coordinates: [[[114.05,33.55],[114.4,33.95],[114.9,34.2],[115.5,33.95],[115.8,33.3],[115.7,32.7],[115.1,32.35],[114.3,32.35],[113.8,32.85],[114.05,33.55]]],
};

export const POLY_TURBAN_DONG: TerritoryZone = {
  id: 'turban:dong-commandery',
  name: { en: 'Rising in Dong commandery', zh: '東郡黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Bu Ji’s rebels on the Yellow River.',
  coordinates: [[[114.6,35.5],[115.1,36],[115.6,36.4],[116.3,36.4],[116.45,35.95],[115.9,35.45],[115.1,35.2],[114.6,35.5]]],
};

export const POLY_TURBAN_GUANGYANG: TerritoryZone = {
  id: 'turban:guangyang',
  name: { en: 'Rising in Guangyang', zh: '廣陽黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Rebels here killed the inspector of You province and the grand administrator.',
  coordinates: [[[116.05,39.75],[115.95,40.3],[116.6,40.6],[117.3,40.35],[117.25,39.8],[116.6,39.45],[116.05,39.75]]],
};

export const POLY_TURBAN_NANYANG: TerritoryZone = {
  id: 'turban:nanyang',
  name: { en: 'Rising in Nanyang', zh: '南陽黃巾' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Rebels under Zhang Mancheng, then Zhao Hong, based at Wan.',
  coordinates: [[[111.05,33.15],[111.6,33.6],[112.4,33.7],[113,33.5],[113.5,33.1],[113.55,32.5],[113,32.1],[112.2,32.05],[111.4,32.25],[111.05,32.65],[111.05,33.15]]],
};

// The eight provinces where the records say Zhang Jue had followers (後漢書 卷71). Neighbors share their border points.
const following = (id: string, en: string, zh: string, ring: [number, number][]): TerritoryZone => ({
  id: 'turban:' + id,
  name: { en: 'Followers in ' + en + ' province', zh: zh + '信眾' },
  factionId: 'contested',
  certainty: 'uncertain',
  influence: true,
  note: 'Zhang Jue had followers here before the rising. The outline is approximate.',
  coordinates: [[...ring, ring[0]]],
});
export const FOLLOWING_184 = {
  you: following('you', 'You', '幽州', [[113.3,40.6],[115.5,41.3],[118,41.2],[120.5,41],[121.8,40.9],[121.5,40.2],[119.5,39],[117.9,38.7],[117,38.95],[115.9,39],[114.6,39.5]]),
  ji: following('ji', 'Ji', '冀州', [[113.7,38.4],[114.3,39.1],[114.6,39.5],[115.9,39],[117,38.95],[117.9,38.7],[118.6,38.1],[117.6,37.5],[116.7,37.1],[116.3,36.6],[115.5,36.1],[114.9,35.75],[114.1,35.9],[113.6,36.6],[113.5,37.5]]),
  qing: following('qing', 'Qing', '青州', [[118.6,38.1],[119.6,37.6],[121,38.3],[123.2,37.6],[122.8,36.6],[120.9,35.9],[119.6,35.9],[118.3,36.1],[117.2,36.3],[116.3,36.6],[116.7,37.1],[117.6,37.5]]),
  yan: following('yan', 'Yan', '兗州', [[114.9,35.75],[115.5,36.1],[116.3,36.6],[117.2,36.3],[118.3,36.1],[117.7,35.4],[117,34.9],[116.2,34.7],[115.2,34.5],[114.2,34.5],[113.9,35],[114.3,35.5]]),
  xu: following('xu', 'Xu', '徐州', [[118.3,36.1],[119.6,35.9],[120.5,35.2],[121.2,34],[122.2,32.4],[121.2,31.9],[119.5,32.1],[118.6,32.4],[118,33.3],[117.1,33.9],[116.6,34.4],[117,34.9],[117.7,35.4]]),
  yu: following('yu', 'Yu', '豫州', [[113,34.3],[113.6,34.6],[114.2,34.5],[115.2,34.5],[116.2,34.7],[117,34.9],[116.6,34.4],[117.1,33.9],[116.9,33.2],[116.4,32.7],[115.4,32.4],[114.3,32.3],[113.8,32.8],[113.4,33.4],[113,33.8]]),
  jing: following('jing', 'Jing', '荊州', [[113,33.8],[113.4,33.4],[113.8,32.8],[114.3,32.3],[114.8,31.4],[115.4,30.3],[115,29.4],[114.2,28.6],[113.9,27],[113.4,25.3],[112,24.9],[110.6,25.6],[109.6,27.3],[109.3,29.2],[110,30.8],[110.2,32.2],[110.7,33.2],[111.8,33.7]]),
  yang: following('yang', 'Yang', '揚州', [[114.3,32.3],[115.4,32.4],[116.4,32.7],[116.9,33.2],[117.1,33.9],[118,33.3],[118.6,32.4],[119.5,32.1],[121.2,31.9],[122.2,31.2],[122.4,29.5],[121,27.5],[119.8,25.5],[117.5,24.6],[115.8,24.8],[114.3,25.3],[113.4,25.3],[113.9,27],[114.2,28.6],[115,29.4],[115.4,30.3],[114.8,31.4]]),
};

export const POLY_NORTHERN_STEPPES: TerritoryZone = {
  id: 'northern-steppes',
  name: { en: 'Northern Frontier / Steppes (Uncertain)', zh: '塞外游牧部落' },
  factionId: 'contested',
  certainty: 'uncertain',
  note: 'Xianbei, Xiongnu, and Wuhuan tribal territories beyond direct Han/Wei administration.',
  coordinates: [[[96,41.2],[102,43.2],[110,43.8],[118.5,43.8],[124.2,42.9],[124.2,41.1],[117.6,41.1],[114.8,41.1],[112.2,41],[109.6,40.9],[107.4,40.6],[105.6,39.3],[103.8,38.5],[101.8,38.8],[99.8,39.5],[97.4,40.1],[97.5,40.5],[96,41.2]]],
};

// The two sides share the border from the Yellow River to Nanyang, so keep those points the same in both.
export const POLY_DONG_ZHUO_189: TerritoryZone = {
  id: 'dz-west',
  name: { en: 'Dong Zhuo Regime', zh: '董卓政權' },
  factionId: 'han',
  subFaction: { en: 'Dong Zhuo', zh: '董卓' },
  certainty: 'defined',
  note: 'Control of Guanzhong, Chang’an, Liang Province, and Luoyang west of Hulao Pass.',
  coordinates: [[[94.8,40.4],[95.4,39.2],[97.4,38.6],[99.6,37.9],[101.6,37],[102.8,35.8],[102.8,34.6],[103.1,33.4],[106.1,33.48],[108.6,33.35],[110.6,33.35],[111.2,33.383],[112.4,33.45],[113.28,34.45],[113.21,34.905],[113.09,34.842],[112.779,34.798],[111.897,35.096],[111.683,35.008],[111.557,34.863],[111.138,34.819],[110.99,34.722],[110.911,34.732],[110.883,34.666],[110.54,34.584],[110.27,34.637],[110.27,36.2],[108.2,36.8],[105.2,37.2],[102,38.4],[97.5,40.5],[94.8,40.4]]],
};

/** After Sun Jian takes Luoyang in 191. The records put Dong Zhuo’s new front line at Mianchi. */
export const POLY_DONG_ZHUO_191: TerritoryZone = {
  ...POLY_DONG_ZHUO_189,
  note: 'Dong Zhuo has lost Luoyang. His generals hold the road west at Mianchi, Huayin and Anyi.',
  coordinates: [[[94.8,40.4],[95.4,39.2],[97.4,38.6],[99.6,37.9],[101.6,37],[102.8,35.8],[102.8,34.6],[103.1,33.4],[106.1,33.48],[108.6,33.35],[110.6,33.35],[111.2,33.383],[111.6,33.6],[111.95,34.3],[111.95,34.75],[111.897,35.096],[111.683,35.008],[111.557,34.863],[111.138,34.819],[110.99,34.722],[110.911,34.732],[110.883,34.666],[110.54,34.584],[110.27,34.637],[110.27,36.2],[108.2,36.8],[105.2,37.2],[102,38.4],[97.5,40.5],[94.8,40.4]]],
};

export const POLY_COALITION_EAST_189: TerritoryZone = {
  id: 'coalition-east',
  name: { en: 'Anti-Dong Zhuo Coalition', zh: '討董聯軍' },
  factionId: 'han',
  subFaction: { en: 'The lords, led by Yuan Shao', zh: '袁紹與諸侯' },
  certainty: 'defined',
  note: 'The eastern lords who rose against Dong Zhuo and chose Yuan Shao as leader. Each still ruled his own lands. The outer border is approximate.',
  coordinates: [[[113.21,34.905],[113.28,34.45],[112.4,33.45],[111.2,33.383],[111.2,32.9],[111.6,32.35],[112.3,32.3],[113,32.2],[113.72,32.416],[113.851,32.41],[113.899,32.277],[114.004,32.242],[114.13,32.45],[114.31,32.361],[114.365,32.286],[114.717,32.32],[114.931,32.271],[115.077,32.307],[115.109,32.369],[115.225,32.334],[115.426,32.434],[115.646,32.402],[115.694,32.492],[115.79,32.471],[115.989,32.611],[116.174,32.43],[116.289,32.519],[116.441,32.436],[116.521,32.501],[118.4,32.8],[121,33.4],[121.4,34.9],[122.8,36.2],[123,37.55],[120.5,38],[119.5,38.6],[117.4,38.8],[114.6,38.4],[113.4,36.6],[112.6,35.7],[112.1,35.5],[111.897,35.096],[112.779,34.798],[113.09,34.842],[113.21,34.905]]],
};

// The war for Yan and Xu, 192–195. Yan and Xu share their border points, and so do the two halves of Yan when it splits.
type Border = [number, number][];
const closed = (...parts: Border[]): Border[] => { const ring = parts.flat(); return [[...ring, ring[0]]]; };
const yanWestBank: Border = [[114.02,35.32],[114.2,35.41],[114.34,35.46],[114.48,35.53],[114.62,35.645]];
const yanRiver: Border = [[114.88,35.75],[115.22,35.94]];
const yanXuBorder: Border = [[118,35.85],[117.75,35.5],[117.2,35.25],[116.85,35.05]];
const yanSouth: Border = [[116.55,34.95],[116.1,34.85],[115.55,34.75],[115.2,34.45],[114.8,34.25],[114.3,34.3],[114,34.6],[114,35]];
const yanEast: Border = [[117.1,36.45],[117.9,36.25]];
// Juancheng, Fan and Dong’e: all that stays loyal in 194.
const threeTowns: Border = [[115.22,35.94],[115.3,35.75],[115.35,35.55],[115.6,35.5],[115.9,35.6],[116.25,35.7],[116.35,36],[116.5,36.45]];
const caoYan = { factionId: 'wei', subFaction: { en: 'Cao Cao', zh: '曹操' }, certainty: 'defined' } as const;

export const POLY_CAO_DONG_192: TerritoryZone = {
  ...caoYan, id: 'cao-dong-192', name: { en: 'Dong Commandery', zh: '東郡' },
  note: 'Cao Cao governs this one commandery from Dongwuyang. The outline is approximate.',
  coordinates: closed([[114.55,35.5],[114.5,35.75],[114.9,36],[115.3,36.25],[115.8,36.45],[116.12,36.58],[116.3,36.3],[116.2,35.75],[115.8,35.78],[115.4,35.78],[115.3,35.5],[114.9,35.4]]),
};
export const POLY_CAO_YAN_192: TerritoryZone = {
  ...caoYan, id: 'cao-yan', name: { en: 'Yan Province', zh: '兗州' },
  note: 'Cao Cao governs Yan and keeps his old base north of the Yellow River. The outline is approximate.',
  coordinates: closed(yanWestBank, [[114.75,35.85],[114.95,36.05],[115.3,36.25],[115.8,36.45],[116.12,36.58],[116.55,36.7]], yanEast, yanXuBorder, yanSouth),
};
export const POLY_CAO_THREE_TOWNS: TerritoryZone = {
  ...caoYan, id: 'cao-yan', name: { en: 'Cao Cao’s Last Three Towns', zh: '曹操三城' },
  note: 'Juancheng, Fan and Dong’e, the only towns that stay loyal to Cao Cao in 194.',
  coordinates: closed(threeTowns, [[116.12,36.58],[115.65,36.22]]),
};
export const POLY_LU_YAN_194: TerritoryZone = {
  id: 'lu:yan', name: { en: 'Yan Province under Lu Bu', zh: '呂布據兗州' }, factionId: 'han', subFaction: { en: 'Lu Bu', zh: '呂布' }, certainty: 'defined',
  note: 'Lu Bu, Chen Gong and Zhang Miao hold almost all of Yan. The outline is approximate.',
  coordinates: closed(yanWestBank, yanRiver, threeTowns.slice(1), yanEast, yanXuBorder, yanSouth),
};
export const POLY_CAO_YAN_195: TerritoryZone = {
  ...POLY_CAO_YAN_192,
  note: 'Cao Cao has taken Yan back, south of the Yellow River.',
  coordinates: closed(yanWestBank, yanRiver, [[115.65,36.22],[116.12,36.58],[116.55,36.7]], yanEast, yanXuBorder, yanSouth),
};
export const POLY_XU_TAO_QIAN: TerritoryZone = {
  id: 'tao:xu', name: { en: 'Xu Province', zh: '徐州' }, factionId: 'han', subFaction: { en: 'Tao Qian', zh: '陶謙' }, certainty: 'defined',
  note: 'Tao Qian governs Xu from Tan. Cao Cao’s invasions did not hold any of it. The outline is approximate and includes Xiaopei, where Tao Qian posted Liu Bei.',
  coordinates: closed(yanXuBorder, [[116.6,34.85],[116.65,34.5],[116.85,34.1],[117.2,33.6],[117.6,33.2],[118.3,33.05],[118.7,32.7],[118.9,32.3],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[121.8,32.5],[121,34],[120,35],[119.9,35.6],[119.6,36],[118.9,36.15],[118.3,36.1]]),
};
export const POLY_XU_LIU_BEI: TerritoryZone = {
  ...POLY_XU_TAO_QIAN, id: 'liu-bei-xu', factionId: 'shu', subFaction: { en: 'Liu Bei', zh: '劉備' },
  note: 'Liu Bei governs Xu after Tao Qian’s death. The outline is approximate.',
};

// 195–197. Neighbors share their border points: Cao Cao with Xu, Xu with Yuan Shu along the Huai, and Yuan Shu with Jiangdong along the Yangtze.
const huaiBorder: Border = [[118.3,33.05],[118.7,32.7],[118.9,32.3],[119.505,32.24]];
const lowerYangtze: Border = [[117.6,30.8],[118,31.15],[118.33,31.35],[118.426,31.724],[118.774,32.187],[119.505,32.24]];
export const POLY_CAO_YAN_XU_196: TerritoryZone = {
  ...caoYan, id: 'cao-yan', name: { en: 'Yan Province and Xu', zh: '兗州與許' },
  note: 'Cao Cao holds Yan and has moved southwest to Xu, where he brings the emperor. The outline is approximate.',
  coordinates: closed(yanWestBank, yanRiver, [[115.65,36.22],[116.12,36.58],[116.55,36.7]], yanEast, yanXuBorder, [[116.55,34.95],[116.1,34.85],[115.55,34.75],[115.3,34.35],[115.15,33.9],[114.75,33.55],[114.2,33.4],[113.7,33.5],[113.2,33.8],[112.98,34.15],[113.05,34.5],[113.4,34.85],[113.75,35.08]]),
};
export const POLY_XU_LU_BU: TerritoryZone = {
  ...POLY_XU_TAO_QIAN, id: 'lu:xu', name: { en: 'Xu Province under Lu Bu', zh: '呂布據徐州' }, subFaction: { en: 'Lu Bu', zh: '呂布' },
  note: 'Lu Bu takes Xu from Liu Bei in 196. The outline is approximate.',
};
export const POLY_YUAN_SHU_HUAINAN: TerritoryZone = {
  id: 'huai:huainan', name: { en: 'Yuan Shu’s Lands', zh: '袁術淮南' }, factionId: 'han', subFaction: { en: 'Yuan Shu', zh: '袁術' }, certainty: 'defined',
  note: 'Yuan Shu rules the land between the Huai and the Yangtze from Shouchun. The outline is approximate.',
  coordinates: closed([[115.4,32.4],[116,32.55],[116.5,32.65],[116.8,32.72],[117.3,32.95],[117.64,32.98]], huaiBorder, [...lowerYangtze].reverse().slice(1), [[116.9,30.35],[116.1,29.8],[115.6,30.4],[115.4,31.2],[115.3,31.9]]),
};
export const POLY_GENERALS_GUANZHONG: TerritoryZone = {
  id: 'dong:guanzhong', name: { en: 'Li Jue and Guo Si', zh: '李傕、郭汜' }, factionId: 'han', subFaction: { en: 'Li Jue & Guo Si', zh: '李傕、郭汜' }, certainty: 'defined',
  note: 'Dong Zhuo’s old generals hold the Wei River plain around Chang’an. The outline is approximate.',
  coordinates: closed([[107.1,34.35],[107.7,34.05],[108.6,33.98],[109.4,34.15],[110.05,34.42],[110.27,34.62],[110.35,35.1],[109.8,35.35],[108.8,35.15],[107.7,34.8]]),
};
const danyangEast: Border = [[119.606,32.197],[119.75,31.85],[119.65,31.3],[119.45,30.8],[119,30.4]];
const danyangSouth: Border = [[118.3,30.1],[117.6,30.2]];
export const POLY_LIU_YAO_DANYANG: TerritoryZone = {
  id: 'liu-yao-danyang', name: { en: 'Liu Yao’s Lands', zh: '劉繇丹楊' }, factionId: 'han', subFaction: { en: 'Liu Yao', zh: '劉繇' }, certainty: 'defined',
  note: 'Liu Yao, the governor the court sent to Yang Province, holds the south bank from Qu’a. The outline is approximate.',
  coordinates: closed(lowerYangtze, danyangEast, danyangSouth),
};
const sunEast = { factionId: 'wu', id: 'sun-east', name: { en: 'Sun Ce’s Lands', zh: '孫策江東' }, subFaction: { en: 'Sun Ce', zh: '孫策' }, certainty: 'defined' } as const;
export const POLY_SUN_DANYANG: TerritoryZone = { ...sunEast, note: 'Sun Ce takes the south bank from Liu Yao in 195. The outline is approximate.', coordinates: POLY_LIU_YAO_DANYANG.coordinates };
const wuCoast: Border = [[119.606,32.197],[120.2,32.06],[121,31.82],[121.9,31.45],[121.9,30.85],[120.95,30.35]];
export const POLY_SUN_WU: TerritoryZone = {
  ...sunEast, note: 'Sun Ce adds Wu commandery. The outline is approximate.',
  coordinates: closed(lowerYangtze, wuCoast, [[120.2,30.2],[119.6,30.1],[119,30.05]], danyangSouth),
};
export const POLY_SUN_KUAIJI: TerritoryZone = {
  ...sunEast, note: 'Sun Ce adds Kuaiji, south of the Qiantang River. The outline is approximate.',
  coordinates: closed(lowerYangtze, wuCoast, [[121.2,30.25],[121.9,29.95],[121.8,29.2],[121.4,28.5],[120.6,28],[119.6,28.3],[119,28.9],[118.6,29.5]], danyangSouth),
};

// 198–200. Zhang Xiu's Nanyang sits between Cao Cao and Liu Biao, and Gongsun Zan holds only the ground around Yijing.
const nanyangSouth: Border = [[111.3,32.6],[111.7,32.42],[112.3,32.36],[112.9,32.35],[113.72,32.42]];
export const POLY_NANYANG_ZHANG_XIU: TerritoryZone = {
  id: 'zhang-xiu-nanyang', name: { en: 'Zhang Xiu’s Lands', zh: '張繡南陽' }, factionId: 'han', subFaction: { en: 'Zhang Xiu', zh: '張繡' }, certainty: 'defined',
  note: 'Zhang Xiu holds Rang and the country around it, as Liu Biao’s ally. The outline is approximate.',
  coordinates: closed(nanyangSouth, [[113.45,32.85],[113.1,33.2],[112.6,33.45],[111.7,33.4],[111.3,33.05]]),
};
export const POLY_NANYANG_CAO: TerritoryZone = {
  ...POLY_NANYANG_ZHANG_XIU, id: 'cao-nanyang', name: { en: 'Nanyang under Cao Cao', zh: '曹操南陽' }, factionId: 'wei', subFaction: { en: 'Cao Cao', zh: '曹操' },
  note: 'Zhang Xiu surrenders to Cao Cao in the eleventh month of 199. The outline is approximate.',
};
export const POLY_JING_198: TerritoryZone = {
  id: 'jing-liu-biao', name: { en: 'Jing Province (Liu Biao)', zh: '劉表荊州' }, factionId: 'han', subFaction: { en: 'Liu Biao', zh: '劉表' }, certainty: 'defined',
  note: 'Liu Biao governs Jing Province from Xiangyang. Zhang Xiu guards its northern edge. The outline is approximate.',
  coordinates: closed([[110.05,32.75],[110.7,32.7]], nanyangSouth, [[115.2,31.8],[115.65,29.85],[115.1,28.1],[115.25,26.2],[114.4,24.9],[111.4,24.9],[109.1,25.4],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8]]),
};
export const POLY_XU_CAO: TerritoryZone = {
  ...POLY_XU_TAO_QIAN, id: 'cao-xu', name: { en: 'Xu Province under Cao Cao', zh: '曹操據徐州' }, factionId: 'wei', subFaction: { en: 'Cao Cao', zh: '曹操' },
  note: 'Cao Cao takes Xu from Lu Bu when Xiapi falls. The outline is approximate.',
};
// The west of Xu, with Pengcheng and Xiaopei, changes hands before Xiapi does. Both parts meet on one line between the two cities.
const MID_XU=117.42;
const midXu: Border = [[117.48,35.12],[117.4,34.9],[117.52,34.6],[117.4,34.3],[117.46,34],[117.36,33.7]];
function partOfXu(west:boolean):[number,number][][] {
  const ring=POLY_XU_TAO_QIAN.coordinates[0] as Border;
  const inside=(p:[number,number])=>west?p[0]<=MID_XU:p[0]>=MID_XU;
  return closed(ring.slice(0,-1).flatMap((a,i):Border=>{
    const b=ring[i+1], leaving=inside(a)&&!inside(b);
    if(inside(a)===inside(b))return inside(a)?[a]:[];
    const at:[number,number]=[MID_XU,a[1]+(b[1]-a[1])*(MID_XU-a[0])/(b[0]-a[0])];
    // Where the outline leaves this part, follow the inner line to where it comes back.
    const inner=at[1]>34.5?midXu:[...midXu].reverse();
    return leaving?[a,at,...inner]:[at];
  }));
}
export const POLY_XU_WEST_CAO: TerritoryZone = {
  ...POLY_XU_CAO, id: 'cao-xu-west', name: { en: 'Western Xu under Cao Cao', zh: '曹操據徐州西部' }, coordinates: partOfXu(true),
  note: 'Cao Cao holds Xiaopei and Pengcheng, and Xiapi still stands against him. The dividing line is approximate.',
};
export const POLY_XU_EAST_LU_BU: TerritoryZone = { ...POLY_XU_LU_BU, coordinates: partOfXu(false) };
export const POLY_XU_EAST_LIU_BEI: TerritoryZone = { ...POLY_XU_LIU_BEI, coordinates: partOfXu(false) };
// The Yuans meet Cao Cao along the Yellow River, so the two outlines share its bank.
const yijingSouth: Border = [[115.55,38.93],[115.95,38.8],[116.5,38.85]];
const northYuanCoast: Border = [[117.9,38.6],[118.9,38.1],[119.1,37.4],[120.2,37.75],[120.9,37.75],[122.5,37.3],[122.4,36.85],[120.8,36.4],[119.6,36]];
const northYuanSouth: Border = [[118.9,36.15],[118.3,36.1],...[...yanEast].reverse(),[116.55,36.7],[116.12,36.58],[115.65,36.22],...[...yanRiver].reverse(),...[...yanWestBank].reverse(),[113.75,35.08],[113.1,35],[112.3,35.2],[111.6,35.4],[111.3,36.3]];
const northYuan = { factionId: 'han', id: 'north-yuan', subFaction: { en: 'Yuan Shao', zh: '袁紹' }, certainty: 'defined' } as const;
export const POLY_YUAN_198: TerritoryZone = {
  ...northYuan, name: { en: 'Yuan Shao’s Lands', zh: '袁紹河北' }, note: 'Yuan Shao holds the country north of the Yellow River, except Yijing and the far north. The outline is approximate.',
  coordinates: closed([[111.6,38],[113.2,38.4],[114.8,38.7]], yijingSouth, northYuanCoast, northYuanSouth),
};
export const POLY_GONGSUN_YIJING: TerritoryZone = {
  id: 'gongsun-yijing', name: { en: 'Gongsun Zan’s Lands', zh: '公孫瓚易京' }, factionId: 'han', subFaction: { en: 'Gongsun Zan', zh: '公孫瓚' }, certainty: 'defined',
  note: 'Gongsun Zan’s last ground, around his fortress at Yijing. The outline is approximate.',
  coordinates: closed(yijingSouth, [[116.6,39.15],[116.3,39.4],[115.8,39.35],[115.5,39.15]]),
};
export const POLY_YUAN_199: TerritoryZone = {
  ...northYuan, name: { en: 'Yuan Shao’s Four Provinces', zh: '袁紹四州' }, note: 'With Gongsun Zan dead in 199, Yuan Shao rules four provinces north of the Yellow River. The outline is approximate.',
  coordinates: closed([[111.6,38],[112.6,39.6],[114.6,40.4],[117,40.7],[119.6,40.2],[118.6,39.2],[117.7,39]], northYuanCoast, northYuanSouth),
};

export const POLY_NORTH_YUAN: TerritoryZone = {
  id: 'north-yuan',
  name: { en: 'Yuan Shao’s Four Provinces', zh: '袁紹四州' },
  factionId: 'han',
  subFaction: { en: 'Yuan Shao', zh: '袁紹' },
  certainty: 'defined',
  note: 'Ji, Qing, You, and Bing provinces north of the Han-era Yellow River channel after absorbing Gongsun Zan (199 CE).',
  coordinates: [[[110.27,34.64],[110.35,36.8],[110.8,38.8],[111.8,40.4],[114.6,40.8],[117.6,41],[120.2,40.8],[121,39.2],[119.5,38.6],[120.5,38],[123,37.55],[122.8,36.2],[119.4,35.4],[117.6,35.35],[116.2,35.5],[115.65,36.22],[115.22,35.94],[114.88,35.75],[114.62,35.645],[114.48,35.53],[114.34,35.46],[114.2,35.41],[114.02,35.32],[113.88,35.185],[113.72,35.1],[113.546,34.976],[113.329,34.969],[113.09,34.842],[112.779,34.798],[111.897,35.096],[111.683,35.008],[111.557,34.863],[111.138,34.819],[110.99,34.722],[110.911,34.732],[110.883,34.666],[110.54,34.584],[110.27,34.637],[110.27,34.64]]],
};

export const POLY_CAO_CENTRAL_200: TerritoryZone = {
  id: 'cao-central-200',
  name: { en: 'Cao Cao’s Central Plains', zh: '曹魏中原' },
  factionId: 'wei',
  subFaction: { en: 'Cao Cao (Court at Xuchang)', zh: '曹操 (許都)' },
  certainty: 'defined',
  note: 'Yan, Yu, Xu, and eastern Sili provinces defending the Huai-to-Yellow River heartland.',
  coordinates: [[[110.27,34.637],[110.54,34.584],[110.883,34.666],[110.911,34.732],[110.99,34.722],[111.138,34.819],[111.557,34.863],[111.683,35.008],[111.897,35.096],[112.779,34.798],[113.09,34.842],[113.329,34.969],[113.546,34.976],[113.72,35.1],[113.88,35.185],[114.02,35.32],[114.2,35.41],[114.34,35.46],[114.48,35.53],[114.62,35.645],[114.88,35.75],[115.22,35.94],[115.65,36.22],[116.2,35.5],[117.6,35.35],[119.4,35.4],[121.4,34.9],[121,33.4],[122,32.1],[122.2,31.48],[121,31.82],[120.2,32.06],[119.606,32.197],[119.505,32.24],[118.774,32.187],[118.426,31.724],[118.36,31.52],[117.45,31.55],[116.5,31.3],[115.6,31.38],[115.2,31.8],[113.72,32.42],[112.9,32.65],[111.55,33.35],[110.27,34.64],[110.27,34.637]]],
};

export const POLY_CAO_CENTRAL_200_POST: TerritoryZone = {
  ...POLY_CAO_CENTRAL_200,
  coordinates: [[[110.27,34.637],[110.54,34.584],[110.883,34.666],[110.911,34.732],[110.99,34.722],[111.138,34.819],[111.557,34.863],[111.683,35.008],[111.897,35.096],[112.779,34.798],[113.09,34.842],[113.329,34.969],[113.546,34.976],[113.72,35.1],[113.88,35.185],[114.02,35.32],[114.2,35.41],[114.34,35.46],[114.48,35.53],[114.62,35.645],[114.88,35.75],[115.22,35.94],[115.65,36.22],[116.2,35.5],[117.6,35.35],[119.4,35.4],[121.4,34.9],[121,33.4],[122,32.1],[122.2,31.48],[121,31.82],[120.2,32.06],[119.606,32.197],[119.505,32.24],[118.774,32.187],[118.426,31.724],[118.36,31.52],[117.45,31.55],[116.5,31.3],[115.6,31.38],[115.2,31.8],[113.72,32.42],[112.9,32.65],[111.55,33.35],[110.27,34.64],[110.27,34.637]]],
  note: 'Cao Cao advances to control the southern Yellow River bank and Baima crossing after Guandu.',
};

export const POLY_GUANDU_CONTESTED: TerritoryZone = {
  id: 'guandu-contested',
  name: { en: 'Yellow River Front (Contested)', zh: '黃河前線交戰區' },
  factionId: 'contested',
  certainty: 'disputed',
  note: 'Fluid battle zone between Baima, Yanjin, Wuchao, and Guandu along the Han Yellow River & Bian Canal.',
  coordinates: [[[113.86,35.1],[114.12,35.33],[114.48,35.56],[114.66,35.52],[114.44,35.12],[114.22,34.72],[113.94,34.7],[113.86,35.02]]],
};

export const POLY_WU_JIANGDONG_200: TerritoryZone = {
  id: 'wu-jiangdong-200',
  name: { en: 'Sun Ce / Sun Quan (Jiangdong)', zh: '孫氏江東' },
  factionId: 'wu',
  subFaction: { en: 'Eastern Wu', zh: '東吳' },
  certainty: 'defined',
  note: 'Yang Province south of the Yangtze consolidated by Sun Ce (195–200 CE).',
  coordinates: [[[115.65,29.85],[115.2,31.8],[115.6,31.38],[116.5,31.3],[117.45,31.55],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122.6,30.2],[122.1,28.5],[120.6,26.2],[118.4,24.1],[116.2,24.8],[115.25,26.2],[115.1,28.1],[115.65,29.85]]],
};

export const POLY_JING_LIU_BIAO: TerritoryZone = {
  id: 'jing-liu-biao',
  name: { en: 'Jing Province (Liu Biao)', zh: '劉表荊州' },
  factionId: 'han',
  subFaction: { en: 'Liu Biao', zh: '劉表' },
  certainty: 'defined',
  note: 'Neutral Han governor holding the strategic middle Yangtze and Han River basin.',
  coordinates: [[[110.05,32.75],[111.55,33.35],[112.9,32.65],[113.72,32.42],[115.2,31.8],[115.65,29.85],[115.1,28.1],[115.25,26.2],[114.4,24.9],[111.4,24.9],[109.1,25.4],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8],[110.05,32.75]]],
};

export const POLY_YI_LIU_ZHANG: TerritoryZone = {
  id: 'yi-liu-zhang',
  name: { en: 'Yi Province (Liu Zhang)', zh: '劉璋益州' },
  factionId: 'han',
  subFaction: { en: 'Liu Zhang', zh: '劉璋' },
  certainty: 'defined',
  note: 'Isolated Sichuan Basin shielded by the Qinling, Daba, and Three Gorges barriers.',
  coordinates: [[[103.1,33.4],[102.2,32],[101.5,30.2],[101.4,28.4],[102.4,27.2],[104.2,26.8],[105.6,25.8],[107.25,25.45],[108.25,26.5],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8],[110.05,32.75],[107.6,33.2],[105.05,33.55],[104.2,33.65],[103.1,33.4]]],
};

export const POLY_WEI_NORTH_208: TerritoryZone = {
  id: 'wei-north-208',
  name: { en: 'Cao Wei Territory (North China)', zh: '曹魏版圖' },
  factionId: 'wei',
  certainty: 'defined',
  note: 'Unified northern China plus northern Jing Province down to the Yangtze shore in autumn 208 CE.',
  coordinates: [[[94.8,40.4],[95.4,39.2],[97.4,38.6],[99.6,37.9],[101.6,37],[102.8,35.8],[102.8,34.6],[103.1,33.4],[104.2,33.65],[105.05,33.55],[106.1,33.48],[106.85,33.65],[107.65,33.6],[108.6,33.35],[109.45,33.15],[110.05,32.75],[110.15,31.8],[110.35,31.02],[110.282,31.021],[110.533,31.032],[111.019,30.829],[111.151,30.84],[111.158,30.789],[111.263,30.757],[111.387,30.593],[111.444,30.423],[111.527,30.401],[111.5,30.334],[111.551,30.272],[111.678,30.395],[111.797,30.429],[111.881,30.418],[112.021,30.285],[112.239,30.295],[112.271,30.224],[112.197,30.092],[112.352,30.059],[112.418,29.994],[112.369,29.727],[112.533,29.774],[112.576,29.846],[112.611,29.71],[112.654,29.822],[112.764,29.79],[112.693,29.747],[112.789,29.744],[112.782,29.744],[112.886,29.792],[112.936,29.693],[113.019,29.771],[113.006,29.706],[112.914,29.634],[112.928,29.495],[113.033,29.519],[113.055,29.443],[113.085,29.495],[113.128,29.463],[113.416,29.764],[113.664,29.955],[113.792,29.933],[114.062,30.089],[113.983,30.185],[113.874,30.185],[113.858,30.231],[113.968,30.291],[114.054,30.24],[114.303,30.593],[114.7,31.15],[115.6,31.38],[116.5,31.3],[117.45,31.55],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122,32.1],[121,33.4],[121.4,34.9],[122.8,36.2],[123,37.55],[120.5,38],[119.5,38.6],[121.6,38.6],[123.5,39.3],[124.45,40.1],[124.2,41.1],[122.4,41.6],[120.2,41.1],[117.6,41.1],[114.8,41.1],[112.2,41],[109.6,40.9],[107.4,40.6],[105.6,39.3],[103.8,38.5],[101.8,38.8],[99.8,39.5],[97.4,40.1],[94.8,40.4]]],
};

export const POLY_WU_208: TerritoryZone = {
  id: 'wu-208',
  name: { en: 'Eastern Wu (Sun Quan)', zh: '孫權東吳' },
  factionId: 'wu',
  certainty: 'defined',
  note: 'Controls Jiangdong and lower Yangtze naval approaches south of the river.',
  coordinates: [[[114.3,30.59],[114.7,31.15],[115.6,31.38],[116.5,31.3],[117.45,31.55],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122.6,30.2],[122.1,28.5],[120.6,26.2],[118.4,24.1],[115.8,22.4],[112.5,21.3],[109.9,20.4],[107.6,20.9],[106,19.6],[109.2,23.8],[111,25],[114.1,25.4],[114.35,27.6],[114.42,29.2],[114.15,29.95],[114.3,30.59]]],
};

export const POLY_LIU_BEI_208: TerritoryZone = {
  id: 'liu-bei-208',
  name: { en: 'Liu Bei Allied Camp', zh: '劉備軍' },
  factionId: 'shu',
  certainty: 'uncertain',
  note: 'Allied foothold along the south bank of the Yangtze between Dongting and Xiakou.',
  coordinates: [[[113.13,29.46],[113.128,29.463],[113.416,29.764],[113.664,29.955],[113.792,29.933],[114.062,30.089],[113.983,30.185],[113.874,30.185],[113.858,30.231],[113.968,30.291],[114.054,30.24],[114.303,30.593],[114.15,29.95],[114.42,29.2],[113.85,28.45],[112.9,28.65],[113.13,29.46]]],
};

export const POLY_WEI_TRIPARTITE: TerritoryZone = {
  id: 'wei-tripartite',
  name: { en: 'Cao Wei Empire', zh: '曹魏' },
  factionId: 'wei',
  certainty: 'defined',
  note: 'Hexi Corridor, Central Plains, Liaodong, Xiangyang, and Hefei north of the Qinling–Han–Yangtze frontier.',
  coordinates: [[[94.8,40.4],[95.4,39.2],[97.4,38.6],[99.6,37.9],[101.6,37],[102.8,35.8],[102.8,34.6],[103.1,33.4],[104.2,33.65],[105.05,33.55],[106.1,33.48],[106.85,33.65],[107.65,33.6],[108.6,33.35],[109.45,33.15],[110.05,32.75],[110.45,32.05],[111.15,31.6],[111.95,31.42],[112.55,31.18],[113.3,31.28],[114.25,31.32],[115.35,31.35],[116.4,31.28],[117,31.45],[117.7,31.58],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122,32.1],[121,33.4],[121.4,34.9],[122.8,36.2],[123,37.55],[120.5,38],[119.5,38.6],[121.6,38.6],[123.5,39.3],[124.45,40.1],[124.2,41.1],[122.4,41.6],[120.2,41.1],[117.6,41.1],[114.8,41.1],[112.2,41],[109.6,40.9],[107.4,40.6],[105.6,39.3],[103.8,38.5],[101.8,38.8],[99.8,39.5],[97.4,40.1],[94.8,40.4]]],
};

export const POLY_SHU_TRIPARTITE: TerritoryZone = {
  id: 'shu-tripartite',
  name: { en: 'Shu Han Empire', zh: '蜀漢' },
  factionId: 'shu',
  certainty: 'defined',
  note: 'Sichuan Basin and Hanzhong behind the Qinling and Three Gorges natural barriers.',
  coordinates: [[[103.1,33.4],[102.2,32],[101.5,30.2],[101.4,28.4],[102.4,27.2],[104.2,26.8],[105.6,25.8],[107.25,25.45],[108.25,26.5],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8],[110.05,32.75],[109.45,33.15],[108.6,33.35],[107.65,33.6],[106.85,33.65],[106.1,33.48],[105.05,33.55],[104.2,33.65],[103.1,33.4]]],
};

export const POLY_NANZHONG_FRONTIER: TerritoryZone = {
  id: 'nanzhong-frontier',
  name: { en: 'Nanzhong (Autonomous / Tributary)', zh: '南中諸部' },
  factionId: 'contested',
  certainty: 'uncertain',
  note: 'Autonomous southwestern tribal highlands; indirect control with periodic rebellions.',
  coordinates: [[[100,27.6],[102.4,27.2],[104.2,26.8],[105.6,25.8],[107.25,25.45],[106.05,24.45],[105.2,23.2],[104.6,22],[101.8,21.8],[99.6,23.8],[99.3,26],[100,27.6]]],
};

export const POLY_WU_TRIPARTITE: TerritoryZone = {
  id: 'wu-tripartite',
  name: { en: 'Eastern Wu Empire', zh: '東吳' },
  factionId: 'wu',
  certainty: 'defined',
  note: 'Southern & central Jing, Yang, and Jiao provinces from the Three Gorges to the Red River Delta.',
  coordinates: [[[110.05,32.75],[110.45,32.05],[111.15,31.6],[111.95,31.42],[112.55,31.18],[113.3,31.28],[114.25,31.32],[115.35,31.35],[116.4,31.28],[117,31.45],[117.7,31.58],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122.6,30.2],[122.1,28.5],[120.6,26.2],[118.4,24.1],[115.8,22.4],[112.5,21.3],[109.9,20.4],[107.6,20.9],[106,19.6],[104.6,22],[105.2,23.2],[106.05,24.45],[107.25,25.45],[108.25,26.5],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8],[110.05,32.75]]],
};

export const POLY_JIN_280: TerritoryZone = {
  id: 'jin-280',
  name: { en: 'Western Jin Empire', zh: '西晉' },
  factionId: 'jin',
  certainty: 'defined',
  note: 'Successor to Cao Wei and conqueror of Shu (263 CE), poised across the Yangtze to reunite China.',
  coordinates: [[[94.8,40.4],[95.4,39.2],[97.4,38.6],[99.6,37.9],[101.6,37],[102.8,35.8],[102.8,34.6],[103.1,33.4],[102.2,32],[101.5,30.2],[101.4,28.4],[102.4,27.2],[100,27.6],[99.3,26],[99.6,23.8],[101.8,21.8],[104.6,22],[105.2,23.2],[106.05,24.45],[107.25,25.45],[108.25,26.5],[108.95,27.6],[109.45,29.05],[110.1,30.15],[110.35,31.02],[110.15,31.8],[110.05,32.75],[110.45,32.05],[111.15,31.6],[111.95,31.42],[112.55,31.18],[113.3,31.28],[114.25,31.32],[115.35,31.35],[116.4,31.28],[117,31.45],[117.7,31.58],[118.36,31.52],[118.426,31.724],[118.774,32.187],[119.505,32.24],[119.606,32.197],[120.2,32.06],[121,31.82],[122.2,31.48],[122,32.1],[121,33.4],[121.4,34.9],[122.8,36.2],[123,37.55],[120.5,38],[119.5,38.6],[121.6,38.6],[123.5,39.3],[124.45,40.1],[124.2,41.1],[122.4,41.6],[120.2,41.1],[117.6,41.1],[114.8,41.1],[112.2,41],[109.6,40.9],[107.4,40.6],[105.6,39.3],[103.8,38.5],[101.8,38.8],[99.8,39.5],[97.4,40.1],[94.8,40.4]]],
};

// How Yuan Shao's lands pass to Cao Cao after Guandu. The outlines are approximate.
export const POLY_YUAN_SONS_202: TerritoryZone = {
  ...POLY_NORTH_YUAN, name: { en: 'The Yuan Brothers’ Lands', zh: '袁氏兄弟' }, subFaction: { en: 'The Yuan brothers', zh: '袁氏兄弟' },
  note: 'Yuan Shao dies in 202. Yuan Shang rules at Ye, and Yuan Tan holds Qing Province in the east. The outline is approximate.',
};
export const POLY_YUAN_SONS_204: TerritoryZone = {
  ...POLY_YUAN_SONS_202, note: 'After Ye falls in 204, the Yuan brothers keep You Province, Zhongshan and the east until early 205. The outline is approximate.',
  coordinates: [[[114,40.7],[114.2,39.4],[114.3,38.6],[114.5,37.9],[115.3,37.7],[116,37.2],[115.9,36.6],[115.65,36.22],[116.2,35.5],[117.6,35.35],[119.4,35.4],[122.8,36.2],[123,37.55],[120.5,38],[119.5,38.6],[121,39.2],[120.2,40.8],[117.6,41],[114.6,40.8],[114,40.7]]],
};
export const POLY_CAO_204: TerritoryZone = {
  ...POLY_CAO_CENTRAL_200_POST, note: 'Cao Cao takes Ye in the eighth month of 204, and Gao Gan surrenders Bing Province. The outline is approximate.',
  coordinates: [[[110.27,34.64],[110.35,36.8],[110.8,38.8],[111.8,40.4],[114,40.7],[114.2,39.4],[114.3,38.6],[114.5,37.9],[115.3,37.7],[116,37.2],[115.9,36.6],[115.65,36.22],[116.2,35.5],[117.6,35.35],[119.4,35.4],[121.4,34.9],[121,33.4],[122,32.1],[122.2,31.48],[121,31.82],[120.2,32.06],[119.606,32.197],[119.505,32.24],[118.774,32.187],[118.426,31.724],[118.36,31.52],[117.45,31.55],[116.5,31.3],[115.6,31.38],[115.2,31.8],[113.72,32.42],[112.9,32.65],[111.55,33.35],[110.27,34.64],[110.27,34.637],[110.27,34.64]]],
};
export const POLY_CAO_205: TerritoryZone = {
  ...POLY_CAO_CENTRAL_200_POST, note: 'With Yuan Tan dead in 205, all four of Yuan Shao’s provinces are Cao Cao’s. The outline is approximate.',
  coordinates: [[[110.27,34.64],[110.35,36.8],[110.8,38.8],[111.8,40.4],[114.6,40.8],[117.6,41],[120.2,40.8],[121,39.2],[119.5,38.6],[120.5,38],[123,37.55],[122.8,36.2],[119.4,35.4],[121.4,34.9],[121,33.4],[122,32.1],[122.2,31.48],[121,31.82],[120.2,32.06],[119.606,32.197],[119.505,32.24],[118.774,32.187],[118.426,31.724],[118.36,31.52],[117.45,31.55],[116.5,31.3],[115.6,31.38],[115.2,31.8],[113.72,32.42],[112.9,32.65],[111.55,33.35],[110.27,34.64],[110.27,34.637],[110.27,34.64]]],
};
// Jing Province comes apart in the autumn of 208. The parts share their inner borders, which are approximate.
const jingNorthEdge: Border = [[113.2,31.4],[112.6,31.25],[111.8,31.35],[111,31.2],[110.35,31.02]];
const jiangxiaWest: Border = [[114.3,29.3],[113.6,29.75],[113.45,30.3],[113.2,30.9],[113.2,31.4]];
const jingSouth = closed([...jiangxiaWest], jingNorthEdge.slice(1), [[110.1,30.15],[109.45,29.05],[108.95,27.6],[109.1,25.4],[111.4,24.9],[114.4,24.9],[115.25,26.2],[115.1,28.1],[115.35,28.9]]);
const caoJing = { factionId: 'wei', subFaction: { en: 'Cao Cao', zh: '曹操' }, certainty: 'defined' } as const;
export const POLY_JING_NORTH_CAO: TerritoryZone = {
  ...caoJing, id: 'cao-jing-north', name: { en: 'Northern Jing under Cao Cao', zh: '曹操據荊州北部' },
  note: 'Liu Cong surrenders in the ninth month of 208, and Cao Cao enters Xiangyang. The outline is approximate.',
  coordinates: closed([[110.05,32.75],[111.55,33.35],[112.9,32.65],[113.72,32.42],[113.5,31.9]], jingNorthEdge, [[110.15,31.8]]),
};
export const POLY_JING_SOUTH_LIU_CONG: TerritoryZone = {
  ...POLY_JING_LIU_BIAO, id: 'biao:jing-south', name: { en: 'Southern Jing', zh: '荊州南部' }, subFaction: { en: 'Liu Cong', zh: '劉琮' }, coordinates: jingSouth,
  note: 'Liu Cong has given it away, and Cao Cao has not reached it yet. The outline is approximate.',
};
export const POLY_JING_SOUTH_CAO: TerritoryZone = {
  ...caoJing, id: 'cao-jing-south', name: { en: 'Southern Jing under Cao Cao', zh: '曹操據荊州南部' }, coordinates: jingSouth,
  note: 'Cao Cao takes Jiangling, and the commanderies south of the Yangtze submit. The outline is approximate.',
};
export const POLY_JIANGXIA_LIU_QI: TerritoryZone = {
  ...POLY_JING_LIU_BIAO, id: 'biao:jiangxia', name: { en: 'Jiangxia (Liu Qi)', zh: '劉琦江夏' }, subFaction: { en: 'Liu Qi', zh: '劉琦' },
  note: 'Liu Biao’s elder son Liu Qi keeps Jiangxia, with Xiakou, and shelters Liu Bei there. The outline is approximate.',
  coordinates: closed([[113.72,32.42],[115.2,31.8],[115.65,29.85],[115.35,28.9]], jiangxiaWest, [[113.5,31.9]]),
};
