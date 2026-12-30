import script from '../../docs/guandu-stage-a.json';

export const ids=['guandu-court','guandu-north','guandu-east','guandu-m1','guandu-m2','guandu-m2b-yanjin','guandu-return','guandu-m3','guandu-m3b-xuyou','guandu-m4','guandu-m4b-defection','guandu-m5'];
const titles=['天子何往','河北之主','曹操東征','白馬之圍','白馬斬將','延津追擊','關羽留書','官渡相持','許攸夜奔','奇襲烏巢','張郃的兩難','袁營書信'];
const labels=[
'Emperor Xian comes home|Yuan Shao hears a proposal|Yuan Shao weighs the risk|Cao Cao takes in the emperor|Cao Cao refuses Yuan Shao',
'Yuan Shao takes Yijing|Yuan Shao rules the north|Tian Feng urges patience|Yuan Shao picks his army|Cao Cao fortifies Guandu',
'Liu Bei turns on Cao Cao|Cao Cao faces two enemies|Cao Cao marches east|Yuan Shao stays home|Cao Cao captures Guan Yu',
'Yuan Shao jails Tian Feng|Yan Liang attacks Baima|Liu Yan holds Baima|Xun You sets a trap|Cao Cao feints at Yanjin',
'Cao Cao races to Baima|Yan Liang turns to fight|Guan Yu sizes up Yan Liang|Guan Yu charges alone|Guan Yu kills Yan Liang',
'Yuan Shao crosses the river|Liu Bei gives chase|Cao Cao unsaddles|Xun You sets the bait|Guan Yu kills Wen Chou',
'Cao Cao pulls back|Guan Yu’s debt is paid|Guan Yu rides away|Cao Cao lets Guan Yu go|Guan Yu keeps his promise',
'Ju Shou says wait|Yuan Shao beats Cao Cao|Cao Cao smashes the towers|Yuan Shao digs tunnels|Xun Yu says hold on',
'Chunyu Qiong halts at Wuchao|Ju Shou warns of raiders|Xu You crosses the lines|Cao Cao greets Xu You|Xu You names the target',
'Xun You backs the raid|Cao Cao leads the raid|Cao Cao marches by night|Cao Cao attacks at dawn|Yuan Shao hears the news',
'Zhang He pleads for the grain|Guo Tu disagrees|Yuan Shao splits his force|Cao Cao burns Wuchao|Zhang He joins Cao Cao',
'Yuan Shao flees north|Cao Cao executes Ju Shou|Cao Cao finds letters|Cao Cao burns the letters|Yuan Shao keeps the north'];
const chinese=[
'洛陽殘破，漢獻帝回到故都，朝廷急需糧食與護衛。|袁紹麾下有人主張迎天子到河北的鄴城。|若天子所命與袁紹心意相違，誰能做主？|袁紹未迎天子。曹操迎奉獻帝，遷都於許。|袁紹請求遷都近鄴，曹操拒絕。如今他能奉天子之名發令。',
'袁紹在易京擊敗宿敵公孫瓚。|袁紹坐擁四州，南下通往許都的路上只剩曹操。|田豐主張分兵襲擾黃河南岸，讓曹操疲於奔命。|袁紹要一戰定勝負，挑選精兵十萬，準備進攻許都。|曹操在許都門戶官渡築壘，東方卻起了戰事。',
'劉備原依附曹操，如今反目，奪取徐州。袁紹派騎兵相助。|曹操若東征，誰來阻擋袁紹攻向許都？|曹操親率大軍東進。田豐催袁紹趁機出兵。|袁紹以兒子生病為由拒絕。曹操已擊敗劉備。|袁紹迎接劉備。劉備的親信關羽卻落入曹操手中。',
'田豐苦諫，勸袁紹勿孤注一擲。袁紹將他上枷下獄，隨即出兵。|袁紹駐軍黎陽，派大將顏良渡河進攻白馬。|劉延堅守白馬，為曹操爭取時間。|曹操兵少。荀攸獻計：在延津佯裝渡河，袁紹必定分兵。|曹操進軍延津，佯裝渡河。袁紹中計，分兵西援。',
'袁紹分兵之後，曹操疾行東進，直奔白馬，關羽、張遼為先鋒。|曹軍離白馬只剩十餘里，顏良才得知。他大驚，放下圍城，前來迎戰。|曹操指出麾蓋下的顏良。關羽說：「吾觀顏良，如插標賣首耳！」|關羽單騎衝入顏良大軍。萬眾之中，河北軍如波開浪裂。|關羽刺顏良於馬下，斬其首級，提刀出陣，無人能擋。白馬解圍。',
'曹操護送白馬百姓與輜重沿河西撤。袁紹主力自黎陽渡河追擊。|文醜與劉備率數千騎追來。劉備追的正是當初擊敗他的人。|延津以南，曹軍不足六百騎，曹操卻命眾人解鞍。|曹操把白馬輜重留在路上，諸將勸他退兵。荀攸說：「此所以餌敵，如何去之！」|文醜部下四散搶車。曹操下令：「可矣。」關羽趕上文醜，腦後一刀，將他斬於馬下。',
'曹操退守官渡。袁紹連折兩將，仍緊隨其後，進駐陽武。|關羽曾對張遼說，必先報答曹公，再回劉備身邊。如今恩情已報。|關羽封存曹操所有賞賜，留書辭別，策馬去尋劉備。|曹操早知關羽會走。左右請追，曹操說：「彼各為其主，勿追也。」|關羽信守承諾，在袁紹軍中回到劉備身邊。',
'沮授勸袁紹：曹軍缺糧，利在速戰，我軍只需持久相待。|袁紹不聽，八月進逼官渡。曹操出營交戰失利，退回營中堅守。|袁軍自高櫓上箭如雨下，曹軍以發石車將高櫓擊毀。|袁軍挖地道攻營，曹軍掘長塹攔截，營中軍糧卻日漸耗盡。|曹操想退兵。荀彧自許都回信，勸他堅守，先退者必失勢。',
'淳于瓊等五將押糧抵達袁營以北的烏巢。|沮授請派兵外圍防衛，袁紹不允。|許攸曾建議直取許都，未獲採納，如今穿過戰線去見故人。|曹操跣足相迎。許攸問軍糧能撐多久，曹操說一年。|許攸追問，曹操才承認只剩一個月。許攸獻策燒糧。',
'許攸可信嗎？荀攸與賈詡勸曹操趁糧車未動立即出擊。|曹操親率步騎五千，留曹洪守官渡。|將士抱薪，打著袁軍旗號連夜行軍。|天明淳于瓊見來兵少，出營迎戰，被曹操逼回營內。|袁紹得報，烏巢受襲，官渡只留曹洪守備。',
'張郃主張重兵救糧，官渡城防堅固，難以攻破。|郭圖主張攻官渡，迫使曹操回援。|袁紹只派騎兵救糧，命張郃、高覽進攻官渡。|袁軍援騎逼近。曹操怒喝：「賊在背後，乃白！」隨即攻破烏巢，斬淳于瓊，燒毀糧草。|曹洪守住官渡。糧草已失，攻勢受阻，張郃高覽降曹。',
'袁軍潰敗，袁紹與袁譚渡河北逃。|沮授落入曹軍之手，後因設法回到袁氏身邊而被殺。|曹操在袁營發現許都和自己軍中寄來的信件。|袁紹勢盛時，曹操自己也難保性命。他下令焚信。|許都暫安。袁紹仍據河北，直到他在二〇二年去世後，曹操才陸續擊敗其子。'];
export const plan=script.moments.map((m,i)=>({...m,id:ids[i],zh:titles[i],steps:m.steps.map((s,j)=>({...s,label:labels[i].split('|')[j],zh:chinese[i].split('|')[j]}))}));
// Existing art and effects use the original tactical cue numbers.
export const cues=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,5,6,6,7,8,9,9,10,11,12,12,12,12,12,14,13,13,14,14,15,16,17,18,19,19,20,21,21,21,21,21,22,23,26,29,28,30,31,31];
