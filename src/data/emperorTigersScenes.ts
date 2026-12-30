import dossierFile from '../../docs/scenarios/ch04-emperor-and-tigers/dossier.json';
import type {FactionId,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,within,type Camp,type StoryDate} from './dossierScenes';
import {POLY_CAO_YAN_195,POLY_CAO_YAN_XU_196,POLY_GENERALS_GUANZHONG,POLY_LIU_YAO_DANYANG,POLY_SUN_DANYANG,POLY_SUN_KUAIJI,POLY_SUN_WU,POLY_XU_LIU_BEI,POLY_XU_LU_BU,POLY_YUAN_SHU_HUAINAN} from './historicalTerritories';

// The Emperor and the Tigers: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile);
const {from}=book;
export const {personName,shotIndex}=book;

const generals=new Set(['li-jue','guo-si','zhang-ji']);
const luMen=new Set(['lu-bu','chen-gong','zhang-liao','cao-bao','lu-daughter','chen-gui','chen-deng']);
const yuanShuMen=new Set(['yuan-shu','ji-ling','zhang-xun','qiao-rui','li-feng']);
// Yang Feng and Han Xian guard the emperor, then serve Yuan Shu until they turn on him.
const escortsServeYuanShu=from('ys-3','ys-5'), jiaXuLeaves=from('who-zhang-xiu');
export function campOf({commanders,factionId}:{commanders:string[];factionId:FactionId},i:number):Camp {
  const [lead]=commanders;
  if(factionId!=='han')return;
  if(lead==='liu-xie')return 'court';
  if(generals.has(lead)||lead==='jia-xu'&&!within(i,jiaXuLeaves))return 'dong';
  if(luMen.has(lead))return 'lu';
  if(yuanShuMen.has(lead)||['yang-feng','han-xian'].includes(lead)&&within(i,escortsServeYuanShu))return 'huai';
}

const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:195,endYear:197,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), lu=held('han','Lu Bu','呂布'), liu=held('shu','Liu Bei','劉備'), sun=held('wu','Sun Ce','孫策');
const yuanShao=held('han','Yuan Shao','袁紹'), yuanShu=held('han','Yuan Shu','袁術'), liuYao=held('han','Liu Yao','劉繇');
const west=held('han','Li Jue & Guo Si','李傕、郭汜'), emperor=held('han','Emperor Xian','漢獻帝'), ruins=held('han','In ruins','廢墟');
type Point=[number,number];
const grows=(zone:TerritoryZone,at:Point):TerritoryZone=>({...zone,change:{kind:'spreads',at,from:.2,to:1}});
/** The latest stage that has begun. Land that has just changed hands spreads from where it was won. */
const stage=(i:number,stages:[from:string,zone:TerritoryZone,at?:Point][])=>stages.reduce<TerritoryZone[]>((now,[shot,zone,at])=>{
  const start=shotIndex(shot);
  return i<start?now:[i===start&&at?grows(zone,at):zone];
},[]);
// Sun Ce's crossing happened in 195, before Lu Bu took Xu, so the map goes back with the story.
const lookBack=from('who-sun-ce','se-1');
const xuLost=shotIndex('dr-6'), sharesXiaopei=from('lm-5','br-6'), sentBack=from('sh-1');
function control(i:number) {
  const back=within(i,lookBack), xuIsLus=i>=xuLost&&!back;
  const [xu]=stage(back?0:i,[['gq-1',POLY_XU_LIU_BEI],['dr-6',POLY_XU_LU_BU,[117.887,34.118]]]);
  const east=stage(i,[['who-sun-ce',POLY_LIU_YAO_DANYANG],['lc-1',POLY_SUN_DANYANG,[119.57,31.996]],['se-2',POLY_SUN_WU,[120.619,31.313]],['se-3',POLY_SUN_KUAIJI,[120.578,30.005]]]);
  const [center]=stage(back?0:i,[['gq-1',POLY_CAO_YAN_195],['te-1',POLY_CAO_YAN_XU_196]]);
  const eastOwner=i>=shotIndex('lc-1')?sun:liuYao;
  return {
    territories:[center,xu,POLY_YUAN_SHU_HUAINAN,POLY_GENERALS_GUANZHONG,...east],
    owners:{
      changan:west,ye:yuanShao,chenliu:cao,xuchang:cao,hefei:yuanShu,jianye:eastOwner,
      luoyang:within(i,from('rc-2','te-6'))?emperor:ruins,xiapi:xuIsLus?lu:liu,
      xiaopei:!xuIsLus||within(i,sharesXiaopei)||within(i,sentBack)?liu:lu,
    },
  };
}

const dates:StoryDate[]=[
  ['gq',195,'Spring to summer 195','興平二年春至夏'],['fl',195,'Autumn to winter 195','興平二年秋至冬'],['rv',195,'Winter 195','興平二年冬'],
  ['rc',196,'Summer to autumn 196','建安元年夏至秋'],['te',196,'Autumn 196','建安元年秋'],['xh',196,'Autumn 196','建安元年秋'],
  ['tt',196,'196, from the novel','建安元年，小說情節'],['dr',196,'Summer 196','建安元年夏'],['lm',196,'196','建安元年'],
  ['sc',195,'A year earlier, 195','前一年，興平二年'],['st',195,'195','興平二年'],['lc',195,'195 and after','興平二年以後'],
  ['se',196,'196','建安元年'],['ha',196,'196','建安元年'],['br',196,'196 to 197','建安元年至二年'],['wc',197,'First lunar month 197','建安二年正月'],
  ['ys',197,'Spring to summer 197','建安二年春至夏'],['sh',197,'Autumn 197','建安二年秋'],
];
const sites:Record<string,string[]>={changan:['gq','fl'],luoyang:['rc','te'],xuchang:['te','xh','tt','br'],xiapi:['tt','dr','lm','br','ys'],xiaopei:['tt','lm','ha','br'],hefei:['sc'],jianye:['lc']};

export const emperorTigersStory=buildStory(book,{prefix:'et-',campOf,control,dates,sites,unnamed:id=>({
  'liu-yao:camp':{en:'Liu Yao’s river guard',zh:'劉繇江防軍'},
  'dong:bridge':{en:'Guo Si’s soldiers',zh:'郭汜軍士'},
  raiders:{en:'Hill raiders',zh:'山賊'},
} as Record<string,{en:string;zh:string}>)[id]});
export const {scenes:emperorTigersScenes,routes:emperorTigersRoutes,moments:emperorTigersMoments,shots:emperorTigersShots}=emperorTigersStory;
