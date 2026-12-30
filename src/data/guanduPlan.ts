import script from '../../docs/guandu-stage-a.json';

export const ids=['guandu-court','guandu-north','guandu-east','guandu-m1','guandu-m2','guandu-m2b-yanjin','guandu-return','guandu-m3','guandu-m3b-xuyou','guandu-m4','guandu-m4b-defection','guandu-m5'];
const titles=['天子何往','河北之主','曹操東征','白馬之圍','白馬報恩','延津追擊','關羽留書','官渡相持','許攸夜奔','奇襲烏巢','張郃的兩難','袁營書信'];
const labels=[
'Ruins of Luoyang|A proposal at Ye|Who commands whom?|The court moves to Xu|Cao Cao refuses',
'Yijing falls|Four provinces|Tian Feng’s strategy|A southern campaign|Fortifying Guandu',
'Liu Bei rebels|Two fronts|Cao Cao marches east|A missed opportunity|Friends divided',
'The north bank|Yan Liang crosses|Liu Yan holds|A dangerous approach|Xun You’s detour',
'The feint at Yanjin|The race east|Guan Yu’s promise|Zhang Liao speaks|Yan Liang falls',
'The main crossing|Liu Bei pursues|Unsaddle|The bait|Wen Chou falls',
'On opposing sides|The reward|A farewell letter|No pursuit|Reunited',
'Back to Guandu|The towers|Underground|Ju Shou counsels patience|A letter to Xun Yu',
'The convoy arrives|An unguarded approach|Xu You crosses the lines|An old friend|One month of grain',
'A divided council|Cao Hong takes command|The night march|At dawn|News reaches Yuan Shao',
'Save the grain|Guo Tu’s alternative|Two attacks|Wuchao burns|The surrender',
'Flight north|Ju Shou left behind|The captured camp|The letters burn|The north remains divided'];
const chinese=[
'洛陽殘破，漢獻帝回到故都，朝廷急需糧食與護衛。|袁紹麾下有人主張迎天子到河北的鄴城。|若天子所命與袁紹心意相違，誰能做主？|袁紹未迎天子。曹操迎奉獻帝，遷都於許。|袁紹請求遷都近鄴，曹操拒絕。如今他能奉天子之名發令。',
'袁紹在易京擊敗宿敵公孫瓚。|袁紹坐擁四州，南下通往許都的路上只剩曹操。|田豐主張分兵襲擾黃河南岸，讓曹操疲於奔命。|袁紹要一戰定勝負，集兵南下。|曹操在許都門戶官渡築壘，東方卻起了戰事。',
'劉備反曹，控制徐州，袁紹派騎兵相助。|曹操若東征，誰來阻擋袁紹攻向許都？|曹操親率大軍東進。田豐催袁紹趁機出兵。|袁紹以兒子生病為由拒絕。曹操已擊敗劉備。|袁紹迎接劉備。劉備的親信關羽卻落入曹操手中。',
'袁紹率主力抵達黃河北岸的黎陽，對岸便是白馬。|顏良率先鋒渡河，袁紹與主力留在黎陽。|劉延堅守白馬，為曹操爭取時間。|荀攸指出，若直奔白馬，袁紹就能渡河增援。|荀攸建議繞道佯渡，威脅袁紹後方。',
'曹操在白馬以西的延津佯渡，袁紹分兵西援。|曹操沿南岸急行東進，關羽和張遼打頭陣。|關羽向張遼表明，報答曹操之後就要回到劉備身邊。|張遼雖擔心好友安危，仍據實相告。曹操讚賞關羽的忠義。|關羽望見顏良麾蓋，策馬斬殺顏良。白馬解圍，恩情已報。',
'曹操護送白馬百姓西撤。此時袁紹才率主力渡河追擊。|文醜與劉備率數千騎追來。劉備追的正是當初擊敗他的人。|延津以南，曹軍不足六百騎，曹操卻命眾人解鞍。|白馬輜重出現在坡下，諸將想退，荀攸卻要留下誘餌。|追兵分頭搶車。曹操下令上馬衝鋒，文醜戰死。',
'劉備在延津脫險，他的舊部關羽卻剛為曹操解了白馬之圍。|白馬戰後曹操封賞關羽，明知他已向張遼表明去意。|關羽封存賞賜，留書辭曹，動身去尋劉備。|左右請追，曹操制止。關羽也有自己效忠的主公。|關羽回到投靠袁紹的劉備身邊。曹操失去了白馬功臣。',
'袁紹雖折兩將，主力仍在。曹操退守官渡，護衛許都。|袁軍築櫓射箭，曹軍以發石車擊毀高櫓。|守軍挖長塹攔截地道，營中軍糧日少。|沮授勸袁紹持久相待。曹操已在考慮撤退。|曹操致書許都荀彧，荀彧勸他堅守，以免袁紹乘勢追擊。',
'淳于瓊等五將押糧抵達袁營以北的烏巢。|沮授請派兵外圍防衛，袁紹不允。|許攸曾建議直取許都，未獲採納，如今穿過戰線去見故人。|曹操跣足相迎。許攸問軍糧能撐多久，曹操說一年。|許攸追問，曹操才承認只剩一個月。許攸獻策燒糧。',
'許攸可信嗎？荀攸與賈詡勸曹操趁糧車未動立即出擊。|曹操親率步騎五千，留曹洪守官渡。|將士抱薪，打著袁軍旗號連夜行軍。|天明淳于瓊見來兵少，出營迎戰，被曹操逼回營內。|袁紹得報，烏巢受襲，官渡只留曹洪守備。',
'張郃主張重兵救糧，官渡城防堅固，難以攻破。|郭圖主張攻官渡，迫使曹操回援。|袁紹只派騎兵救糧，命張郃、高覽進攻官渡。|援騎逼近，曹操拒絕分兵，攻破烏巢，焚毀糧草。|曹洪守住官渡。糧草已失，攻勢受阻，張郃高覽降曹。',
'袁軍潰敗，袁紹與袁譚渡河北逃。|沮授落入曹軍之手，後因設法回到袁氏身邊而被殺。|曹操在袁營發現許都和自己軍中寄來的信件。|袁紹勢盛時，曹操自己也難保性命。他下令焚信。|許都暫安。袁紹仍據河北，直到他在二〇二年去世後，曹操才陸續擊敗其子。'];
export const plan=script.moments.map((m,i)=>({...m,id:ids[i],zh:titles[i],steps:m.steps.map((s,j)=>({...s,label:labels[i].split('|')[j],zh:chinese[i].split('|')[j]}))}));
// Existing art and effects use the original tactical cue numbers.
export const cues=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,3,4,6,3,3,7,8,9,9,10,11,-1,-1,-1,-1,-1,12,13,14,14,14,15,16,17,18,19,19,20,21,21,21,21,21,22,23,26,29,28,30,31,31];
