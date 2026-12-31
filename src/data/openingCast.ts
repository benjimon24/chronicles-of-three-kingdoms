import {officerNames} from './expandedCast';
const court = [
  ["Emperor Ling","漢靈帝","His death left two sons and a divided court.","駕崩後留下兩位皇子，朝廷陷入繼位之爭。"],
  ["Empress He","何皇后","Mother of Liu Bian. As regent she resisted her brother He Jin’s call to purge the eunuchs.","劉辯之母，臨朝後反對兄長何進盡誅宦官。"],
  ["Empress Dowager Dong","董太后","Emperor Ling’s mother raised his younger son Liu Xie.","漢靈帝之母，撫養皇子劉協。"],
  ["Consort Wang","王美人","Liu Xie’s mother died while he was still an infant.","劉協生母，在兒子襁褓時去世。"],
  ["Liu Bian","劉辯","Emperor Shao succeeded his father before Dong Zhuo forced him off the throne.","漢少帝，繼承父位後遭董卓廢黜。"],
  ["Liu Xie","劉協","The Prince of Chenliu became Emperor Xian when Dong Zhuo deposed his elder brother.","陳留王，董卓廢其兄後擁立為漢獻帝。"],
  ["He Miao","何苗","He Jin’s brother argued against a purge of the palace eunuchs.","何進之弟，反對盡誅宦官。"],
  ["Dong Chong","董重","A general of the dowager’s clan caught in the struggle with the He family.","董太后一族的將領，捲入與何氏的權力之爭。"],
  ["Jian Shuo","蹇碩","A palace commander who tried to put Liu Xie on the throne.","掌管禁軍的宦官，企圖擁立劉協。"],
  ["Zhang Rang","張讓","A leading eunuch who fled the capital with the young emperor and his brother.","宦官首領之一，挾少帝與陳留王逃出京城。"],
  ["Zhao Zhong","趙忠","A powerful eunuch under Emperor Ling and a target of He Jin’s faction.","靈帝朝權宦，何進一派欲除之。"],
  ["Duan Gui","段珪","A eunuch who fled the palace with Zhang Rang and the two princes.","隨張讓挾少帝與陳留王出逃的宦官。"],
  ["Yuan Wei","袁隗","The grand tutor shared responsibility for government with He Jin.","太傅，與何進同錄尚書事。"],
  ["Chen Lin","陳琳","He Jin’s secretary warned him against bringing outside armies into the capital.","何進主簿，勸阻何進召外兵入京。"],
  ["Lu Zhi","盧植","A scholar and general who besieged Zhang Jue and later opposed the change of emperor.","儒將，曾圍攻張角，後反對董卓廢帝。"],
  ["Wang Yun","王允","A Han minister who later worked with Lu Bu to kill Dong Zhuo.","漢臣，後與呂布合謀誅殺董卓。"]
];

const rebellion = [
  ["Zhang Bao","張寶","Zhang Jue’s brother, the General of Earth, fought at Xiaquyang.","張角之弟，號地公將軍，戰於下曲陽。"],
  ["Zhang Liang","張梁","Zhang Jue’s brother, the General of Men, defended Guangzong.","張角之弟，號人公將軍，守廣宗。"],
  ["Ma Yuanyi","馬元義","Organized support for the uprising and sought allies inside the palace.","籌備起事，聯絡宮中內應。"],
  ["Tang Zhou","唐周","A disciple who exposed the plot before the planned uprising.","起事前向朝廷告密的太平道弟子。"],
  ["Bo Cai","波才","His rebels surrounded Huangfu Song at Changshe.","率黃巾軍在長社包圍皇甫嵩。"],
  ["Peng Tuo","彭脫","Led Yellow Turban forces in Runan.","汝南黃巾軍首領。"],
  ["Zhang Mancheng","張曼成","Led the uprising in Nanyang and killed the commandery administrator.","南陽黃巾首領，起兵殺太守。"],
  ["Zhao Hong","趙弘","Succeeded Zhang Mancheng and occupied Wan.","繼張曼成領軍，據守宛城。"],
  ["Han Zhong","韓忠","Took command at Wan after Zhao Hong fell.","趙弘戰死後接掌宛城黃巾軍。"],
  ["Sun Xia","孫夏","Led the last resistance at Wan after Han Zhong’s death.","韓忠死後率餘眾守宛城。"],
  ["Zhang Niujiao","張牛角","A rebel leader in the mountain uprisings that followed the first revolt.","黃巾起事後山區民變的首領之一。"],
  ["Zhang Yan","張燕","Succeeded Zhang Niujiao and led the Black Mountain forces.","繼張牛角統領部眾，成為黑山軍首領。"],
  ["Zhu Jun","朱儁","Han general who fought at Changshe and commanded the siege of Wan.","漢將，戰於長社，後領兵圍宛。"],
  ["Qin Jie","秦頡","The new administrator of Nanyang defeated Zhang Mancheng.","新任南陽太守，擊殺張曼成。"],
  ["Xu Qiu","徐璆","Inspector of Jing Province who joined Zhu Jun at Wan.","荊州刺史，與朱儁合兵攻宛。"],
  ["Fu Xie","傅燮","Fought the Yellow Turbans under Huangfu Song and urged action against court corruption.","隨皇甫嵩討黃巾，上書抨擊朝廷弊政。"]
];

const coalition = [
  ["Han Fu","韓馥","Governor of Ji Province whose grain helped sustain the coalition.","冀州牧，供應聯軍糧草。"],
  ["Kong Zhou","孔伷","Inspector of Yu Province who joined the rising against Dong Zhuo.","豫州刺史，起兵討董卓。"],
  ["Wang Kuang","王匡","Administrator of Henei who faced Dong Zhuo’s army north of the Yellow River.","河內太守，在黃河北岸迎戰董卓軍。"],
  ["Liu Dai","劉岱","Inspector of Yan Province and a coalition leader who turned on Qiao Mao.","兗州刺史，討董期間與橋瑁反目。"],
  ["Zhang Miao","張邈","Administrator of Chenliu who sent Wei Zi to fight alongside Cao Cao.","陳留太守，派衛茲隨曹操出戰。"],
  ["Qiao Mao","橋瑁","Administrator of Dong Commandery who called on regional leaders to raise armies.","東郡太守，號召各地起兵。"],
  ["Yuan Yi","袁遺","Administrator of Shanyang who joined the coalition.","山陽太守，參與討董聯軍。"],
  ["Bao Xin","鮑信","Raised troops with his brother Bao Tao to support Cao Cao.","與弟鮑韜起兵響應曹操。"],
  ["Zhang Chao","張超","Administrator of Guangling and brother of Zhang Miao.","廣陵太守，張邈之弟。"],
  ["Zhang Yang","張楊","Raised troops in Shangdang and joined Yuan Shao in Henei.","於上黨募兵，後在河內與袁紹會合。"],
  ["Wei Zi","衛茲","A backer of Cao Cao’s army who died in the fighting at Xingyang.","資助曹操起兵，戰死於滎陽。"],
  ["Bao Tao","鮑韜","Bao Xin’s younger brother fell at the Bian River.","鮑信之弟，戰死於汴水。"],
  ["Zu Mao","祖茂","Wore Sun Jian’s red headcloth to draw pursuing riders away.","戴上孫堅的赤幘，引開追兵。"],
  ["Cheng Pu","程普","Served under Sun Jian against both the Yellow Turbans and Dong Zhuo.","隨孫堅征黃巾、討董卓。"],
  ["Han Dang","韓當","An accomplished horseman and archer in Sun Jian’s army.","孫堅麾下擅長騎射的將領。"],
  ["Kong Rong","孔融","Administrator of Beihai. The novel counts him among the allied lords.","北海相，《三國演義》將他列入討董諸侯。"]
];

const capital = [
  ["Li Ru","李儒","A palace official sent to administer poison to the deposed Liu Bian.","奉命毒殺被廢的劉辯。"],
  ["Li Jue","李傕","Served under Niu Fu in Dong Zhuo’s western army.","董卓軍中牛輔的部將。"],
  ["Guo Si","郭汜","An officer under Niu Fu who later joined Li Jue in attacking Chang’an.","牛輔部將，後與李傕合攻長安。"],
  ["Zhang Ji","張濟","A western officer who campaigned alongside Li Jue and Guo Si.","與李傕、郭汜一同出征的西涼將領。"],
  ["Niu Fu","牛輔","Dong Zhuo’s son-in-law commanded troops at Shan.","董卓女婿，領兵駐陝。"],
  ["Xu Rong","徐榮","Dong Zhuo’s general who defeated Cao Cao near Xingyang.","董卓部將，在滎陽一帶擊敗曹操。"],
  ["Hu Zhen","胡軫","Commanded the force sent against Sun Jian at Yangren.","率軍往陽人迎擊孫堅。"],
  ["Hua Xiong","華雄","Fell to Sun Jian’s army at Yangren. The novel gives the victory to Guan Yu.","在陽人敗於孫堅軍而死，《三國演義》則寫作關羽斬華雄。"],
  ["Li Su","李肅","An officer who helped Lu Bu spring the ambush on Dong Zhuo.","協助呂布伏擊董卓的軍官。"],
  ["Ding Yuan","丁原","Commanded Lu Bu before Dong Zhuo persuaded him to change sides.","呂布原來的上司，董卓誘使呂布倒戈。"],
  ["Wu Fu","伍孚","A Han official who tried to stab Dong Zhuo at close quarters.","近身行刺董卓未遂的漢臣。"],
  ["Cai Yong","蔡邕","A scholar summoned by Dong Zhuo to serve at court.","受董卓徵召入朝的學者。"],
  ["Huang Wan","黃琬","A senior minister who opposed moving the capital west.","反對遷都長安的重臣。"],
  ["Xun Shuang","荀爽","A scholar who rose rapidly to high office under Dong Zhuo.","董卓掌權時迅速升至三公的儒者。"],
  ["Yang Biao","楊彪","Challenged Dong Zhuo’s plan to abandon Luoyang.","反對董卓放棄洛陽的朝臣。"],
  ["Diao Chan","貂蟬","In Romance of the Three Kingdoms, Wang Yun enlists her to turn Lu Bu against Dong Zhuo.","《三國演義》人物，受王允所託，離間呂布與董卓。"]
];
export const openingCast = [...court,...rebellion,...coalition,...capital];

function names(rows:string[][], others:string[]) {
  return new Set([...rows.map(row=>row[0]),...others]);
}

export const castGroups = [
  {en:'Yellow Turbans',zh:'黃巾之亂',members:names(rebellion,
    ['The Immortal of Nanhua','Yang Ci','Zhang Jun','Xu Shao','Zuo Feng','Yan Zhong','The inspector','Bu Ji','Guo Dian','Yan Zheng','Lü Qiang','Liu Tao','Zou Jing','Liu Yu','Gong Jing','Guan Hai','He Yi','Liu Pi','Huang Shao','He Man','Gong Du','Pei Yuanshao','Zhou Cang','Liao Hua','Cheng Yuanzhi','Deng Mao','Zhao Ci','Zhang Chun','Feng Xu','Xu Feng','Zhang Jue','He Jin','Emperor Ling','Huangfu Song','Lu Zhi','Dong Zhuo','Cao Cao','Liu Bei','Zhang Fei','Guan Yu','Sun Jian','Cheng Pu','Wang Yun'])},
  {en:'Imperial succession',zh:'漢室皇位之爭',members:names(court,
    ['Li Song','Pan Yin','Zheng Tai','Guo Sheng','Sun Zhang','Bi Lan','Xia Yun','Gao Wang','Zhang Gong','Han Kui','Song Dian','Feng Xu','Xu Feng','Feng Fang','Zhao Rong','Xia Mou','Wu Kuang','Min Gong','Empress Song','Bao Hong','Chunyu Qiong','He Jin','Yuan Shao','Yuan Shu','Dong Zhuo','Ding Yuan','Lu Bu','Cao Cao','Bao Xin'])},
  {en:'Dong Zhuo & the coalition',zh:'董卓與關東聯軍',members:names([...coalition,...capital],
    ['Lü Boshe','Yu She','Lü Gong','Zhao Jian','Pan Feng','An adviser to Yuan Shu','Dong Bai','Dong Min','Dong Huang','Fan Chou','Dong Zhuo','Lu Bu','Yuan Shao','Yuan Shu','Cao Cao','Cao Hong','Cao Ren','Xiahou Dun','Xiahou Yuan','Sun Jian','Huang Gai','Emperor Xian','Wang Yun','Yuan Wei','Gongsun Zan','Liu Bei','Guan Yu','Zhang Fei'])},
  {en:'Cao Cao’s Revenge',zh:'曹操復仇',members:new Set(['Cao Cao','Cao Song','Cao De','Tao Qian','Zhang Kai','Liu Bei','Guan Yu','Zhang Fei','Kong Rong','Taishi Ci','Taishi Ci’s mother','Guo Gong','Jin Yun','Tian','Liu Ye','Li Feng','Lu Bu','Zhang Miao','Chen Gong','Gao Shun','Xun Yu','Cheng Yu','Dian Wei','Xu Chu','Xiahou Dun','Cao Ren','Cao Hong','Mi Zhu','Guan Hai'])},
  {en:'Guandu',zh:'官渡',members:new Set(['Emperor Xian','Yuan Shao','Cao Cao','Gongsun Zan','Tian Feng','Ju Shou','Guo Tu','Xu You','Yan Liang','Wen Chou','Chunyu Qiong','Zhang He','Gao Lan','Liu Yan','Xun You','Xun Yu','Jia Xu','Cao Hong','Zhang Liao','Guan Yu','Liu Bei','Xu Huang','Guo Jia'])},
  {en:'Dynasty Warriors 9 · 94',zh:'真・三國無雙 8 · 94',members:new Set(officerNames.keys())}
];

export const romanceOnly = new Set(['Kong Rong','Gongsun Zan','Liu Bei','Guan Yu','Zhang Fei','Diao Chan']);
