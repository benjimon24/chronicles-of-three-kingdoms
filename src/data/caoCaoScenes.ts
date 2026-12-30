import dossierFile from '../../docs/scenarios/ch03-cao-cao-revenge/dossier.json';
import type {FactionId,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,within,type Camp,type StoryDate} from './dossierScenes';
import {POLY_CAO_DONG_192,POLY_CAO_THREE_TOWNS,POLY_CAO_YAN_192,POLY_CAO_YAN_195,POLY_LU_YAN_194,POLY_XU_LIU_BEI,POLY_XU_TAO_QIAN} from './historicalTerritories';

// Cao Cao's Revenge: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile);
const {from}=book;
export const {personName,shotIndex}=book;

const taoMen=new Set(['tao-qian','zhang-kai','mi-zhu','xu-people']);
const luMen=new Set(['lu-bu','zhang-liao','li-feng','zhang-chao']);
const rebelsAgainstCao=from('lb-1'), tianServesLu=from('pb-1','dt-4'), xuIsLiuBeis=from('tq-4');
export function campOf({commanders,factionId}:{commanders:string[];factionId:FactionId},i:number):Camp {
  const [lead]=commanders;
  if(factionId==='contested')return 'turban';
  if(factionId!=='han')return;
  if(lead==='liu-xie')return 'court';
  if(lead==='li-jue')return 'dong';
  if(lead==='yuan-shao')return 'yuan';
  if(taoMen.has(lead))return within(i,xuIsLiuBeis)?undefined:'tao';
  if(luMen.has(lead)||['chen-gong','zhang-miao'].includes(lead)&&within(i,rebelsAgainstCao)||lead==='tian'&&within(i,tianServesLu))return 'lu';
}

const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:192,endYear:195,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), lu=held('han','Lu Bu','呂布'), tao=held('han','Tao Qian','陶謙'), liu=held('shu','Liu Bei','劉備');
const yuan=held('han','Yuan Shao','袁紹'), generals=held('han','Li Jue & Guo Si','李傕、郭汜');
type Point=[number,number];
const grows=(zone:TerritoryZone,at:Point):TerritoryZone=>({...zone,change:{kind:'spreads',at,from:.2,to:1}});
const governsYan=shotIndex('ar-3'), yanLost=shotIndex('lb-3'), yanBack=shotIndex('dt-7'), xuGiven=shotIndex('tq-4');
function control(i:number) {
  const yan=i<governsYan?[POLY_CAO_DONG_192]
    :i<yanLost?[i===governsYan?grows(POLY_CAO_YAN_192,[115.475,36.067]):POLY_CAO_YAN_192]
    :i<yanBack?[POLY_CAO_THREE_TOWNS,i===yanLost?grows(POLY_LU_YAN_194,[114.525,34.673]):POLY_LU_YAN_194]
    :[i===yanBack?grows(POLY_CAO_YAN_195,[115.66,35.13]):POLY_CAO_YAN_195];
  const xu=i<xuGiven?POLY_XU_TAO_QIAN:i===xuGiven?grows(POLY_XU_LIU_BEI,[118.335,34.621]):POLY_XU_LIU_BEI;
  const xuOwner=i<xuGiven?tao:liu;
  return {territories:[...yan,xu],owners:{chenliu:i<governsYan?held('han','Zhang Miao','張邈'):i<yanLost||i>=yanBack?cao:lu,xiaopei:xuOwner,xiapi:xuOwner,ye:yuan,changan:generals}};
}

const dates:StoryDate[]=[
  ['ar',192,'Fourth lunar month to winter 192','初平三年四月至冬'],['mh',192,'About 192 to 193','約 192 年至 193 年'],['fa',193,'Summer 193','初平四年夏'],
  ['xz',193,'Autumn 193','初平四年秋'],['bh',193,'About 193, date uncertain','約 193 年，月份不詳'],['lx',194,'Spring 194','興平元年春'],
  ['lb',194,'Summer 194','興平元年夏'],['of',194,'Summer 194','興平元年夏'],['pw',194,'Autumn 194','興平元年秋'],['pb',194,'Autumn 194','興平元年秋'],
  ['pd',194,'Autumn to winter 194','興平元年秋至冬'],['tq',194,'Winter 194','興平元年冬'],['xc',195,'195, date disputed','約 195 年，史載不同'],
  ['dt',195,'Summer to winter 195','興平二年夏至冬'],['wl',195,'195','興平二年'],
];
const sites:Record<string,string[]>={changan:['ar'],ye:['mh','pd'],chenliu:['xz','lb'],xiaopei:['of','wl'],xiapi:['tq','wl']};

export const caoCaoStory=buildStory(book,{prefix:'cc-',campOf,control,dates,sites,unnamed:id=>({
  'turban:qing':{en:'Yellow Turbans',zh:'青州黃巾'},
  'cangting-riders':{en:'Cheng Yu’s riders',zh:'程昱騎兵'},
} as Record<string,{en:string;zh:string}>)[id]});
export const {scenes:caoCaoScenes,routes:caoCaoRoutes,moments:caoCaoMoments,shots:caoCaoShots}=caoCaoStory;
