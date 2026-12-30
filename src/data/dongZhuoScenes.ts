import dossierFile from '../../docs/scenarios/ch02-dong-zhuo/dossier.json';
import type {FactionId,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,within,type Camp,type StoryDate} from './dossierScenes';
import {POLY_COALITION_EAST_189,POLY_DONG_ZHUO_189,POLY_DONG_ZHUO_191} from './historicalTerritories';

// The Dong Zhuo chapter: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile);
const {from}=book;
export const {personName,shotIndex}=book;

// The records file most of these people under Han. The map needs to tell the two camps apart.
const dongMen=new Set(['dong-zhuo','li-ru','hua-xiong','hu-zhen','li-jue','guo-si','xu-rong','jia-xu']);
const lords=new Set(['yuan-shao','yuan-shu','yuan-shu-adviser','liu-dai','zhang-miao','wang-kuang','gongsun-zan','kong-rong','zhang-yang']);
const luBuServesDong=from('lb-5','kd-3'), liSuServesDong=from('lb-bribe','kd-4'), coalition=from('ld-1','js-south');
const liuBianReigns=from('hj-1','ys-4');
export function campOf(force:{commanders:string[];factionId:FactionId},i:number):Camp {
  if(force.factionId!=='han')return undefined;
  const emperor=within(i,liuBianReigns)?'liu-bian':'liu-xie';
  if(force.commanders.includes(emperor))return 'court';
  const [lead]=force.commanders;
  if(dongMen.has(lead)||lead==='lu-bu'&&within(i,luBuServesDong)||lead==='li-su'&&within(i,liSuServesDong))return 'dong';
  if(lead==='yuan-shao'||lords.has(lead)&&within(i,coalition))return 'yuan';
}

const dong=(note?:string):OwnershipSpan=>({startYear:189,endYear:192,factionId:'han',ruler:{en:'Dong Zhuo',zh:'董卓'},note});
const court=(note?:string):OwnershipSpan=>({startYear:189,endYear:192,factionId:'han',ruler:{en:'Han court',zh:'漢廷'},note});
// Dong Zhuo holds the capital once he has taken Ding Yuan’s army, and loses it to Sun Jian.
const holdsLuoyang=from('lb-5','sl-5'), holdsChangan=from('bl-3','kd-8');
// Dong Zhuo's generals storm Chang'an after his death.
const generalsHoldChangan=from('wy-4');
const generals:OwnershipSpan={startYear:192,endYear:195,factionId:'han',ruler:{en:'Li Jue & Guo Si',zh:'李傕、郭汜'}};
function control(i:number) {
  const territories:TerritoryZone[]=[];
  if(i>=holdsLuoyang[0]&&i<holdsChangan[1])territories.push(i<holdsLuoyang[1]?POLY_DONG_ZHUO_189:POLY_DONG_ZHUO_191);
  // By early 192 the lords are at war with each other, so their shared land goes with the alliance.
  if(within(i,coalition))territories.push(POLY_COALITION_EAST_189);
  const luoyang:OwnershipSpan=i<holdsLuoyang[0]?court():within(i,holdsLuoyang)?dong()
    :{startYear:191,endYear:192,factionId:'contested',note:'Burned and empty. Sun Jian enters, then withdraws.'};
  return {territories,owners:{luoyang,'hulao-pass':luoyang,changan:within(i,holdsChangan)?dong():within(i,generalsHoldChangan)?generals:court()}};
}


const dates:StoryDate[]=[
  ['hj',189,'Eighth lunar month, 189','中平六年八月'],['px',189,'Eighth lunar month, 189','中平六年八月'],
  ['lb',189,'Autumn 189','189 年秋'],['ys',189,'Ninth lunar month, 189','中平六年九月'],
  ['kn',189,'Late 189','189 年末'],['lu',189,'Late 189','189 年末'],['ld',190,'Early 190','190 年初'],
  ['sj',190,'Spring 190','190 年春'],['ww',190,'Spring 190','190 年春'],['hl',190,'Spring 190','190 年春'],
  ['bl',190,'Second to third lunar month, 190','初平元年二月至三月'],['ch',190,'After the burning of Luoyang, 190','190 年，洛陽焚毀之後'],
  ['sl',191,'Spring 191','191 年春'],['js',191,'191 to early 192','191 年至 192 年初'],
  ['dc',192,'Early 192','192 年初'],['kd',192,'Fourth lunar month, 192','初平三年四月'],
  ['wy',192,'Fifth to sixth lunar month, 192','初平三年五月至六月'],
];
const sites:Record<string,string[]>={
  luoyang:['hj','px','lb','ys','kn','ld','sj','ww','hl','bl','ch','sl','js'],'hulao-pass':['ld','sj','ww','hl'],
  changan:['bl','dc','kd','wy'],chenliu:['kn','ld'],ye:['ys'],xiangyang:['js'],
};

export const dongZhuoStory=buildStory(book,{prefix:'dz-',campOf,control,dates,sites});
export const {scenes:dongZhuoScenes,routes:dongZhuoRoutes,moments:dongZhuoMoments,shots:dongZhuoShots}=dongZhuoStory;
