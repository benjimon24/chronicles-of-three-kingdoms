import type { HistoricalCharacter } from '../types/atlas';

export const CHARACTERS: HistoricalCharacter[] = [
  // === CAO WEI (BLUE) ===
  {
    id: 'cao-cao',
    name: { en: 'Cao Cao', zh: '曹操' },
    courtesyName: { en: 'Mengde', zh: '孟德' },
    primaryGroup: 'wei',
    lifespan: '155–220 CE',
    birthYear: 155,
    deathYear: 220,
    roleSummary: 'Chancellor & warlord who unified northern China after Guandu.',
    biography:
      'A brilliant strategist, poet, and administrator, Cao Cao rose during the Yellow Turban Rebellion and secured Emperor Xian in Xuchang in 196 CE. His decisive upset over Yuan Shao at Guandu (200 CE) laid the political and military foundation of Cao Wei, though his southern push was halted at Red Cliffs (208 CE).',
    personality: 'Pragmatic, decisive, ruthless toward rivals, yet fiercely meritocratic in recruiting talent.',
    notablePossessions: ['Sword of Heaven (Yitian)', 'Treatise annotations to Sunzi’s Art of War'],
    literaryNote:
      'In Romance of the Three Kingdoms, Cao Cao is cast as a charismatic villainous genius (“I would rather betray the world than let the world betray me”), while Records of the Three Kingdoms highlights his administrative brilliance.',
    affiliations: [
      { startYear: 184, endYear: 195, factionId: 'han', subFaction: { en: 'Han / Cao Warlord', zh: '漢室 / 曹氏' }, title: 'Cavalry Commander / Governor of Yan', status: 'active' },
      { startYear: 196, endYear: 219, factionId: 'wei', subFaction: { en: 'Cao Cao (under Han)', zh: '曹魏政權' }, title: 'Minister of Works / Imperial Chancellor', status: 'active' },
      { startYear: 220, endYear: 280, factionId: 'wei', title: 'King of Wei (Posthumously Emperor Wu)', status: 'deceased' },
    ],
    milestones: [
      { year: 184, dateLabel: '184 CE', summary: 'Suppresses Yellow Turbans at Yingchuan as Cavalry Commander.', evidence: 'documented', chapterId: 'ch01-yellow-turbans' },
      { year: 196, dateLabel: '196 CE', summary: 'Welcomes Emperor Xian and relocates the imperial court to Xuchang.', evidence: 'documented', locationId: 'xuchang', chapterId: 'ch04-emperor-and-tigers' },
      { year: 200, dateLabel: '200 CE', summary: 'Defeats Yuan Shao via the night raid on Wuchao at Guandu.', evidence: 'documented', locationId: 'wuchao', chapterId: 'ch04-guandu' },
      { year: 208, dateLabel: '208 CE', summary: 'Defeated by the Sun-Liu fire attack at Red Cliffs.', evidence: 'documented', locationId: 'chibi', chapterId: 'ch05-chibi' },
      { year: 220, dateLabel: '220 CE', summary: 'Dies at Luoyang; succeeded by his son Cao Pi.', evidence: 'documented', locationId: 'luoyang', chapterId: 'ch08-three-emperors' },
    ],
    relationships: [
      { targetId: 'yuan-shao', type: 'rival', label: 'Childhood friend turned rival at Guandu', startYear: 190, endYear: 202 },
      { targetId: 'guan-yu', type: 'ally', label: 'Admired guest general at Baima', startYear: 200, endYear: 200 },
      { targetId: 'guan-yu', type: 'rival', label: 'Strategic adversary at Jing Province', startYear: 208, endYear: 219 },
      { targetId: 'liu-bei', type: 'rival', label: 'Chief ideological and military rival', startYear: 199, endYear: 220 },
      { targetId: 'xiahou-dun', type: 'family', label: 'Trusted kinsman and senior general', startYear: 190, endYear: 220 },
    ],
  },
  {
    id: 'cao-pi',
    name: { en: 'Cao Pi', zh: '曹丕' },
    courtesyName: { en: 'Zihuan', zh: '子桓' },
    primaryGroup: 'wei',
    lifespan: '187–226 CE',
    birthYear: 187,
    deathYear: 226,
    roleSummary: 'First Emperor of Cao Wei; formally ended the Han Dynasty in 220 CE.',
    biography:
      'Second son of Cao Cao and a refined literary figure, Cao Pi secured the succession struggle and compelled Emperor Xian to abdicate in 220 CE, inaugurating the Cao Wei dynasty with Luoyang as its capital.',
    personality: 'Calculating, cultured, guarded toward ambitious clans.',
    literaryNote: 'Portrayed as cooler and more politically ruthless than his poet-brother Cao Zhi.',
    affiliations: [
      { startYear: 204, endYear: 219, factionId: 'wei', title: 'Heir Apparent of Wei', status: 'active' },
      { startYear: 220, endYear: 226, factionId: 'wei', title: 'Emperor Wen of Wei', status: 'active' },
      { startYear: 227, endYear: 280, factionId: 'wei', title: 'Emperor Wen (Deceased)', status: 'deceased' },
    ],
    milestones: [
      { year: 217, dateLabel: '217 CE', summary: 'Named Heir Apparent over Cao Zhi.', evidence: 'documented' },
      { year: 220, dateLabel: '220 CE', summary: 'Accepts Emperor Xian’s abdication; establishes Cao Wei.', evidence: 'documented', locationId: 'luoyang', chapterId: 'ch08-three-emperors' },
      { year: 226, dateLabel: '226 CE', summary: 'Dies at Luoyang; entrusts regency council including Sima Yi.', evidence: 'documented', locationId: 'luoyang' },
    ],
    relationships: [
      { targetId: 'cao-cao', type: 'family', label: 'Son and successor', startYear: 187, endYear: 220 },
      { targetId: 'sima-yi', type: 'ally', label: 'Confidant and chief strategist', startYear: 217, endYear: 226 },
    ],
  },
  {
    id: 'sima-yi',
    name: { en: 'Sima Yi', zh: '司馬懿' },
    courtesyName: { en: 'Zhongda', zh: '仲達' },
    primaryGroup: 'wei',
    lifespan: '179–251 CE',
    birthYear: 179,
    deathYear: 251,
    roleSummary: 'Grand Tutor who checked Zhuge Liang and seized power at Gaoping Tombs.',
    biography:
      'Patient and disciplined, Sima Yi neutralized Zhuge Liang’s Northern Expeditions through fortified attrition, subdued Liaodong in 238 CE, and executed the swift 249 CE coup at Gaoping Tombs that placed Wei under Sima clan control.',
    personality: 'Patient, cautious, inscrutable; master of waiting out bolder foes.',
    literaryNote: 'Framed as Zhuge Liang’s equal in wits—whose very caution saves him from the Empty Fort Stratagem.',
    affiliations: [
      { startYear: 208, endYear: 248, factionId: 'wei', title: 'Grand Marshal / Grand Tutor of Wei', status: 'active' },
      { startYear: 249, endYear: 251, factionId: 'jin', subFaction: { en: 'Sima Regent (Wei)', zh: '司馬魏室' }, title: 'De Facto Ruler of Wei', status: 'active' },
      { startYear: 252, endYear: 280, factionId: 'jin', title: 'Posthumously Emperor Xuan of Jin', status: 'deceased' },
    ],
    milestones: [
      { year: 228, dateLabel: '228 CE', summary: 'Assumes command of Wei’s western defenses against Shu.', evidence: 'documented', chapterId: 'ch10-northern-expeditions' },
      { year: 234, dateLabel: '234 CE', summary: 'Outlasts Zhuge Liang in a 100-day standoff at Wuzhang Plains.', evidence: 'documented', locationId: 'wuzhang', chapterId: 'ch10-northern-expeditions' },
      { year: 238, dateLabel: '238 CE', summary: 'Conquers the Gongsun clan in Liaodong.', evidence: 'documented', locationId: 'xiangping' },
      { year: 249, dateLabel: '249 CE', summary: 'Stages the Gaoping Tombs coup, seizing Luoyang from Cao Shuang.', evidence: 'documented', locationId: 'luoyang', chapterId: 'ch11-gaoping' },
    ],
    relationships: [
      { targetId: 'zhuge-liang', type: 'rival', label: 'Foil across the Wei River frontier', startYear: 228, endYear: 234 },
      { targetId: 'cao-pi', type: 'ally', label: 'Patron and emperor', startYear: 217, endYear: 226 },
    ],
  },
  {
    id: 'zhang-liao',
    name: { en: 'Zhang Liao', zh: '張遼' },
    courtesyName: { en: 'Wenyuan', zh: '文遠' },
    primaryGroup: 'wei',
    lifespan: '169–222 CE',
    birthYear: 169,
    deathYear: 222,
    roleSummary: 'Vanguard general famed for the outnumbered defense of Hefei.',
    biography:
      'Formerly serving Ding Yuan, Dong Zhuo, and Lu Bu, Zhang Liao surrendered to Cao Cao at Xiapi (198 CE) and became one of Wei’s Five Elite Generals. At Xiaoyao Ford near Hefei (215 CE), he struck Sun Quan’s massive force with just 800 shock troops.',
    personality: 'Bold, loyal, calm under overwhelming numerical odds.',
    literaryNote: 'His name alone was said to stop crying children in Jiangdong.',
    affiliations: [
      { startYear: 189, endYear: 198, factionId: 'han', subFaction: { en: 'Dong Zhuo / Lu Bu', zh: '董卓 / 呂布' }, title: 'General under Lu Bu', status: 'active' },
      { startYear: 199, endYear: 222, factionId: 'wei', title: 'General of the Front', status: 'active' },
      { startYear: 223, endYear: 280, factionId: 'wei', title: 'Marquis Gang (Deceased)', status: 'deceased' },
    ],
    milestones: [
      { year: 198, dateLabel: '198 CE', summary: 'Surrenders to Cao Cao after the fall of Xiapi.', evidence: 'documented', locationId: 'xiapi', chapterId: 'ch05-fall-of-lu-bu' },
      { year: 207, dateLabel: '207 CE', summary: 'Leads the decisive charge at White Wolf Mountain against the Wuhuan.', evidence: 'documented' },
      { year: 215, dateLabel: '215 CE', summary: 'Routs Sun Quan’s vanguard at Hefei with 800 horsemen.', evidence: 'documented', locationId: 'hefei', chapterId: 'ch08-three-emperors' },
    ],
    relationships: [
      { targetId: 'guan-yu', type: 'ally', label: 'Close friend across rival camps', startYear: 200, endYear: 219 },
      { targetId: 'cao-cao', type: 'commander', label: 'Commander who spared and trusted him', startYear: 198, endYear: 220 },
      { targetId: 'sun-quan', type: 'rival', label: 'Nearly captured at Hefei', startYear: 215, endYear: 222 },
    ],
  },
  {
    id: 'xiahou-dun',
    name: { en: 'Xiahou Dun', zh: '夏侯惇' },
    courtesyName: { en: 'Yuanrang', zh: '元讓' },
    primaryGroup: 'wei',
    lifespan: 'd. 220 CE',
    deathYear: 220,
    roleSummary: 'Senior Wei commander and Cao Cao’s most trusted kinsman.',
    biography:
      'One of Cao Cao’s earliest companions, Xiahou Dun managed logistics and western flank security during major campaigns including Guandu.',
    personality: 'Fierce, frugal, fiercely devoted to Cao Cao.',
    literaryNote: 'Celebrated in the novel for swallowing his own arrow-pierced eye at Xiapi.',
    affiliations: [
      { startYear: 190, endYear: 220, factionId: 'wei', title: 'General-in-Chief of Wei', status: 'active' },
      { startYear: 221, endYear: 280, factionId: 'wei', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 198, dateLabel: '198 CE', summary: 'Loses his left eye fighting Lu Bu’s forces.', evidence: 'documented', locationId: 'xiapi', chapterId: 'ch05-fall-of-lu-bu' },
      { year: 200, dateLabel: '200 CE', summary: 'Guards Cao Cao’s rear supply flank during Guandu.', evidence: 'documented', locationId: 'xuchang', chapterId: 'ch04-guandu' },
    ],
    relationships: [
      { targetId: 'cao-cao', type: 'family', label: 'Kinsman and trusted deputy', startYear: 190, endYear: 220 },
    ],
  },
  {
    id: 'deng-ai',
    name: { en: 'Deng Ai', zh: '鄧艾' },
    courtesyName: { en: 'Shizai', zh: '士載' },
    primaryGroup: 'wei',
    lifespan: '197–264 CE',
    birthYear: 197,
    deathYear: 264,
    roleSummary: 'Wei general who crossed the Yinping wilderness to force Shu’s surrender.',
    biography:
      'Rising from humble origins as a logistics clerk, Deng Ai led a daring flanking column over sheer mountain trails in 263 CE, bypassing Jiange to appear outside Chengdu and topple Shu Han.',
    personality: 'Daring, meticulous with terrain and grain logistics.',
    literaryNote: 'Renowned for rolling down mountain slopes wrapped in felt blankets during the Yinping march.',
    affiliations: [
      { startYear: 240, endYear: 264, factionId: 'wei', title: 'General Who Conquers the West', status: 'active' },
    ],
    milestones: [
      { year: 263, dateLabel: '263 CE', summary: 'Marches the Yinping trail and compels Liu Shan’s surrender at Chengdu.', evidence: 'documented', locationId: 'yinping', chapterId: 'ch12-fall-shu' },
    ],
    relationships: [
      { targetId: 'zhong-hui', type: 'rival', label: 'Co-commander turned political rival', startYear: 263, endYear: 264 },
      { targetId: 'jiang-wei', type: 'rival', label: 'Matched wits along the western border', startYear: 255, endYear: 264 },
    ],
  },
  {
    id: 'zhong-hui',
    name: { en: 'Zhong Hui', zh: '鍾會' },
    courtesyName: { en: 'Shiji', zh: '士季' },
    primaryGroup: 'wei',
    lifespan: '225–264 CE',
    birthYear: 225,
    deathYear: 264,
    roleSummary: 'Main army commander during Wei’s 263 CE invasion of Shu Han.',
    biography:
      'Son of famed calligrapher Zhong Yao, Zhong Hui pinned Jiang Wei’s defenders at Jiange while Deng Ai swung around the wilderness flank.',
    personality: 'Brilliant, ambitious, overconfident.',
    literaryNote: 'Plotted an autonomous rebellion in Sichuan after Shu’s fall.',
    affiliations: [
      { startYear: 249, endYear: 264, factionId: 'wei', title: 'Minister over the Masses', status: 'active' },
    ],
    milestones: [
      { year: 263, dateLabel: '263 CE', summary: 'Advances on Jiange Pass with the main Wei army.', evidence: 'documented', locationId: 'jiange', chapterId: 'ch12-fall-shu' },
    ],
    relationships: [
      { targetId: 'deng-ai', type: 'rival', label: 'Rival conqueror of Shu', startYear: 263, endYear: 264 },
    ],
  },

  // === SHU HAN (GREEN) ===
  {
    id: 'liu-bei',
    name: { en: 'Liu Bei', zh: '劉備' },
    courtesyName: { en: 'Xuande', zh: '玄德' },
    primaryGroup: 'shu',
    lifespan: '161–223 CE',
    birthYear: 161,
    deathYear: 223,
    roleSummary: 'Founder and first emperor of Shu Han.',
    biography:
      'Claiming descent from a Han imperial branch, Liu Bei spent decades wandering between warlords before uniting with Zhuge Liang, winning Jing Province after Red Cliffs, seizing Yi Province in 214 CE, and proclaiming the Shu Han empire in 221 CE.',
    personality: 'Charismatic, resilient, deeply loyal to his sworn brothers.',
    literaryNote: 'The moral center of the Romance, famed for the Oath of the Peach Garden.',
    affiliations: [
      { startYear: 184, endYear: 199, factionId: 'han', subFaction: { en: 'Independent / Han', zh: '漢室 / 劉備軍' }, title: 'Volunteer Commander / Governor of Xu', status: 'active' },
      { startYear: 200, endYear: 200, factionId: 'han', subFaction: { en: 'Refuge under Yuan Shao', zh: '依附袁紹' }, title: 'General of the Left (in exile)', status: 'active' },
      { startYear: 201, endYear: 220, factionId: 'shu', subFaction: { en: 'Liu Bei Faction', zh: '劉備集團' }, title: 'Lord of Jing / King of Hanzhong', status: 'active' },
      { startYear: 221, endYear: 223, factionId: 'shu', title: 'Emperor Zhaolie of Shu Han', status: 'active' },
      { startYear: 224, endYear: 280, factionId: 'shu', title: 'Emperor Zhaolie (Deceased)', status: 'deceased' },
    ],
    milestones: [
      { year: 184, dateLabel: '184 CE', summary: 'Raises volunteers against the Yellow Turbans.', evidence: 'documented', chapterId: 'ch01-yellow-turbans' },
      { year: 200, dateLabel: '200 CE', summary: 'Separated from Guan Yu; seeks refuge with Yuan Shao at Ye.', evidence: 'documented', locationId: 'ye', chapterId: 'ch04-guandu' },
      { year: 208, dateLabel: '208 CE', summary: 'Allies with Sun Quan to shatter Cao Cao at Red Cliffs.', evidence: 'documented', locationId: 'chibi', chapterId: 'ch05-chibi' },
      { year: 214, dateLabel: '214 CE', summary: 'Accepts Liu Zhang’s surrender at Chengdu.', evidence: 'documented', locationId: 'chengdu', chapterId: 'ch06-yi-province' },
      { year: 219, dateLabel: '219 CE', summary: 'Captures Hanzhong from Cao Cao.', evidence: 'documented', locationId: 'hanzhong', chapterId: 'ch07-hanzhong-jing' },
      { year: 222, dateLabel: '222 CE', summary: 'Defeated by Lu Xun’s fire attack at Yiling.', evidence: 'documented', locationId: 'yiling', chapterId: 'ch08-three-emperors' },
    ],
    relationships: [
      { targetId: 'guan-yu', type: 'sworn', label: 'Sworn brother & lifelong comrade', startYear: 184, endYear: 219 },
      { targetId: 'zhang-fei', type: 'sworn', label: 'Sworn brother & vanguard pillar', startYear: 184, endYear: 221 },
      { targetId: 'zhuge-liang', type: 'ally', label: 'Fish to water — chief architect of Shu', startYear: 207, endYear: 223 },
      { targetId: 'cao-cao', type: 'rival', label: 'Arch-rival for the Han legacy', startYear: 199, endYear: 220 },
    ],
  },
  {
    id: 'zhuge-liang',
    name: { en: 'Zhuge Liang', zh: '諸葛亮' },
    courtesyName: { en: 'Kongming', zh: '孔明' },
    primaryGroup: 'shu',
    lifespan: '181–234 CE',
    birthYear: 181,
    deathYear: 234,
    roleSummary: 'Chancellor and master strategist of Shu Han.',
    biography:
      'Architect of the Longzhong Plan envisioning a tripartite balance, Zhuge Liang forged the Sun-Liu alliance in 208 CE, governed Shu Han’s economy and law, pacified Nanzhong (225 CE), and launched five Northern Expeditions against Wei until his death at Wuzhang Plains.',
    personality: 'Disciplined, incorruptible, visionary statesman and tireless administrator.',
    notablePossessions: ['Feather fan (literary icon)', 'Wooden Ox & Flowing Horse transport carts'],
    literaryNote: 'Elevated in Romance to near-supernatural foresight, summoning winds at Red Cliffs and scaring Sima Yi with the Empty Fort.',
    affiliations: [
      { startYear: 184, endYear: 206, factionId: 'han', title: 'Scholar in seclusion (Longzhong)', status: 'unaffiliated' },
      { startYear: 207, endYear: 234, factionId: 'shu', title: 'Imperial Chancellor of Shu Han', status: 'active' },
      { startYear: 235, endYear: 280, factionId: 'shu', title: 'Marquis Zhongwu (Deceased)', status: 'deceased' },
    ],
    milestones: [
      { year: 207, dateLabel: '207 CE', summary: 'Presents the Longzhong Plan to Liu Bei.', evidence: 'documented', chapterId: 'ch07-sleeping-dragon' },
      { year: 208, dateLabel: '208 CE', summary: 'Travels east to negotiate the Sun-Liu alliance with Lu Su and Sun Quan.', evidence: 'documented', locationId: 'wuchang', chapterId: 'ch05-chibi' },
      { year: 214, dateLabel: '214 CE', summary: 'Leads reinforcements up the Yangtze to capture Chengdu.', evidence: 'documented', locationId: 'chengdu', chapterId: 'ch06-yi-province' },
      { year: 225, dateLabel: '225 CE', summary: 'Pacifies the Nanzhong tribes in the Southern Campaign.', evidence: 'documented', locationId: 'dian', chapterId: 'ch09-nanzhong' },
      { year: 234, dateLabel: '234 CE', summary: 'Dies of illness during the stalemate at Wuzhang Plains.', evidence: 'documented', locationId: 'wuzhang', chapterId: 'ch10-northern-expeditions' },
    ],
    relationships: [
      { targetId: 'liu-bei', type: 'ally', label: 'Trusted chancellor', startYear: 207, endYear: 223 },
      { targetId: 'sima-yi', type: 'rival', label: 'Chief strategic adversary', startYear: 228, endYear: 234 },
      { targetId: 'lu-su', type: 'ally', label: 'Co-architect of the Sun-Liu alliance', startYear: 208, endYear: 217 },
      { targetId: 'jiang-wei', type: 'ally', label: 'Mentor and chosen successor', startYear: 228, endYear: 234 },
    ],
  },
  {
    id: 'guan-yu',
    name: { en: 'Guan Yu', zh: '關羽' },
    courtesyName: { en: 'Yunchang', zh: '雲長' },
    primaryGroup: 'shu',
    lifespan: 'd. 219 CE',
    deathYear: 219,
    roleSummary: 'General renowned for martial prowess and loyalty; slew Yan Liang at Baima.',
    biography:
      'Sworn companion of Liu Bei, Guan Yu briefly served Cao Cao in 200 CE after being cut off at Xiapi, repaying his host by slaying Yuan Shao’s general Yan Liang at Baima before riding back to Liu Bei. Later commanded Jing Province until Lu Meng’s stealth crossing brought his fall in 219 CE.',
    personality: 'Unbending loyalty, immense pride, revered for honor.',
    notablePossessions: ['Green Dragon Crescent Blade (literary)', 'Red Hare steed'],
    literaryNote: 'Deified in later dynasties as Guan Gong, patron of loyalty and justice.',
    affiliations: [
      { startYear: 184, endYear: 199, factionId: 'shu', subFaction: { en: 'Liu Bei Band', zh: '劉備軍' }, title: 'General under Liu Bei', status: 'active' },
      { startYear: 200, endYear: 200, factionId: 'wei', subFaction: { en: 'Temporary guest of Cao Cao', zh: '暫居曹營' }, title: 'Lieutenant General / Marquis of Hanshou', status: 'active' },
      { startYear: 201, endYear: 219, factionId: 'shu', title: 'Governor of Jing Province', status: 'active' },
      { startYear: 220, endYear: 280, factionId: 'shu', title: 'Deceased (219 CE)', status: 'deceased' },
    ],
    milestones: [
      { year: 200, dateLabel: '200 CE', summary: 'Slays Yan Liang in single charge at Baima, then rejoins Liu Bei.', evidence: 'documented', locationId: 'baima', chapterId: 'ch04-guandu' },
      { year: 219, dateLabel: '219 CE', summary: 'Floods Wei’s seven armies at Fancheng; later captured and executed by Wu.', evidence: 'documented', locationId: 'xiangyang', chapterId: 'ch07-hanzhong-jing' },
    ],
    relationships: [
      { targetId: 'liu-bei', type: 'sworn', label: 'Sworn elder brother in loyalty', startYear: 184, endYear: 219 },
      { targetId: 'zhang-fei', type: 'sworn', label: 'Sworn brother', startYear: 184, endYear: 219 },
      { targetId: 'cao-cao', type: 'ally', label: 'Honored captive-ally during Baima', startYear: 200, endYear: 200 },
      { targetId: 'zhang-liao', type: 'ally', label: 'Deep mutual respect', startYear: 200, endYear: 219 },
      { targetId: 'lu-meng', type: 'rival', label: 'Captured Jing Province in 219 CE', startYear: 219, endYear: 219 },
    ],
  },
  {
    id: 'zhang-fei',
    name: { en: 'Zhang Fei', zh: '張飛' },
    courtesyName: { en: 'Yide', zh: '翼德' },
    primaryGroup: 'shu',
    lifespan: 'd. 221 CE',
    deathYear: 221,
    roleSummary: 'Ferocious Shu vanguard general who held Changban Bridge.',
    biography:
      'Together with Guan Yu, Zhang Fei formed Liu Bei’s earliest military backbone from the Yellow Turban campaign through the conquest of Yi Province and Hanzhong.',
    personality: 'Fearless, explosive temper, yet surprisingly shrewd in tactical ambushes.',
    literaryNote: 'Famously roared back Cao Cao’s vanguard single-handedly at Changban Bridge.',
    affiliations: [
      { startYear: 184, endYear: 221, factionId: 'shu', title: 'General of Chariots and Cavalry', status: 'active' },
      { startYear: 222, endYear: 280, factionId: 'shu', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 208, dateLabel: '208 CE', summary: 'Covers Liu Bei’s retreat at Changban Bridge.', evidence: 'documented', chapterId: 'ch07-sleeping-dragon' },
      { year: 214, dateLabel: '214 CE', summary: 'Clears the river route into Sichuan for Chengdu’s siege.', evidence: 'documented', locationId: 'chengdu', chapterId: 'ch06-yi-province' },
    ],
    relationships: [
      { targetId: 'liu-bei', type: 'sworn', label: 'Sworn brother', startYear: 184, endYear: 221 },
      { targetId: 'guan-yu', type: 'sworn', label: 'Sworn brother', startYear: 184, endYear: 219 },
    ],
  },
  {
    id: 'zhao-yun',
    name: { en: 'Zhao Yun', zh: '趙雲' },
    courtesyName: { en: 'Zilong', zh: '子龍' },
    primaryGroup: 'shu',
    lifespan: 'd. 229 CE',
    deathYear: 229,
    roleSummary: 'Steadfast Shu general famed for rescuing Liu Shan at Changban.',
    biography:
      'Originally serving Gongsun Zan, Zhao Yun joined Liu Bei in 200 CE and proved an unwavering protector across Changban, Yi Province, Hanzhong, and the First Northern Expedition.',
    personality: 'Calm, disciplined, loyal, modest.',
    affiliations: [
      { startYear: 191, endYear: 199, factionId: 'han', subFaction: { en: 'Gongsun Zan', zh: '公孫瓚' }, title: 'Cavalry Officer', status: 'active' },
      { startYear: 200, endYear: 229, factionId: 'shu', title: 'General Who Suppresses the North', status: 'active' },
      { startYear: 230, endYear: 280, factionId: 'shu', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 208, dateLabel: '208 CE', summary: 'Rescues Liu Bei’s infant son Liu Shan during the retreat at Changban.', evidence: 'documented', chapterId: 'ch07-sleeping-dragon' },
      { year: 219, dateLabel: '219 CE', summary: 'Holds the Han River camp with an empty-gate bluff against Cao Cao.', evidence: 'documented', locationId: 'hanzhong', chapterId: 'ch07-hanzhong-jing' },
    ],
    relationships: [
      { targetId: 'liu-bei', type: 'commander', label: 'Devoted personal guard and general', startYear: 200, endYear: 223 },
    ],
  },
  {
    id: 'jiang-wei',
    name: { en: 'Jiang Wei', zh: '姜維' },
    courtesyName: { en: 'Boyue', zh: '伯約' },
    primaryGroup: 'shu',
    lifespan: '202–264 CE',
    birthYear: 202,
    deathYear: 264,
    roleSummary: 'Last great general of Shu Han; held Jiange Pass in 263 CE.',
    biography:
      'A Wei officer who defected to Zhuge Liang in 228 CE, Jiang Wei inherited Shu’s military mantle and led eleven northern campaigns before making his desperate last stand at Jiange.',
    personality: 'Tenacious, ambitious, devoted to Shu’s restoration.',
    affiliations: [
      { startYear: 220, endYear: 227, factionId: 'wei', title: 'Officer of Tianshui', status: 'active' },
      { startYear: 228, endYear: 264, factionId: 'shu', title: 'General-in-Chief of Shu Han', status: 'active' },
    ],
    milestones: [
      { year: 228, dateLabel: '228 CE', summary: 'Joins Zhuge Liang during the First Northern Expedition.', evidence: 'documented', chapterId: 'ch10-northern-expeditions' },
      { year: 263, dateLabel: '263 CE', summary: 'Holds Zhong Hui at Jiange until Chengdu surrenders.', evidence: 'documented', locationId: 'jiange', chapterId: 'ch12-fall-shu' },
    ],
    relationships: [
      { targetId: 'zhuge-liang', type: 'ally', label: 'Protege and successor', startYear: 228, endYear: 234 },
      { targetId: 'deng-ai', type: 'rival', label: 'Frontier adversary', startYear: 255, endYear: 264 },
    ],
  },

  // === EASTERN WU (RED) ===
  {
    id: 'sun-quan',
    name: { en: 'Sun Quan', zh: '孫權' },
    courtesyName: { en: 'Zhongmou', zh: '仲謀' },
    primaryGroup: 'wu',
    lifespan: '182–252 CE',
    birthYear: 182,
    deathYear: 252,
    roleSummary: 'Founder and Emperor of Eastern Wu; ruled Jiangdong for five decades.',
    biography:
      'Inheriting Jiangdong at age eighteen after Sun Ce’s assassination in 200 CE, Sun Quan steered Wu through the triumph of Red Cliffs, the capture of Jing Province, and the defense of Yiling by delegating command to brilliant chief commanders.',
    personality: 'Prudent, charismatic diplomat, formidable listener in his prime.',
    affiliations: [
      { startYear: 200, endYear: 221, factionId: 'wu', title: 'Lord of Jiangdong / Marquis of Wu', status: 'active' },
      { startYear: 222, endYear: 252, factionId: 'wu', title: 'Emperor Da of Eastern Wu', status: 'active' },
      { startYear: 253, endYear: 280, factionId: 'wu', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 200, dateLabel: '200 CE', summary: 'Succeeds his assassinated brother Sun Ce as lord of Jiangdong.', evidence: 'documented', locationId: 'jianye', chapterId: 'ch05-fall-of-lu-bu' },
      { year: 208, dateLabel: '208 CE', summary: 'Commits Wu’s fleet to the Red Cliffs alliance against Cao Cao.', evidence: 'documented', locationId: 'chibi', chapterId: 'ch05-chibi' },
      { year: 229, dateLabel: '229 CE', summary: 'Formally ascends the imperial throne of Eastern Wu at Wuchang.', evidence: 'documented', locationId: 'jianye', chapterId: 'ch08-three-emperors' },
    ],
    relationships: [
      { targetId: 'zhou-yu', type: 'ally', label: 'Trusted Grand Commander', startYear: 200, endYear: 210 },
      { targetId: 'lu-su', type: 'ally', label: 'Champion of the Sun-Liu alliance', startYear: 200, endYear: 217 },
      { targetId: 'lu-xun', type: 'ally', label: 'Defender of Yiling & Chancellor', startYear: 219, endYear: 245 },
      { targetId: 'zhang-liao', type: 'rival', label: 'Checked repeatedly at Hefei', startYear: 215, endYear: 222 },
    ],
  },
  {
    id: 'zhou-yu',
    name: { en: 'Zhou Yu', zh: '周瑜' },
    courtesyName: { en: 'Gongjin', zh: '公瑾' },
    primaryGroup: 'wu',
    lifespan: '175–210 CE',
    birthYear: 175,
    deathYear: 210,
    roleSummary: 'Grand Commander of Wu who orchestrated the fire-attack victory at Red Cliffs.',
    biography:
      'Cultured, handsome, and fiercely decisive, Zhou Yu helped Sun Ce conquer Jiangdong and convinced Sun Quan to defy Cao Cao in 208 CE, leading the allied fleet to victory at Red Cliffs.',
    personality: 'Magnanimous, refined (master musician), bold strategist.',
    literaryNote: 'In the novel he is portrayed as jealously outmaneuvered by Zhuge Liang; historically he was praised for his generosity.',
    affiliations: [
      { startYear: 195, endYear: 210, factionId: 'wu', title: 'Grand Commander (Da Dudu)', status: 'active' },
      { startYear: 211, endYear: 280, factionId: 'wu', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 208, dateLabel: '208 CE', summary: 'Directs the fire-ship attack at Red Cliffs alongside Huang Gai.', evidence: 'documented', locationId: 'chibi', chapterId: 'ch05-chibi' },
      { year: 209, dateLabel: '209 CE', summary: 'Captures Jiangling after a fierce year-long siege.', evidence: 'documented', locationId: 'jiangling' },
    ],
    relationships: [
      { targetId: 'sun-quan', type: 'commander', label: 'Sworn mentor and commander', startYear: 200, endYear: 210 },
      { targetId: 'zhuge-liang', type: 'ally', label: 'Wartime ally at Red Cliffs', startYear: 208, endYear: 210 },
    ],
  },
  {
    id: 'lu-xun',
    name: { en: 'Lu Xun', zh: '陸遜' },
    courtesyName: { en: 'Boyan', zh: '伯言' },
    primaryGroup: 'wu',
    lifespan: '183–245 CE',
    birthYear: 183,
    deathYear: 245,
    roleSummary: 'Grand Commander who shattered Liu Bei at Yiling (Xiaoting) with fire.',
    biography:
      'Initially underestimated as a young scholar, Lu Xun assisted Lu Meng in taking Jing Province (219 CE) and then outmaneuvered Liu Bei’s revenge army at Xiaoting (222 CE) using disciplined retreat and devastating fire attacks.',
    personality: 'Composed, scholarly, extraordinarily patient on campaign.',
    affiliations: [
      { startYear: 203, endYear: 245, factionId: 'wu', title: 'Grand Commander / Chancellor of Wu', status: 'active' },
      { startYear: 246, endYear: 280, factionId: 'wu', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 222, dateLabel: '222 CE', summary: 'Destroys Liu Bei’s camps along the Yangtze at Yiling.', evidence: 'documented', locationId: 'yiling', chapterId: 'ch08-three-emperors' },
    ],
    relationships: [
      { targetId: 'sun-quan', type: 'commander', label: 'Trusted defender of the western front', startYear: 219, endYear: 245 },
      { targetId: 'liu-bei', type: 'rival', label: 'Defeated at Xiaoting', startYear: 221, endYear: 222 },
    ],
  },
  {
    id: 'lu-su',
    name: { en: 'Lu Su', zh: '魯肅' },
    courtesyName: { en: 'Zijing', zh: '子敬' },
    primaryGroup: 'wu',
    lifespan: '172–217 CE',
    birthYear: 172,
    deathYear: 217,
    roleSummary: 'Statesman who championed the Sun-Liu alliance against Wei.',
    biography:
      'A wealthy landowner who became Zhou Yu’s successor, Lu Su consistently pushed for strategic cooperation with Liu Bei to preserve a balance of power against Cao Cao.',
    personality: 'Broad-minded, honorable, steadfast strategist.',
    affiliations: [
      { startYear: 200, endYear: 217, factionId: 'wu', title: 'Chief Commander of Wu', status: 'active' },
    ],
    milestones: [
      { year: 208, dateLabel: '208 CE', summary: 'Escorts Zhuge Liang to Wu to forge the Sun-Liu alliance.', evidence: 'documented', locationId: 'wuchang', chapterId: 'ch05-chibi' },
    ],
    relationships: [
      { targetId: 'zhuge-liang', type: 'ally', label: 'Diplomatic partner', startYear: 208, endYear: 217 },
      { targetId: 'sun-quan', type: 'commander', label: 'Chief strategist', startYear: 200, endYear: 217 },
    ],
  },
  {
    id: 'lu-meng',
    name: { en: 'Lu Meng', zh: '呂蒙' },
    courtesyName: { en: 'Ziming', zh: '子明' },
    primaryGroup: 'wu',
    lifespan: '178–219 CE',
    birthYear: 178,
    deathYear: 219,
    roleSummary: 'Commander who crossed the Yangtze in white merchant robes to seize Jing.',
    biography:
      'Transformed from a rough warrior into a widely read strategist at Sun Quan’s urging, Lu Meng executed the surprise river crossing of 219 CE that ended Guan Yu’s hold over Jing Province.',
    personality: 'Studious, disciplined, master of deception.',
    affiliations: [
      { startYear: 200, endYear: 219, factionId: 'wu', title: 'Governor of Nan Commandery', status: 'active' },
    ],
    milestones: [
      { year: 219, dateLabel: '219 CE', summary: 'Captures Jiangling via stealth river crossing.', evidence: 'documented', locationId: 'jiangling', chapterId: 'ch07-hanzhong-jing' },
    ],
    relationships: [
      { targetId: 'guan-yu', type: 'rival', label: 'Toppled Guan Yu in Jing Province', startYear: 219, endYear: 219 },
    ],
  },
  {
    id: 'gan-ning',
    name: { en: 'Gan Ning', zh: '甘寧' },
    courtesyName: { en: 'Xingba', zh: '興霸' },
    primaryGroup: 'wu',
    lifespan: 'd. c. 220 CE',
    deathYear: 220,
    roleSummary: 'Daring naval vanguard commander guarding Eastern Wu’s river frontier.',
    biography:
      'A former pirate turned elite Wu captain, Gan Ning led the famed night raid of 100 men against Cao Cao’s camp at Ruxu.',
    personality: 'Audacious, extravagant, fiercely brave.',
    affiliations: [
      { startYear: 208, endYear: 220, factionId: 'wu', title: 'General Who Breaks the Vanguard', status: 'active' },
    ],
    milestones: [
      { year: 213, dateLabel: '213 CE', summary: 'Leads 100 riders through Cao Cao’s camp at Ruxu.', evidence: 'documented' },
    ],
    relationships: [
      { targetId: 'sun-quan', type: 'commander', label: 'Trusted naval vanguard', startYear: 208, endYear: 220 },
    ],
  },

  // === LATE HAN & EARLY WARLORDS (AMBER) ===
  {
    id: 'zhang-jue',
    name: { en: 'Zhang Jue', zh: '張角' },
    primaryGroup: 'han',
    lifespan: 'd. 184 CE',
    deathYear: 184,
    roleSummary: 'Leader of the Yellow Turban Rebellion that shattered Han stability.',
    biography:
      'Founder of the Way of Great Peace (Taiping Dao), Zhang Jue mobilized hundreds of thousands across eight provinces in 184 CE with the chant “The Azure Sky is already dead; the Yellow Sky shall soon rise.”',
    personality: 'Charismatic healer, millenarian rebel leader.',
    affiliations: [
      { startYear: 184, endYear: 184, factionId: 'han', subFaction: { en: 'Yellow Turbans', zh: '黃巾軍' }, title: 'General of Heaven', status: 'active' },
      { startYear: 185, endYear: 280, factionId: 'han', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 184, dateLabel: '184 CE', summary: 'Launches coordinated uprisings across northern and central China.', evidence: 'documented', locationId: 'julu', chapterId: 'ch01-yellow-turbans' },
    ],
    relationships: [],
  },
  {
    id: 'dong-zhuo',
    name: { en: 'Dong Zhuo', zh: '董卓' },
    courtesyName: { en: 'Zhongying', zh: '仲穎' },
    primaryGroup: 'han',
    lifespan: 'd. 192 CE',
    deathYear: 192,
    roleSummary: 'Western warlord who seized Luoyang and sparked the Coalition.',
    biography:
      'Called in during the 189 CE palace coup, Dong Zhuo deposed Emperor Shao, installed the boy Emperor Xian, burned Luoyang to relocate the court to Chang’an, and was assassinated by Lu Bu in 192 CE.',
    personality: 'Brutal, volatile, contemptuous of court ritual.',
    affiliations: [
      { startYear: 184, endYear: 192, factionId: 'han', subFaction: { en: 'Dong Zhuo Regime', zh: '董卓政權' }, title: 'Grand Master / Imperial Regent', status: 'active' },
      { startYear: 193, endYear: 280, factionId: 'han', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 189, dateLabel: '189 CE', summary: 'Marches Liangzhou armies into Luoyang and takes the court.', evidence: 'documented', locationId: 'luoyang', chapterId: 'ch02-dong-zhuo' },
      { year: 190, dateLabel: '190 CE', summary: 'Burns Luoyang and drags the imperial court west to Chang’an.', evidence: 'documented', locationId: 'changan', chapterId: 'ch02-dong-zhuo' },
    ],
    relationships: [
      { targetId: 'lu-bu', type: 'betrayal', label: 'Adopted son turned assassin', startYear: 189, endYear: 192 },
    ],
  },
  {
    id: 'lu-bu',
    name: { en: 'Lu Bu', zh: '呂布' },
    courtesyName: { en: 'Fengxian', zh: '奉先' },
    primaryGroup: 'han',
    lifespan: 'd. 199 CE',
    deathYear: 199,
    roleSummary: 'Peerless warrior and capricious warlord executed at Xiapi.',
    biography:
      'Unmatched in mounted archery and close combat, Lu Bu betrayed both Ding Yuan and Dong Zhuo before carving out a fleeting realm in Xu Province until Cao Cao flooded and captured Xiapi.',
    personality: 'Fierce warrior, impulsive, unreliable in alliances.',
    notablePossessions: ['Red Hare steed', 'Sky Piercer halberd (literary)'],
    affiliations: [
      { startYear: 189, endYear: 192, factionId: 'han', subFaction: { en: 'Dong Zhuo / Chang’an', zh: '董卓 / 長安' }, title: 'General of the Household', status: 'active' },
      { startYear: 194, endYear: 198, factionId: 'han', subFaction: { en: 'Lu Bu Warlord', zh: '呂布軍' }, title: 'Lord of Xu Province', status: 'active' },
      { startYear: 199, endYear: 280, factionId: 'han', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 190, dateLabel: '190 CE', summary: 'Fights the Coalition vanguard before Hulao Pass.', evidence: 'literary', locationId: 'hulao-pass', chapterId: 'ch02-dong-zhuo' },
      { year: 198, dateLabel: '198 CE', summary: 'Defeated and executed by Cao Cao at Xiapi.', evidence: 'documented', locationId: 'xiapi', chapterId: 'ch05-fall-of-lu-bu' },
    ],
    relationships: [
      { targetId: 'dong-zhuo', type: 'betrayal', label: 'Assassinated his adoptive father', startYear: 189, endYear: 192 },
      { targetId: 'zhang-liao', type: 'commander', label: 'Subordinate commander at Xiapi', startYear: 196, endYear: 198 },
    ],
  },
  {
    id: 'yuan-shao',
    name: { en: 'Yuan Shao', zh: '袁紹' },
    courtesyName: { en: 'Benchu', zh: '本初' },
    primaryGroup: 'han',
    lifespan: 'd. 202 CE',
    deathYear: 202,
    roleSummary: 'Northern hegemon defeated by Cao Cao at Guandu (200 CE).',
    biography:
      'Born to the illustrious Yuan clan of four generations of highest ministers, Yuan Shao led the Anti-Dong Zhuo Coalition, unified the four northern provinces north of the Yellow River, and marched over 100,000 troops south in 200 CE—only to suffer a catastrophic collapse when Cao Cao burned his depot at Wuchao.',
    personality: 'Imposing, aristocratic, outwardly generous yet indecisive in crisis.',
    affiliations: [
      { startYear: 189, endYear: 202, factionId: 'han', subFaction: { en: 'Yuan Shao (Northern Coalition)', zh: '袁紹集團' }, title: 'General-in-Chief / Lord of Four Provinces', status: 'active' },
      { startYear: 203, endYear: 280, factionId: 'han', title: 'Deceased', status: 'deceased' },
    ],
    milestones: [
      { year: 190, dateLabel: '190 CE', summary: 'Commands the Anti-Dong Zhuo Coalition.', evidence: 'documented', locationId: 'hulao-pass', chapterId: 'ch02-dong-zhuo' },
      { year: 199, dateLabel: '199 CE', summary: 'Absorbs Gongsun Zan to dominate all lands north of the Yellow River.', evidence: 'documented', locationId: 'ye', chapterId: 'ch05-fall-of-lu-bu' },
      { year: 200, dateLabel: '200 CE', summary: 'Suffers decisive defeat at Guandu after Wuchao is burned.', evidence: 'documented', locationId: 'guandu', chapterId: 'ch04-guandu' },
    ],
    relationships: [
      { targetId: 'cao-cao', type: 'rival', label: 'Former ally turned Guandu rival', startYear: 190, endYear: 202 },
      { targetId: 'liu-bei', type: 'ally', label: 'Sheltered Liu Bei during 200 CE', startYear: 200, endYear: 200 },
    ],
  },
];

export const CHARACTERS_BY_ID: Record<string, HistoricalCharacter> = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c])
);
