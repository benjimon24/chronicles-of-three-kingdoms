import script from '../../docs/guandu-stage-a.json';

export const ids=['guandu-court','guandu-north','guandu-east','guandu-m1','guandu-m2','guandu-m2b-yanjin','guandu-return','guandu-m3','guandu-m3b-xuyou','guandu-m4','guandu-m4b-defection','guandu-m5'];
const titles=['天子何往','河北之主','曹操東征','白馬之圍','白馬報恩','延津追擊','關羽留書','官渡相持','許攸夜奔','奇襲烏巢','張郃的兩難','袁營書信'];
const labels=[
'Ruins of Luoyang|A proposal at Ye|Who commands whom?|The court moves to Xu|Cao Cao refuses',
'Yijing falls|Four provinces|Tian Feng’s strategy|A southern campaign|Fortifying Guandu',
'Liu Bei turns on Cao Cao|Two fronts|Cao Cao marches east|A missed opportunity|Friends divided',
'Tian Feng in chains|Yan Liang crosses|Liu Yan holds|Xun You’s trick|The feint at Yanjin',
'The captured general|Guan Yu’s promise|Zhang Liao tells Cao Cao|The race to Baima|Guan Yu kills Yan Liang',
'The main crossing|Liu Bei pursues|Unsaddle|The bait|Wen Chou is cut down',
'Back to Guandu|The reward|A farewell letter|No pursuit|Reunited',
'Ju Shou says wait|Yuan Shao attacks|The towers|Underground|A letter from Xun Yu',
'The convoy arrives|An unguarded approach|Xu You crosses the lines|An old friend|One month of grain',
'A divided council|Cao Hong takes command|The night march|At dawn|News reaches Yuan Shao',
'Save the grain|Guo Tu’s alternative|Two attacks|Wuchao burns|The surrender',
'Flight north|Ju Shou left behind|The captured camp|The letters burn|The north remains divided'];
const chinese=[
'洛陽殘破，漢獻帝回到故都，朝廷急需糧食與護衛。|袁紹麾下有人主張迎天子到河北的鄴城。|若天子所命與袁紹心意相違，誰能做主？|袁紹未迎天子。曹操迎奉獻帝，遷都於許。|袁紹請求遷都近鄴，曹操拒絕。如今他能奉天子之名發令。',
'袁紹在易京擊敗宿敵公孫瓚。|袁紹坐擁四州，南下通往許都的路上只剩曹操。|田豐主張分兵襲擾黃河南岸，讓曹操疲於奔命。|袁紹要一戰定勝負，挑選精兵十萬，準備進攻許都。|曹操在許都門戶官渡築壘，東方卻起了戰事。',
'劉備原依附曹操，如今反目，奪取徐州。袁紹派騎兵相助。|曹操若東征，誰來阻擋袁紹攻向許都？|曹操親率大軍東進。田豐催袁紹趁機出兵。|袁紹以兒子生病為由拒絕。曹操已擊敗劉備。|袁紹迎接劉備。劉備的親信關羽卻落入曹操手中。',
'田豐苦諫，勸袁紹勿孤注一擲。袁紹將他上枷下獄，隨即出兵。|袁紹駐軍黎陽，派大將顏良渡河進攻白馬。|劉延堅守白馬，為曹操爭取時間。|曹操兵少。荀攸獻計：在延津佯裝渡河，袁紹必定分兵。|曹操進軍延津，佯裝渡河。袁紹中計，分兵西援。',
'曹操軍中有一員降將，正是關羽。曹操厚待他，卻看出他無意久留。|張遼曾探問關羽心意。關羽說，必先立功報答曹操，再回到劉備身邊。|張遼擔心曹操會殺關羽，仍據實相告。曹操稱讚關羽是天下義士。|曹操突然轉向東方，急行奔襲白馬，由張遼與關羽打頭陣。|關羽望見顏良麾蓋，策馬衝入敵陣，刺死顏良，斬下首級。白馬解圍。',
'曹操護送白馬百姓西撤。此時袁紹才率主力渡河追擊。|文醜與劉備率數千騎追來。劉備追的正是當初擊敗他的人。|延津以南，曹軍不足六百騎，曹操卻命眾人解鞍。|白馬輜重出現在坡下，諸將想退，荀攸卻要留下誘餌。|追兵分頭搶車。曹操下令上馬衝鋒，曹軍斬殺文醜。',
'曹操退守官渡。袁紹連折兩將，仍緊隨其後，進駐陽武。|關羽已報了恩。曹操厚加賞賜，心知這些留不住他。|關羽封存所有賞賜，留書辭曹，策馬而去。|左右請追關羽，曹操說：「彼各為其主，勿追也。」|關羽在袁紹軍中找到劉備。曹操失去了白馬功臣。',
'沮授勸袁紹：曹軍缺糧，利在速戰，我軍只需持久相待。|袁紹不聽，八月進逼官渡。曹操出營交戰失利，退回營中堅守。|袁軍自高櫓上箭如雨下，曹軍以發石車將高櫓擊毀。|袁軍挖地道攻營，曹軍掘長塹攔截，營中軍糧卻日漸耗盡。|曹操想退兵。荀彧自許都回信，勸他堅守，先退者必失勢。',
'淳于瓊等五將押糧抵達袁營以北的烏巢。|沮授請派兵外圍防衛，袁紹不允。|許攸曾建議直取許都，未獲採納，如今穿過戰線去見故人。|曹操跣足相迎。許攸問軍糧能撐多久，曹操說一年。|許攸追問，曹操才承認只剩一個月。許攸獻策燒糧。',
'許攸可信嗎？荀攸與賈詡勸曹操趁糧車未動立即出擊。|曹操親率步騎五千，留曹洪守官渡。|將士抱薪，打著袁軍旗號連夜行軍。|天明淳于瓊見來兵少，出營迎戰，被曹操逼回營內。|袁紹得報，烏巢受襲，官渡只留曹洪守備。',
'張郃主張重兵救糧，官渡城防堅固，難以攻破。|郭圖主張攻官渡，迫使曹操回援。|袁紹只派騎兵救糧，命張郃、高覽進攻官渡。|援騎逼近背後，曹操仍強攻烏巢，斬殺淳于瓊，燒毀糧草。|曹洪守住官渡。糧草已失，攻勢受阻，張郃高覽降曹。',
'袁軍潰敗，袁紹與袁譚渡河北逃。|沮授落入曹軍之手，後因設法回到袁氏身邊而被殺。|曹操在袁營發現許都和自己軍中寄來的信件。|袁紹勢盛時，曹操自己也難保性命。他下令焚信。|許都暫安。袁紹仍據河北，直到他在二〇二年去世後，曹操才陸續擊敗其子。'];
export const plan=script.moments.map((m,i)=>({...m,id:ids[i],zh:titles[i],steps:m.steps.map((s,j)=>({...s,label:labels[i].split('|')[j],zh:chinese[i].split('|')[j]}))}));
// Existing art and effects use the original tactical cue numbers.
export const cues=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,3,3,3,6,7,8,9,9,10,11,12,12,12,12,12,14,13,13,14,14,15,16,17,18,19,19,20,21,21,21,21,21,22,23,26,29,28,30,31,31];
