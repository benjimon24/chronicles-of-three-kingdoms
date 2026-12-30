import type { MapLocation } from '../types/atlas';

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id:'yijing',name:{en:'Yijing',zh:'易京'},coordinates:[116.04,39.00],category:'fort',tier:'regional',
    province:{en:'You',zh:'幽州'},strategicSignificance:'Gongsun Zan’s last stronghold in the north.',
    ownershipHistory:[{startYear:199,endYear:202,factionId:'han',ruler:{en:'Yuan Shao',zh:'袁紹'}}],
    keyBattles:[{year:199,title:'Fall of Yijing',chapterId:'ch04-guandu'}],associatedCharacterIds:['yuan-shao'],chapterIds:['ch04-guandu']
  },
  {
    id:'xiaopei',name:{en:'Xiaopei',zh:'小沛'},coordinates:[116.94,34.72],category:'fort',tier:'regional',
    province:{en:'Yu',zh:'豫州'},strategicSignificance:'Liu Bei’s western position on the approach to Xiapi.',
    ownershipHistory:[{startYear:200,endYear:219,factionId:'wei',ruler:{en:'Cao Cao',zh:'曹操'}}],
    keyBattles:[{year:200,title:'Eastern campaign',chapterId:'ch04-guandu'}],associatedCharacterIds:['liu-bei','cao-cao'],chapterIds:['ch04-guandu']
  },
  // National Capitals & Major Centers
  {
    id: 'luoyang',
    name: { en: 'Luoyang', zh: '洛陽' },
    coordinates: [112.596, 34.732],
    category: 'capital',
    tier: 'national',
    province: { en: 'Sili', zh: '司隸' },
    strategicSignificance:
      'Ancient Eastern Han imperial capital flanked by Hulao and Hangu passes. Burned by Dong Zhuo in 190 CE and later rebuilt as the imperial capital of Cao Wei and Western Jin.',
    ownershipHistory: [
      { startYear: 184, endYear: 188, factionId: 'han', ruler: { en: 'Emperor Ling', zh: '漢靈帝' } },
      { startYear: 189, endYear: 191, factionId: 'han', ruler: { en: 'Dong Zhuo', zh: '董卓' }, note: 'Court moved to Chang’an (190)' },
      { startYear: 192, endYear: 219, factionId: 'wei', ruler: { en: 'Cao Cao', zh: '曹操' }, note: 'Rebuilt as western fortress' },
      { startYear: 220, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei Court', zh: '曹魏朝廷' }, note: 'Imperial capital of Wei' },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Sima Yan', zh: '司馬炎' }, note: 'Imperial capital of Western Jin' },
    ],
    keyBattles: [
      { year: 190, title: 'Anti-Dong Zhuo Coalition', chapterId: 'ch02-dong-zhuo' },
      { year: 249, title: 'Incident at Gaoping Tombs', chapterId: 'ch11-gaoping' },
    ],
    associatedCharacterIds: ['dong-zhuo', 'lu-bu', 'cao-pi', 'sima-yi'],
  },
  {
    id: 'changan',
    name: { en: 'Chang’an', zh: '長安' },
    coordinates: [108.94, 34.34],
    category: 'capital',
    tier: 'national',
    province: { en: 'Sili', zh: '司隸' },
    strategicSignificance:
      'Historic Western Han capital dominating the Guanzhong Basin behind Tong Pass. Target of Zhuge Liang’s Northern Expeditions.',
    ownershipHistory: [
      { startYear: 184, endYear: 195, factionId: 'han', ruler: { en: 'Dong Zhuo / Li Jue', zh: '董卓 / 李傕' } },
      { startYear: 196, endYear: 210, factionId: 'han', ruler: { en: 'Guanzhong Warlords', zh: '關中諸侯' } },
      { startYear: 211, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei', zh: '曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [
      { year: 192, title: 'Assassination of Dong Zhuo', chapterId: 'ch02-dong-zhuo' },
      { year: 228, title: 'Northern Expeditions Front', chapterId: 'ch10-northern-expeditions' },
    ],
    associatedCharacterIds: ['dong-zhuo', 'lu-bu', 'sima-yi', 'zhuge-liang'],
  },
  {
    id: 'xuchang',
    name: { en: 'Xuchang', zh: '許昌' },
    coordinates: [114.01, 33.992],
    category: 'capital',
    tier: 'national',
    province: { en: 'Yu', zh: '豫州' },
    strategicSignificance:
      'Cao Cao’s political seat from 196 CE after bringing Emperor Xian under his protection. Served as the logistical heart behind the Guandu campaign.',
    ownershipHistory: [
      { startYear: 184, endYear: 195, factionId: 'han', ruler: { en: 'Imperial / Warlords', zh: '漢室 / 群雄' } },
      { startYear: 196, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Cao / Cao Wei', zh: '曹操 / 曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 200, title: 'Rear Base for Guandu', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['cao-cao', 'cao-pi', 'xiahou-dun'],
  },
  {
    id: 'ye',
    name: { en: 'Ye', zh: '鄴城' },
    coordinates: [114.43, 36.32],
    category: 'capital',
    tier: 'national',
    province: { en: 'Ji', zh: '冀州' },
    strategicSignificance:
      'Wealthy metropolis north of the Yellow River and power center of Yuan Shao. Captured by Cao Cao in 204 CE to become the administrative hub of Wei.',
    ownershipHistory: [
      { startYear: 184, endYear: 190, factionId: 'han', ruler: { en: 'Han Fu', zh: '韓馥' } },
      { startYear: 191, endYear: 203, factionId: 'han', ruler: { en: 'Yuan Shao', zh: '袁紹' }, note: 'Capital of the northern coalition' },
      { startYear: 204, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Cao / Cao Wei', zh: '曹操 / 曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 200, title: 'Staging Ground for Guandu', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['yuan-shao', 'cao-cao', 'cao-pi'],
  },
  {
    id: 'chengdu',
    name: { en: 'Chengdu', zh: '成都' },
    coordinates: [104.07, 30.67],
    category: 'capital',
    tier: 'national',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'Fertile capital of the Sichuan Basin, ringed by towering mountain barriers. Founded as the imperial capital of Shu Han in 221 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 213, factionId: 'han', ruler: { en: 'Liu Yan / Liu Zhang', zh: '劉焉 / 劉璋' } },
      { startYear: 214, endYear: 263, factionId: 'shu', ruler: { en: 'Liu Bei / Shu Han', zh: '劉備 / 蜀漢' } },
      { startYear: 264, endYear: 280, factionId: 'jin', ruler: { en: 'Wei / Western Jin', zh: '曹魏 / 西晉' } },
    ],
    keyBattles: [
      { year: 214, title: 'Surrender of Yi Province', chapterId: 'ch06-yi-province' },
      { year: 263, title: 'Fall of Shu Han', chapterId: 'ch12-fall-shu' },
    ],
    associatedCharacterIds: ['liu-bei', 'zhuge-liang', 'zhao-yun', 'deng-ai'],
  },
  {
    id: 'jianye',
    name: { en: 'Jianye', zh: '建業' },
    coordinates: [118.78, 32.06],
    category: 'capital',
    tier: 'national',
    province: { en: 'Yang', zh: '揚州' },
    strategicSignificance:
      'Strategic lower Yangtze port renamed by Sun Quan in 211 CE to serve as the imperial capital of Eastern Wu (modern Nanjing).',
    ownershipHistory: [
      { startYear: 184, endYear: 194, factionId: 'han', ruler: { en: 'Liu Yao', zh: '劉繇' } },
      { startYear: 195, endYear: 279, factionId: 'wu', ruler: { en: 'Sun Ce / Sun Quan / Wu', zh: '孫策 / 孫權 / 東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 280, title: 'Conquest of Wu', chapterId: 'ch13-fall-wu' }],
    associatedCharacterIds: ['sun-quan', 'zhou-yu', 'lu-xun', 'lu-su'],
  },

  // Regional Cities & Command Hubs
  {
    id: 'xiangyang',
    name: { en: 'Xiangyang', zh: '襄陽' },
    coordinates: [112.14, 32.01],
    category: 'fort',
    tier: 'regional',
    province: { en: 'Jing', zh: '荊州' },
    strategicSignificance:
      'Twin fortress city with Fancheng guarding the middle Han River gateway between northern China and Jing Province.',
    ownershipHistory: [
      { startYear: 184, endYear: 207, factionId: 'han', ruler: { en: 'Liu Biao', zh: '劉表' } },
      { startYear: 208, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei', zh: '曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 219, title: 'Battle of Fancheng', chapterId: 'ch07-hanzhong-jing' }],
    associatedCharacterIds: ['guan-yu', 'cao-cao', 'lu-meng'],
  },
  {
    id: 'jiangling',
    name: { en: 'Jiangling', zh: '江陵' },
    coordinates: [112.22, 30.33],
    category: 'city',
    tier: 'regional',
    province: { en: 'Jing', zh: '荊州' },
    strategicSignificance:
      'Key Yangtze commandery anchoring Jing Province. Contested bitterly between Wei, Shu, and Wu from 208 to 219 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 207, factionId: 'han', ruler: { en: 'Liu Biao', zh: '劉表' } },
      { startYear: 208, endYear: 208, factionId: 'wei', ruler: { en: 'Cao Cao', zh: '曹操' } },
      { startYear: 209, endYear: 219, factionId: 'shu', ruler: { en: 'Liu Bei / Guan Yu', zh: '劉備 / 關羽' }, note: 'Loaned to Shu after Red Cliffs' },
      { startYear: 219, endYear: 279, factionId: 'wu', ruler: { en: 'Eastern Wu', zh: '東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [
      { year: 208, title: 'Campaign of Red Cliffs', chapterId: 'ch05-chibi' },
      { year: 219, title: 'Fall of Jing Province', chapterId: 'ch07-hanzhong-jing' },
    ],
    associatedCharacterIds: ['guan-yu', 'zhou-yu', 'lu-meng', 'lu-su'],
  },
  {
    id: 'hanzhong',
    name: { en: 'Hanzhong', zh: '漢中' },
    coordinates: [107.02, 33.08],
    category: 'city',
    tier: 'regional',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'Mountain-ringed basin forming the northern shield of Shu Han and the launchpad for campaigns over the Qinling range.',
    ownershipHistory: [
      { startYear: 184, endYear: 214, factionId: 'han', ruler: { en: 'Zhang Lu', zh: '張魯' } },
      { startYear: 215, endYear: 218, factionId: 'wei', ruler: { en: 'Cao Cao', zh: '曹操' } },
      { startYear: 219, endYear: 263, factionId: 'shu', ruler: { en: 'Liu Bei / Shu Han', zh: '劉備 / 蜀漢' } },
      { startYear: 264, endYear: 280, factionId: 'jin', ruler: { en: 'Wei / Jin', zh: '曹魏 / 西晉' } },
    ],
    keyBattles: [{ year: 219, title: 'Battle of Mount Dingjun', chapterId: 'ch07-hanzhong-jing' }],
    associatedCharacterIds: ['liu-bei', 'zhuge-liang', 'zhao-yun', 'jiang-wei'],
  },
  {
    id: 'hefei',
    name: { en: 'Hefei', zh: '合肥' },
    coordinates: [117.28, 31.86],
    category: 'fort',
    tier: 'regional',
    province: { en: 'Yang', zh: '揚州' },
    strategicSignificance:
      'Crucial Wei frontier citadel blocking Eastern Wu’s advance north across the Huai valley. Site of Zhang Liao’s famed 215 CE defense.',
    ownershipHistory: [
      { startYear: 184, endYear: 199, factionId: 'han', ruler: { en: 'Yuan Shu / Warlords', zh: '袁術 / 群雄' } },
      { startYear: 200, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei', zh: '曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 215, title: 'Defense of Hefei', chapterId: 'ch08-three-emperors' }],
    associatedCharacterIds: ['zhang-liao', 'sun-quan', 'gan-ning'],
  },
  {
    id: 'xiapi',
    name: { en: 'Xiapi', zh: '下邳' },
    coordinates: [117.887, 34.118],
    category: 'fort',
    tier: 'regional',
    province: { en: 'Xu', zh: '徐州' },
    strategicSignificance:
      'Eastern stronghold on the Si River where Cao Cao flooded the city and executed Lu Bu in late 198 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 194, factionId: 'han', ruler: { en: 'Tao Qian', zh: '陶謙' } },
      { startYear: 195, endYear: 198, factionId: 'han', ruler: { en: 'Lu Bu', zh: '呂布' } },
      { startYear: 199, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Cao / Cao Wei', zh: '曹操 / 曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 198, title: 'Siege of Xiapi', chapterId: 'ch03-warlords' }],
    associatedCharacterIds: ['lu-bu', 'cao-cao', 'liu-bei'],
  },
  {
    id: 'julu',
    name: { en: 'Julu', zh: '鉅鹿' },
    coordinates: [115.04, 37.22],
    category: 'city',
    tier: 'regional',
    province: { en: 'Ji', zh: '冀州' },
    strategicSignificance:
      'Spiritual heartland of Zhang Jue’s Way of Great Peace (Taiping Dao) and epicenter of the Yellow Turban Rebellion in 184 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 184, factionId: 'han', ruler: { en: 'Yellow Turbans', zh: '黃巾軍' } },
      { startYear: 185, endYear: 204, factionId: 'han', ruler: { en: 'Yuan Shao', zh: '袁紹' } },
      { startYear: 205, endYear: 280, factionId: 'wei', ruler: { en: 'Cao Wei / Jin', zh: '曹魏 / 西晉' } },
    ],
    keyBattles: [{ year: 184, title: 'Yellow Turban Uprising', chapterId: 'ch01-yellow-turbans' }],
    associatedCharacterIds: ['zhang-jue', 'liu-bei', 'cao-cao'],
  },
  {
    id: 'wuchang',
    name: { en: 'Xiakou / Wuchang', zh: '夏口 / 武昌' },
    coordinates: [114.3, 30.55],
    category: 'city',
    tier: 'regional',
    province: { en: 'Jing', zh: '荊州' },
    strategicSignificance:
      'Confluence of the Han and Yangtze rivers, serving as Eastern Wu’s vital upstream naval staging port and secondary capital.',
    ownershipHistory: [
      { startYear: 184, endYear: 207, factionId: 'han', ruler: { en: 'Huang Zu / Liu Biao', zh: '黃祖 / 劉表' } },
      { startYear: 208, endYear: 279, factionId: 'wu', ruler: { en: 'Eastern Wu', zh: '東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 208, title: 'Sun-Liu Alliance Muster', chapterId: 'ch05-chibi' }],
    associatedCharacterIds: ['sun-quan', 'zhou-yu', 'lu-su'],
  },
  {
    id: 'dian',
    name: { en: 'Dianchi (Nanzhong)', zh: '滇池 / 南中' },
    coordinates: [102.71, 25.04],
    category: 'city',
    tier: 'regional',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'Highland basin in Yunnan where local tribal confederations under Meng Huo clashed with Zhuge Liang in 225 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 224, factionId: 'contested', ruler: { en: 'Nanzhong Tribes', zh: '南中諸部' } },
      { startYear: 225, endYear: 263, factionId: 'shu', ruler: { en: 'Shu Han', zh: '蜀漢' } },
      { startYear: 264, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [{ year: 225, title: 'Southern Campaign', chapterId: 'ch09-nanzhong' }],
    associatedCharacterIds: ['zhuge-liang'],
  },
  {
    id: 'panyu',
    name: { en: 'Panyu', zh: '番禺' },
    coordinates: [113.26, 23.13],
    category: 'city',
    tier: 'regional',
    province: { en: 'Jiao', zh: '交州' },
    strategicSignificance:
      'Southern maritime trade port anchoring Eastern Wu’s control over Lingnan and the Jiaozhi coast.',
    ownershipHistory: [
      { startYear: 184, endYear: 209, factionId: 'han', ruler: { en: 'Shi Xie / Han Court', zh: '士燮 / 漢室' } },
      { startYear: 210, endYear: 279, factionId: 'wu', ruler: { en: 'Eastern Wu', zh: '東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [],
    associatedCharacterIds: ['sun-quan'],
  },
  {
    id: 'xiangping',
    name: { en: 'Xiangping (Liaodong)', zh: '襄平' },
    coordinates: [123.17, 41.27],
    category: 'fort',
    tier: 'regional',
    province: { en: 'You', zh: '幽州' },
    strategicSignificance:
      'Northeastern frontier stronghold ruled autonomously by the Gongsun clan until Sima Yi’s campaign of 238 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 237, factionId: 'contested', ruler: { en: 'Gongsun Clan', zh: '公孫氏' } },
      { startYear: 238, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei', zh: '曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [],
    associatedCharacterIds: ['sima-yi'],
  },
  {
    id: 'wuwei',
    name: { en: 'Wuwei (Liangzhou)', zh: '武威' },
    coordinates: [102.64, 37.93],
    category: 'city',
    tier: 'regional',
    province: { en: 'Liang', zh: '涼州' },
    strategicSignificance:
      'Eastern gateway to the Hexi Corridor linking China to the Western Regions and vital cavalry horse-breeding pastures.',
    ownershipHistory: [
      { startYear: 184, endYear: 213, factionId: 'contested', ruler: { en: 'Ma Teng / Han Sui', zh: '馬騰 / 韓遂' } },
      { startYear: 214, endYear: 264, factionId: 'wei', ruler: { en: 'Cao Wei', zh: '曹魏' } },
      { startYear: 265, endYear: 280, factionId: 'jin', ruler: { en: 'Western Jin', zh: '西晉' } },
    ],
    keyBattles: [],
    associatedCharacterIds: ['cao-cao'],
  },

  // Strategic Mountain Passes & Major Battlefields
  {
    id: 'hulao-pass',
    name: { en: 'Hulao Pass', zh: '虎牢關' },
    coordinates: [113.191, 34.852],
    category: 'pass',
    tier: 'regional',
    province: { en: 'Sili', zh: '司隸' },
    strategicSignificance:
      'Cliffside eastern gate protecting Luoyang between the Yellow River and Song Mountains; immortalized by the coalition clash against Lu Bu.',
    ownershipHistory: [
      { startYear: 184, endYear: 191, factionId: 'han', ruler: { en: 'Dong Zhuo', zh: '董卓' } },
      { startYear: 196, endYear: 280, factionId: 'wei', ruler: { en: 'Cao Wei / Jin', zh: '曹魏 / 西晉' } },
    ],
    keyBattles: [{ year: 190, title: 'Battle of Hulao Pass', chapterId: 'ch02-dong-zhuo' }],
    associatedCharacterIds: ['lu-bu', 'dong-zhuo', 'liu-bei', 'guan-yu', 'zhang-fei'],
  },
  {
    id: 'chibi',
    name: { en: 'Red Cliffs (Chibi)', zh: '赤壁' },
    coordinates: [113.84, 29.87],
    category: 'camp',
    tier: 'regional',
    province: { en: 'Jing', zh: '荊州' },
    strategicSignificance:
      'Yangtze river narrows where allied Sun-Liu forces unleashed fire ships against Cao Cao’s fleet in winter 208 CE, crystallizing the tripartite division.',
    ownershipHistory: [
      { startYear: 184, endYear: 207, factionId: 'han' },
      { startYear: 208, endYear: 279, factionId: 'wu', ruler: { en: 'Eastern Wu', zh: '東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 208, title: 'Battle of Red Cliffs', chapterId: 'ch05-chibi' }],
    associatedCharacterIds: ['zhou-yu', 'zhuge-liang', 'cao-cao', 'lu-su'],
  },
  {
    id: 'yiling',
    name: { en: 'Yiling (Xiaoting)', zh: '夷陵 / 猇亭' },
    coordinates: [111.3, 30.69],
    category: 'depot',
    tier: 'regional',
    province: { en: 'Jing', zh: '荊州' },
    strategicSignificance:
      'Eastern mouth of the Three Gorges where Lu Xun’s fire attack shattered Liu Bei’s 222 CE campaign to avenge Guan Yu.',
    ownershipHistory: [
      { startYear: 184, endYear: 218, factionId: 'shu' },
      { startYear: 219, endYear: 279, factionId: 'wu', ruler: { en: 'Eastern Wu', zh: '東吳' } },
      { startYear: 280, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 222, title: 'Battle of Xiaoting', chapterId: 'ch08-three-emperors' }],
    associatedCharacterIds: ['lu-xun', 'liu-bei'],
  },
  {
    id: 'jiange',
    name: { en: 'Jiange Pass', zh: '劍閣' },
    coordinates: [105.51, 32.29],
    category: 'pass',
    tier: 'regional',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'Sheer vertical canyon fortress guarding the northern approach into Sichuan. Jiang Wei held Zhong Hui here before Deng Ai flanked through Yinping.',
    ownershipHistory: [
      { startYear: 184, endYear: 213, factionId: 'han' },
      { startYear: 214, endYear: 263, factionId: 'shu', ruler: { en: 'Shu Han', zh: '蜀漢' } },
      { startYear: 264, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 263, title: 'Standoff at Jiange', chapterId: 'ch12-fall-shu' }],
    associatedCharacterIds: ['jiang-wei', 'deng-ai', 'zhong-hui'],
  },
  {
    id: 'wuzhang',
    name: { en: 'Wuzhang Plains', zh: '五丈原' },
    coordinates: [107.61, 34.22],
    category: 'battlefield',
    tier: 'regional',
    province: { en: 'Sili', zh: '司隸' },
    strategicSignificance:
      'Elevated plateau south of the Wei River where Zhuge Liang and Sima Yi locked in a 100-day stalemate until Zhuge Liang’s death in 234 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 210, factionId: 'han' },
      { startYear: 211, endYear: 264, factionId: 'wei' },
      { startYear: 265, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 234, title: 'Fifth Northern Expedition', chapterId: 'ch10-northern-expeditions' }],
    associatedCharacterIds: ['zhuge-liang', 'sima-yi', 'jiang-wei'],
  },
  {
    id: 'jieting',
    name: { en: 'Jieting', zh: '街亭' },
    coordinates: [105.98, 34.93],
    category: 'pass',
    tier: 'local',
    province: { en: 'Liang', zh: '涼州' },
    strategicSignificance:
      'Mountain crossroads securing the Longyou supply line; Ma Su’s loss of this waterless ridge ended Shu’s First Northern Expedition.',
    ownershipHistory: [
      { startYear: 184, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [{ year: 228, title: 'Battle of Jieting', chapterId: 'ch10-northern-expeditions' }],
    associatedCharacterIds: ['zhuge-liang'],
    chapterIds: ['ch10-northern-expeditions'],
  },

  // === BATTLE OF GUANDU (200 CE) LOCAL TACTICAL LANDMARKS ===
  {
    id: 'guandu',
    name: { en: 'Guandu Camp', zh: '官渡' },
    coordinates: [114.08, 34.72],
    category: 'camp',
    tier: 'local',
    province: { en: 'Yu', zh: '豫州' },
    strategicSignificance:
      'Fortified earthwork line along the Bian Canal defending the direct road south toward Xuchang. Cao Cao held here against vastly superior northern forces.',
    ownershipHistory: [
      { startYear: 184, endYear: 199, factionId: 'han' },
      { startYear: 200, endYear: 280, factionId: 'wei', ruler: { en: 'Cao Cao', zh: '曹操' } },
    ],
    keyBattles: [{ year: 200, title: 'Battle of Guandu', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['cao-cao', 'yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'wuchao',
    name: { en: 'Wuchao', zh: '烏巢' },
    coordinates: [114.14, 35.04],
    category: 'depot',
    tier: 'local',
    province: { en: 'Yan', zh: '兗州' },
    strategicSignificance:
      'Yuan Shao’s primary forward grain depot, forty li north of his main camp and southeast of Suanzao. Destroyed in Cao Cao’s decisive night raid with infantry and cavalry during winter 200 CE.',
    ownershipHistory: [
      { startYear: 184, endYear: 199, factionId: 'han' },
      { startYear: 200, endYear: 200, factionId: 'han', ruler: { en: 'Yuan Shao', zh: '袁紹' }, note: 'Burned in Cao Cao’s night raid' },
      { startYear: 201, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [{ year: 200, title: 'Night Raid on Wuchao', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['cao-cao', 'yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'liyang',
    name: { en: 'Liyang', zh: '黎陽' },
    coordinates: [114.6, 35.685],
    category: 'city',
    tier: 'local',
    province: { en: 'Ji', zh: '冀州' },
    strategicSignificance: 'Yuan Shao gathered his main army on the north bank here while his advance troops besieged Baima across the Yellow River.',
    ownershipHistory: [{ startYear: 200, endYear: 200, factionId: 'han' }],
    keyBattles: [],
    associatedCharacterIds: ['yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'baima',
    name: { en: 'Baima', zh: '白馬' },
    coordinates: [114.71, 35.535],
    category: 'city',
    tier: 'local',
    province: { en: 'Yan', zh: '兗州' },
    strategicSignificance:
      'Walled county seat south of the Yellow River, near the ford opposite Liyang. Site where Guan Yu, temporarily serving under Cao Cao, slew Yuan Shao’s vanguard general Yan Liang.',
    ownershipHistory: [
      { startYear: 184, endYear: 199, factionId: 'han' },
      { startYear: 200, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [{ year: 200, title: 'Relief of Baima', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['guan-yu', 'cao-cao', 'yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'yanjin',
    name: { en: 'Yanjin Ferry', zh: '延津' },
    coordinates: [114.22, 35.395],
    category: 'crossing',
    tier: 'local',
    province: { en: 'Yan', zh: '兗州' },
    strategicSignificance:
      'West of Baima, Cao Cao feigned a crossing here. Later his cavalry defeated Wen Chou south of the river.',
    ownershipHistory: [
      { startYear: 184, endYear: 199, factionId: 'han' },
      { startYear: 200, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [{ year: 200, title: 'Ambush at Yanjin', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['cao-cao', 'guan-yu', 'yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'yangwu',
    name: { en: 'Yangwu', zh: '陽武' },
    coordinates: [114.1, 34.98],
    category: 'city',
    tier: 'local',
    province: { en: 'Yan', zh: '兗州' },
    strategicSignificance:
      'Main northern staging ground for Yuan Shao’s army after crossing south of the Yellow River to confront Guandu.',
    ownershipHistory: [
      { startYear: 184, endYear: 200, factionId: 'han', ruler: { en: 'Yuan Shao', zh: '袁紹' } },
      { startYear: 201, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [{ year: 200, title: 'Yuan Shao’s Camp', chapterId: 'ch04-guandu' }],
    associatedCharacterIds: ['yuan-shao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'chenliu',
    name: { en: 'Chenliu', zh: '陳留' },
    coordinates: [114.525, 34.673],
    category: 'city',
    tier: 'local',
    province: { en: 'Yan', zh: '兗州' },
    strategicSignificance:
      'Strategic supply junction east of Guandu guarding Cao Cao’s flank along the Bian Canal.',
    ownershipHistory: [
      { startYear: 184, endYear: 194, factionId: 'han' },
      { startYear: 195, endYear: 280, factionId: 'wei' },
    ],
    keyBattles: [],
    associatedCharacterIds: ['cao-cao'],
    chapterIds: ['ch04-guandu'],
  },
  {
    id: 'dingjun',
    name: { en: 'Mount Dingjun', zh: '定軍山' },
    coordinates: [106.71, 33.12],
    category: 'pass',
    tier: 'local',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'High ridge west of Hanzhong where Huang Zhong charged downhill to defeat and slay Wei general Xiahou Yuan in 219 CE.',
    ownershipHistory: [
      { startYear: 215, endYear: 218, factionId: 'wei' },
      { startYear: 219, endYear: 263, factionId: 'shu' },
      { startYear: 264, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 219, title: 'Battle of Mount Dingjun', chapterId: 'ch07-hanzhong-jing' }],
    associatedCharacterIds: ['liu-bei'],
    chapterIds: ['ch07-hanzhong-jing'],
  },
  {
    id: 'yinping',
    name: { en: 'Yinping Trail', zh: '陰平道' },
    coordinates: [104.88, 32.89],
    category: 'pass',
    tier: 'local',
    province: { en: 'Yi', zh: '益州' },
    strategicSignificance:
      'Treacherous 700-li mountain wilderness bypassed by Deng Ai’s daring 263 CE flanking column that toppled Shu Han.',
    ownershipHistory: [
      { startYear: 214, endYear: 262, factionId: 'shu' },
      { startYear: 263, endYear: 280, factionId: 'jin' },
    ],
    keyBattles: [{ year: 263, title: 'Deng Ai’s Flanking March', chapterId: 'ch12-fall-shu' }],
    associatedCharacterIds: ['deng-ai'],
    chapterIds: ['ch12-fall-shu'],
  },
];

export const LOCATIONS_BY_ID: Record<string, MapLocation> = Object.fromEntries(
  MAP_LOCATIONS.map((loc) => [loc.id, loc])
);
