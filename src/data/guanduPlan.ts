import script from '../../docs/guandu-stage-a.json';

// The battle itself. The opening and Guan Yu's ride are told from docs/scenarios/ch06-guandu/dossier.json.
export const ids=['guandu-m1','guandu-m2','guandu-m2b-yanjin','guandu-return','guandu-m3','guandu-m3b-xuyou','guandu-m4','guandu-m4b-defection','guandu-m5'];
const titles=['白馬之圍','白馬斬將','延津追擊','關羽留書','官渡相持','許攸夜奔','奇襲烏巢','張郃的兩難','袁營書信'];
const labels=[
'Yuan Shao jails Tian Feng|Yan Liang attacks Baima|Liu Yan holds Baima|Xun You sets a trap|Cao Cao feints at Yanjin|Cao Cao races to Baima|Yan Liang turns to fight',
'Guan Yu sizes up Yan Liang|Guan Yu charges alone|Guan Yu kills Yan Liang',
'Yuan Shao crosses the river|Liu Bei gives chase|Cao Cao unsaddles|Xun You sets the bait|Guan Yu kills Wen Chou',
'Cao Cao pulls back|Guan Yu’s debt is paid|Guan Yu rides away|Cao Cao lets Guan Yu go',
'Ju Shou says wait|Yuan Shao beats Cao Cao|Cao Cao smashes the towers|Yuan Shao digs tunnels|Xun Yu says hold on',
'Chunyu Qiong halts at Wuchao|Ju Shou warns of raiders|Xu You crosses the lines|Cao Cao greets Xu You|Xu You names the target',
'Xun You backs the raid|Cao Cao leads the raid|Cao Cao marches by night|Cao Cao attacks at dawn|Yuan Shao goes for the camp',
'Zhang He pleads for the grain|Guo Tu disagrees|Yuan Shao splits his force|Cao Cao burns Wuchao|Zhang He joins Cao Cao',
'Yuan Shao flees north|Cao Cao executes Ju Shou|Cao Cao finds letters|Cao Cao burns the letters'];
const labelsZh=[
'袁紹囚田豐|顏良攻白馬|劉延守白馬|荀攸獻計分兵|曹操佯渡延津|曹操馳援白馬|顏良回軍迎戰',
'關羽笑顏良|關羽單騎衝陣|關羽斬顏良',
'袁紹渡河追擊|文醜劉備追來|曹操解鞍放馬|荀攸以輜重為餌|關羽斬文醜',
'曹操退守官渡|關羽報恩已畢|關羽掛印封金|曹操不追關羽',
'沮授勸持久|袁紹擊敗曹操|曹操造霹靂車|袁紹掘地道|荀彧勸堅守',
'淳于瓊屯烏巢|沮授請防劫糧|許攸夜奔曹營|曹操跣足迎許攸|許攸獻計燒糧',
'荀攸賈詡勸出擊|曹操親征烏巢|曹操銜枚夜行|曹操破曉攻營|袁紹欲奪曹營',
'張郃請救烏巢|郭圖主張攻營|袁紹分兵兩路|曹操火燒烏巢|張郃投曹',
'袁紹渡河北逃|曹操殺沮授|曹操得密信|曹操焚信'];
const chinese=[
'田豐苦諫：「曹操已破劉備，許都不再空虛，不可決成敗於一戰。」袁紹大怒，將他上枷下獄，隨即出兵。|袁紹進駐黎陽，派大將顏良進攻白馬。謀士沮授勸阻：「顏良性狹，雖驍勇，不可獨任。」袁紹不聽。|東郡太守劉延死守白馬，從二月撐到四月，向曹操告急。援軍不到，城必失守。|曹操兵少。荀攸獻計：「在延津佯裝渡河，袁紹必定分兵。」|曹操進軍延津，佯裝渡河。袁紹中計，分兵西援。|袁紹分兵之後，曹操疾行東進，直奔白馬，關羽、張遼為先鋒。|曹軍離白馬只剩十餘里，顏良才得知。他大驚，放下圍城，前來迎戰。',
'曹操指出麾蓋下的顏良。關羽說：「吾觀顏良，如插標賣首耳！」|關羽單騎衝入顏良大軍。萬眾之中，河北軍如波開浪裂。|關羽刺顏良於馬下，斬其首級，提刀出陣，無人能擋。白馬解圍。',
'曹操護送白馬百姓與輜重沿河西撤。袁紹主力自黎陽渡河追擊。|文醜與劉備率五六千騎搶先追來。劉備追的，正是奪走他徐州的曹操。|延津以南，曹操身邊不足六百騎。敵騎越來越多，他卻下令解鞍放馬。|曹操把白馬輜重留在路上，諸將勸他退兵。荀攸說：「此所以餌敵，如何去之！」|文醜部下四散搶車。曹操下令：「可矣。」關羽趕上文醜，腦後一刀，將他斬於馬下。',
'曹操退守官渡。袁紹連折兩將，仍緊隨其後，進駐陽武。|關羽曾對張遼說：「吾終不留此。要必立效以報曹公，然後去耳。」如今連斬二將，恩情已報。|劉備的書信送到。關羽把曹操所賜金銀一一封存，將漢壽亭侯印懸於堂上，留書辭別，護送兩位嫂嫂去尋劉備。|曹操早知關羽會走。左右請追，曹操說：「彼各為其主，勿追也。」',
'謀士沮授勸袁紹：「南利在於急戰，北利在於緩搏。」曹軍缺糧，拖下去必敗。|袁紹不聽，八月進逼官渡。曹操出營交戰失利，退回營中堅守。|袁軍自高櫓射箭，曹營中人人蒙楯而行。曹操造發石車，擊毀高櫓，袁軍稱之為「霹靂車」。|袁軍挖地道攻營，曹軍掘長塹攔截，營中軍糧卻日漸耗盡。|曹操想退兵。荀彧自許都回信：「情見勢竭，必將有變，此用奇之時，不可失也。」先退者必失勢。',
'袁紹又運來大批軍糧，由大將淳于瓊領兵萬餘護送，屯於大營以北的烏巢。|沮授請袁紹另派一軍在外圍巡防，以防曹操劫糧。袁紹又一次不聽。|許攸勸袁紹輕騎奇襲許都，袁紹不聽。此時許攸家人又因犯法被捕，他一怒之下，連夜投奔故友曹操。|曹操來不及穿鞋，赤腳迎出，撫掌大笑：「吾事濟矣！」許攸問軍糧還有多少，曹操答：「可支一年。」|許攸說：「無是，更言之！」曹操只得承認：「其實可一月。」許攸獻計奇襲烏巢，燒盡糧草：「不過三日，袁氏自敗也。」',
'許攸可信嗎？荀攸與賈詡勸曹操趁糧車未動立即出擊。|曹操親率步騎五千，留曹洪守官渡。|將士抱薪，打著袁軍旗號連夜行軍。|天明淳于瓊見來兵少，出營迎戰，被曹操逼回營內。|袁紹得報，對長子袁譚說：「就彼攻瓊等，吾攻拔其營，彼固無所歸矣！」',
'張郃力主救糧：「曹公營固，攻之必不拔，若瓊等見禽，吾屬盡為虜矣。」|謀士郭圖主張攻官渡，迫使曹操回援。|袁紹只派騎兵救糧，命張郃、高覽進攻官渡。|袁軍援騎逼近。曹操怒喝：「賊在背後，乃白！」將士殊死奮戰，樂進力斬淳于瓊，烏巢糧草盡付一炬。|官渡久攻不下，郭圖反誣張郃：「郃快軍敗，出言不遜。」張郃又怒又懼，與高覽焚毀攻具，投降曹操。',
'袁軍潰敗。袁紹與長子袁譚只帶八百餘騎渡河北逃，輜重圖書全部丟棄。|沮授來不及渡河被擒，大呼：「授不降也，為軍所執耳！」曹操厚待他，他卻謀歸袁氏，終被殺。|曹操在袁營發現許都和自己軍中寄來的信件。|曹操下令全部燒掉：「當紹之強，孤亦不能自保，況他人乎？」'];
export const plan=script.moments.map((m,i)=>({...m,id:ids[i],zh:titles[i],steps:m.steps.map((s,j)=>({...s,label:labels[i].split('|')[j],labelZh:labelsZh[i].split('|')[j],zh:chinese[i].split('|')[j]}))}));
/**
 * Every battle scene has a fixed number that the terrain, supply lines, borders and sound are keyed to.
 * It is not its place in the film. 34 is unused, and scenes told from the dossier have none.
 */
export const FIRST_BEAT=15;
/** The number of each battle section's first scene. */
const starts=[15,22,25,30,35,40,45,50,55];
/** The number of a battle scene, or -1 for a scene told from the dossier. */
export const beatOf=(momentId:string,order=1)=>{const i=ids.indexOf(momentId);return i<0?-1:starts[i]+order-1};
// Existing art and effects use the original tactical cue numbers.
export const cues=[0,1,2,3,4,5,5,6,6,7,8,9,9,10,11,12,12,12,12,12,14,13,13,14,14,15,16,17,18,19,19,20,21,21,21,21,21,22,23,26,29,28,30,31,31];
