import dossierFile from '../../docs/scenarios/ch05-fall-of-lu-bu/dossier.json';
import type {FactionId,Flood,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,type Camp,type StoryDate} from './dossierScenes';
import {smoothPolygonRing} from '../geo/geometry';
import {POLY_CAO_YAN_XU_196,POLY_GONGSUN_YIJING,POLY_JING_198,POLY_NANYANG_CAO,POLY_NANYANG_ZHANG_XIU,POLY_SUN_KUAIJI,POLY_WU_JIANGDONG_200,POLY_XU_CAO,POLY_XU_EAST_LIU_BEI,POLY_XU_EAST_LU_BU,POLY_XU_LIU_BEI,POLY_XU_LU_BU,POLY_XU_WEST_CAO,POLY_YUAN_198,POLY_YUAN_199,POLY_YUAN_SHU_HUAINAN} from './historicalTerritories';

// The Fall of Lu Bu: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile);
export const {personName,shotIndex}=book;

const luMen=new Set(['lu-bu','chen-gong','gao-shun','cao-xing','hou-cheng','song-xian','wei-xu','lady-yan','diaochan','lu-daughter']);
const yuanShaoMen=new Set(['yuan-shao','tian-feng','chen-lin','yuan-tan']);
const yuanShuMen=new Set(['yuan-shu','ji-ling']);
const zhangLiaoJoinsCao=shotIndex('zl-4'), chenDengLeavesLu=shotIndex('cd-5'), betrayal=shotIndex('fl-8');
export function campOf({commanders:[lead],factionId}:{commanders:string[];factionId:FactionId},i:number):Camp {
  if(lead==='zhang-liao')return i<zhangLiaoJoinsCao?'lu':undefined;
  if(factionId!=='han')return;
  if(lead==='liu-xie')return 'court';
  if(lead==='chen-deng')return i<chenDengLeavesLu?'lu':undefined;
  if(['hou-cheng','song-xian','wei-xu'].includes(lead)&&i>=betrayal)return;
  if(luMen.has(lead))return 'lu';
  if(yuanShaoMen.has(lead))return 'yuan';
  if(yuanShuMen.has(lead))return 'huai';
}

const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:198,endYear:200,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), lu=held('han','Lu Bu','呂布'), liu=held('shu','Liu Bei','劉備');
const sunCe=held('wu','Sun Ce','孫策'), sunQuan=held('wu','Sun Quan','孫權'), yuanShao=held('han','Yuan Shao','袁紹'), yuanShu=held('han','Yuan Shu','袁術');
const nobody=held('han','No clear holder','歸屬不明');
const generals=held('han','Local generals','關中諸將');
type Point=[number,number];
const XIAPI:Point=[117.887,34.118];
const grows=(zone:TerritoryZone,at:Point):TerritoryZone=>({...zone,change:{kind:'spreads',at,from:.2,to:1}});
/** The Yi and Si, let into Xiapi. The outline is ours: the sources say only that the city was flooded, and the novel that the east gate stayed dry. */
const FLOOD:Flood={coordinates:[smoothPolygonRing([[117.835,34.168],[117.865,34.152],[117.892,34.14],[117.899,34.118],[117.912,34.09],[117.935,34.062],[117.918,34.05],[117.885,34.072],[117.858,34.085],[117.842,34.108],[117.822,34.13],[117.806,34.158],[117.835,34.168]],3)]};
const flooded=(i:number):Flood|undefined=>{
  const start=shotIndex('fl-1');
  if(i<start||i>shotIndex('fl-8'))return;
  return i===start?{...FLOOD,change:{kind:'spreads',at:[117.835,34.158],from:.1,to:1}}:FLOOD;
};
/** The latest stage that has begun. Land that has just changed hands spreads from where it was won. */
const stage=(i:number,stages:[from:string,zone:TerritoryZone,at?:Point][])=>stages.reduce<TerritoryZone[]>((now,[shot,zone,at])=>{
  const start=shotIndex(shot);
  return i<start?now:[i===start&&at?grows(zone,at):zone];
},[]);
/** The latest owner whose scene has begun. */
const owner=(i:number,spans:[from:string,span:OwnershipSpan][])=>spans.reduce((now,[shot,span])=>i>=shotIndex(shot)?span:now,spans[0][1]);
const between=(i:number,from:string,until:string)=>i>=shotIndex(from)&&i<shotIndex(until);
function control(i:number) {
  const yuanShuLives=i<=shotIndex('cg-7'), gongsunLives=i<shotIndex('gz-5');
  return {
    flood:flooded(i),
    territories:[
      POLY_CAO_YAN_XU_196,POLY_JING_198,
      ...stage(i,[['ha-1',POLY_NANYANG_ZHANG_XIU],['pd-6',POLY_NANYANG_CAO,[112.081,32.685]]]),
      ...stage(i,[['ha-1',POLY_XU_LU_BU],['cd-7',POLY_XU_EAST_LU_BU],['fl-8',POLY_XU_CAO,XIAPI],['cz-4',POLY_XU_LIU_BEI,XIAPI],['br-5',POLY_XU_EAST_LIU_BEI],['tc-3',POLY_XU_CAO,XIAPI]]),
      ...(between(i,'cd-7','fl-8')||between(i,'br-5','tc-3')?[POLY_XU_WEST_CAO]:[]),
      ...stage(i,[['ha-1',POLY_YUAN_198],['gz-5',POLY_YUAN_199,[116.067,38.996]]]),
      ...(gongsunLives?[POLY_GONGSUN_YIJING]:[]),...(yuanShuLives?[POLY_YUAN_SHU_HUAINAN]:[]),
      // Sun Ce takes the lands south of the Huai that Yuan Shu’s men had kept, late in 199.
      ...stage(i,[['ha-1',POLY_SUN_KUAIJI],['pd-1',POLY_WU_JIANGDONG_200]]),
    ],
    owners:{
      changan:generals,luoyang:cao,ye:yuanShao,chenliu:cao,xuchang:cao,
      hefei:yuanShuLives?yuanShu:nobody,jianye:owner(i,[['ha-1',sunCe],['sc-9',sunQuan]]),
      xiapi:owner(i,[['ha-1',lu],['fl-8',cao],['cz-4',liu],['tc-3',cao]]),
      xiaopei:owner(i,[['ha-1',liu],['xp-2',lu],['cd-5',cao],['cz-4',liu],['br-5',cao]]),
    },
  };
}

const dates:StoryDate[]=[
  ['ha',198,'Early summer 198','建安三年初夏'],['jx',198,'Summer 198','建安三年夏'],['ey',198,'Autumn 198','建安三年秋'],['xp',198,'Autumn 198','建安三年秋'],
  ['cd',198,'Winter 198','建安三年冬'],['wf',198,'Winter 198','建安三年冬'],['dt',198,'Winter 198','建安三年冬'],['fl',198,'Winter 198 to early 199','建安三年冬'],
  ['wg',199,'Early 199','建安三年十二月'],['zl',199,'Early 199','建安三年十二月'],['hu',199,'199, from the novel','建安四年，小說情節'],
  ['be',199,'Third lunar month 199','建安四年三月'],['gz',199,'Spring 199','建安四年春'],['pw',199,'Spring 199','建安四年春'],['cg',199,'Summer 199','建安四年夏'],
  ['cz',199,'Autumn to winter 199','建安四年秋至冬'],['pd',199,'Winter 199','建安四年冬'],['mh',199,'Winter 199, from the novel','建安四年冬，小說次序'],['jp',200,'First lunar month 200','建安五年正月'],
  ['br',200,'First lunar month 200','建安五年正月'],['tc',200,'Early 200','建安五年春'],['sc',200,'Spring to summer 200','建安五年春夏'],
];
const sites:Record<string,string[]>={
  xuchang:['ha','ey','hu','be','pw','cg','pd','mh','jp','br'],xiapi:['ey','cd','wf','dt','fl','wg','zl','cg','cz','tc'],xiaopei:['ey','xp','cd','br'],ye:['cz','pd','br'],
};

export const fallOfLuBuStory=buildStory(book,{prefix:'lb-',campOf,control,dates,sites,unnamed:id=>({
  'cao-cao:rear':{en:'Cao Cao’s rear guard',zh:'曹軍後隊'},
  'gongsun-zan:fort':{en:'Gongsun Zan’s outer fort',zh:'公孫瓚外營'},
  'xu-gong:men':{en:'Xu Gong’s three men',zh:'許貢三門客'},
} as Record<string,{en:string;zh:string}>)[id]});
export const {scenes:fallOfLuBuScenes,routes:fallOfLuBuRoutes,moments:fallOfLuBuMoments,shots:fallOfLuBuShots}=fallOfLuBuStory;
