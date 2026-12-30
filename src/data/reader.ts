import {createContext, useContext} from 'react';
import {plan,cues,ids,beatOf,FIRST_BEAT} from './guanduPlan';
import {sceneText,storyDatesZh} from './storyScenes';

export const Chinese = createContext(false);
export const useChinese = () => useContext(Chinese);
export function saved<T>(key:string, fallback:T):T {
  try {return JSON.parse(localStorage.getItem('atlas.'+key) ?? 'null') ?? fallback}
  catch {return fallback}
}
export function save(key:string,value:unknown) {
  try {localStorage.setItem('atlas.'+key,JSON.stringify(value))} catch { /* private browsing */ }
}
export function translated(moment:string,order:number) {
  const scene=sceneText(moment,order);
  if(scene)return [scene.label.zh,scene.caption.zh,scene.caption.zh] as const;
  const beat=plan.find(m=>m.id===moment)!.steps[order-1];
  return [beat.labelZh,beat.zh,beat.zh] as const;
}
export const sourceNotes = [
  ['渡河與圍城','Baima and the deployment at Liyang','二月，紹遣'],
  ['白馬解圍','The feint and relief of Baima','夏四月，公北救延'],
  ['延津之戰','Evacuation and pursuit at Yanjin','遂解白馬圍'],
  ['官渡相持','Siege works and grain shortages','紹連營稍前'],
  ['許攸來降','Xu You’s advice and the annotated account of his reception','紹謀臣許攸'],
  ['烏巢之戰','The grain convoy and the raid on Wuchao','使淳于瓊等五人'],
  ['張郃、高覽歸降','The surrender of Zhang He and Gao Lan','乃使張郃、高覽攻曹洪'],
  ['袁紹敗退','The rout and captured correspondence','公收紹書']
];
/** Passage links for a step, plus any listed Sanguozhi volumes they do not cover. */
export function citations(moment:string,order:number) {
  const at=beatOf(moment,order), beat=cues[at-FIRST_BEAT]+1;
  // The promise links to its own passage in Guan Yu's biography.
  const promise=at===31;
  // The duels appear in both the biography and the novel.
  const duel=[22,23,24].includes(at)?'yan':at===29?'wen':undefined;
  const passage=moment==='guandu-return'?2:at===40?5:at===18?1:Math.floor((beat-1)/4);
  const annals=sourceNotes[passage];
  const guanYu=moment==='guandu-return'||beat===10;
  const zhangHe=[23,25,26,27].includes(beat);
  const linked=[...(annals?['01']:[]),...(duel==='yan'?['36']:[]),...(guanYu?['36','32']:[]),...(zhangHe?['17']:[])];
  const volumes=plan[ids.indexOf(moment)].sources.filter(v=>/^\d+$/.test(v)&&!linked.includes(v));
  return {beat,annals,promise,duel,guanYu,zhangHe,volumes};
}
export const fieldChanges:Record<number,[string,string]>={
  2:['Guo Tu, Chunyu Qiong and Yan Liang are named in the attack. The map groups this advance force under Yan Liang.','郭圖、淳于瓊、顏良共同進攻。圖中以顏良代表先鋒。'],
  5:['A northern detachment moves west. Its size is unknown.','袁軍分兵西援，人數不詳。'],
  7:['Guan Yu and Zhang Liao lead the relief.','關羽、張遼率先救援。'],
  8:['Guan Yu kills Yan Liang. The siege ends.','關羽斬顏良，白馬解圍。'],
  10:['The account puts the pursuing cavalry at five to six thousand.','追擊的騎兵約五六千人。'],
  12:['Guan Yu kills Wen Chou. The annals describe fewer than 600 riders in Cao Cao’s counterattack.','關羽斬文醜。據本紀，曹軍出擊時騎兵不足六百。'],
  14:['The annals report fewer than 10,000 men and two or three wounded in ten. Pei Songzhi disputes the force total.','本紀稱曹軍不滿萬人，傷者十之二三。裴松之對總兵力有異議。'],
  16:['Five commanders escort the grain with over 10,000 men. This is the escort total.','五將率萬餘人護糧，此數為護糧全軍。'],
  18:['Xu You leaves Yuan Shao for Cao Cao.','許攸離袁紹，投奔曹操。'],
  22:['Cao Cao leads 5,000 infantry and cavalry. Cao Hong holds the camp.','曹操率步騎五千人，曹洪留守。'],
  23:['Relief cavalry heads for Wuchao. Zhang He and Gao Lan attack Guandu.','援騎奔烏巢，張郃、高覽攻官渡。'],
  24:['The convoy is lost. The northern army loses its grain supply.','糧隊被破，袁軍糧道斷絕。'],
  27:['Zhang He and Gao Lan join Cao Cao. Accounts differ on whether the rout had already begun.','張郃、高覽降曹。兵敗與投降的先後，記載不一。'],
  30:['Yuan Shao escapes with a mounted escort. Total losses remain disputed.','袁紹率騎兵渡河，總傷亡數有爭議。']
};
export const contextZh = [
  '袁紹以北岸的黎陽為集結地，與白馬隔河相望。',
  '先鋒可在主力渡河前進攻。史書記載了將領姓名，未說明渡河地點。',
  '黃河阻隔兩岸，圍城部隊難以及時得到主力支援。',
  '北上有兩處渡口。威脅一處，便可能引走另一處的守軍。',
  '曹操若從此渡河，便能威脅白馬圍軍的後方。',
  '袁紹向西分兵，東面白馬的圍軍便少了支援。',
  '本傳稱關羽刺顏良於萬眾之中。「插標賣首」一語與袁軍「如波開浪裂」的描寫出自《三國演義》第二十五回。',
  '本傳記載關羽望見麾蓋，刺顏良於萬眾之中，斬其首而還，袁軍諸將無人能擋。單騎衝陣與「插標賣首」一語出自《三國演義》第二十五回。',
  '這次渡河的是袁紹主力，先前攻打南岸白馬的只是先鋒。',
  '追擊的騎兵先於袁紹主力抵達。',
  '部分騎兵離隊爭奪輜重，兵力較少的曹軍趁機反擊。',
  '關羽斬文醜出自《三國演義》第二十六回。《武帝紀》只說曹軍出擊斬文醜，未載何人所殺。《徐晃傳》記載徐晃參戰。',
  '《關羽傳》將辭曹置於白馬解圍之後，《先主傳》則在汝南戰事中提及重聚。兩傳均未交代確切日期與路線。',
  '官渡扼守通往許都的道路，撤退便會讓出這條通道。',
  '雙方相持不下，下一批軍糧成了關鍵。',
  '《武帝紀》記載運糧部隊駐於袁營以北四十里。圖中位置僅為示意。',
  '進攻許都可能迫使曹操放棄防線。',
  '許攸熟悉袁軍糧運，倒戈後使糧隊陷入危險。',
  '曹操赤腳相迎與許攸追問軍糧的故事出自裴松之注引《曹瞞傳》。',
  '糧隊有重兵護衛，曹軍須出其不意，才有機會以少勝多。',
  '奇襲部隊離營後，守軍仍須守住官渡，保護通往許都的道路。',
  '《武帝紀》記載天明抵達。借用袁軍旗號與士兵抱薪的細節出自《曹瞞傳》。',
  '張郃主張救援糧隊，郭圖認為進攻官渡能迫使曹操回援。',
  '曹操集中兵力，力求在援兵介入前攻破烏巢。',
  '此戰與烏巢之戰同時進行，地圖轉向官渡一線。',
  '袁軍失去糧草，又未能攻下曹營。',
  '《張郃傳》記載先潰敗後投降，《武帝紀》記載的順序相反。',
  '糧草已失，袁軍必須趁通往黃河的退路尚未被截斷時撤離。',
  '圍城防線已無法保護後方的大營與輜重。',
  '史料均記載袁紹脫身，但隨行人數各有不同。',
  '袁紹仍控制黃河以北的領土。即使他在建安七年去世，爭奪仍未結束。',
  '《武帝紀》記載焚信之事，曹操解釋原由的話見裴注所引《魏氏春秋》。',
];

const datesZh: Record<string,string> = {
  'Spring 200 CE':'建安五年春',
  'Fourth lunar month, 200 CE':'建安五年四月',
  'Summer 200 CE':'建安五年夏',
  'Late 200 CE':'建安五年末',
  'Tenth lunar month, 200 CE':'建安五年十月',
};
export function dateText(label:string,zh:boolean) {
  return zh ? (datesZh[label] ?? label.replace(/(\d+) CE/g,'$1 年')) : label;
}

Object.assign(datesZh,storyDatesZh,{'196':'196 年','199':'199 年','Late 199 to early 200':'199 年末至 200 年初','Spring 200':'200 年春','Fourth lunar month, 200':'建安五年四月','Summer 200':'200 年夏','Spring to early summer 200':'200 年春夏之交','After Yanjin, 200':'200 年延津戰後','Autumn 200':'200 年秋','Tenth lunar month, 200':'建安五年十月','Wuchao and Guandu, the same morning':'同日清晨，烏巢與官渡','Late 200 and aftermath':'200 年末及戰後'});
