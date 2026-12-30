import dossierFile from '../../docs/scenarios/ch07-sleeping-dragon/dossier.json';
import type {FactionId,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,type Camp,type StoryDate} from './dossierScenes';
import {POLY_CAO_205,POLY_CAO_CENTRAL_200,POLY_JIANGXIA_LIU_QI,POLY_JING_LIU_BIAO,POLY_JING_NORTH_CAO,POLY_JING_SOUTH_CAO,POLY_JING_SOUTH_LIU_CONG,POLY_NORTH_YUAN,POLY_WU_JIANGDONG_200,POLY_YI_LIU_ZHANG} from './historicalTerritories';

// The Sleeping Dragon: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile);
export const {personName,shotIndex}=book;

const liuBiaoMen=new Set(['liu-biao','lady-cai','liu-qi','liu-cong','kuai-yue','yi-ji','huang-zu','wei-yan']);
// Three of Liu Biao’s officers end the chapter in Cao Cao’s army.
const joinsCao:Record<string,number>={'cai-mao':shotIndex('tx-2'),'zhang-yun':shotIndex('tx-2'),'wen-ping':shotIndex('tx-3')};
export function campOf({commanders:[lead]}:{commanders:string[];factionId:FactionId},i:number):Camp {
  if(liuBiaoMen.has(lead)||i<joinsCao[lead])return 'biao';
}

const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:201,endYear:208,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), yuan=held('han','Yuan Shao','袁紹'), liuBiao=held('han','Liu Biao','劉表'), liuCong=held('han','Liu Cong','劉琮');
const liuQi=held('han','Liu Qi','劉琦'), nobody=held('han','No clear holder','歸屬不明'), sunQuan=held('wu','Sun Quan','孫權');
type Point=[number,number];
const grows=(zone:TerritoryZone,at:Point):TerritoryZone=>({...zone,change:{kind:'spreads',at,from:.2,to:1}});
/** The latest owner whose scene has begun. */
const owner=(i:number,spans:[from:string,span:OwnershipSpan][])=>spans.reduce((now,[shot,span])=>i>=shotIndex(shot)?span:now,spans[0][1]);
function control(i:number) {
  const at=(id:string)=>i===shotIndex(id), past=(id:string)=>i>=shotIndex(id);
  // The first section is set in 201, while Yuan Shao still lives. The story then skips to 207.
  const north=past('th-1')?[POLY_CAO_205]:[POLY_NORTH_YUAN,POLY_CAO_CENTRAL_200];
  const jing=!past('tx-1')?[POLY_JING_LIU_BIAO]:[
    at('tx-1')?grows(POLY_JING_NORTH_CAO,[112.14,32.01]):POLY_JING_NORTH_CAO,
    at('se-1')?grows(POLY_JING_SOUTH_CAO,[112.191,30.35]):past('se-1')?POLY_JING_SOUTH_CAO:POLY_JING_SOUTH_LIU_CONG,
    POLY_JIANGXIA_LIU_QI,
  ];
  return {
    // Yi Province lights up as Zhuge Liang points to it.
    territories:[...north,...jing,POLY_WU_JIANGDONG_200,...(at('lz-3')?[grows(POLY_YI_LIU_ZHANG,[104.07,30.66])]:[])],
    owners:{
      luoyang:cao,xuchang:cao,xiapi:cao,xiaopei:cao,ye:past('th-1')?cao:yuan,jianye:sunQuan,
      xiangyang:owner(i,[['zy-1',liuBiao],['lc-2',liuCong],['tx-1',cao]]),
      jiangling:owner(i,[['zy-1',liuBiao],['lc-2',liuCong],['se-1',cao]]),
      wuchang:owner(i,[['zy-1',liuBiao],['gn-3',nobody],['lq-4',liuQi]]),
    },
  };
}

const dates:StoryDate[]=[
  ['zy',201,'Autumn 201','建安六年秋'],['th',207,'207','建安十二年'],['ts',207,'Winter 207, from the novel','建安十二年冬，小說情節'],
  ['wm',207,'Winter 207, from the novel','建安十二年冬，小說情節'],['xs',207,'Winter 207, from the novel','建安十二年冬，小說情節'],
  ['lt',207,'Winter 207, from the novel','建安十二年冬，小說情節'],['xm',207,'Winter 207, from the novel','建安十二年冬，小說情節'],
  ['sn',207,'Winter 207 to New Year 208','建安十二年冬至十三年初'],['lz',208,'New Year 208','建安十三年初'],['gn',208,'Spring 208','建安十三年春'],
  ['lq',208,'208','建安十三年'],['bw',208,'Autumn 208, from the novel','建安十三年秋，小說次序'],['kr',208,'Eighth lunar month 208','建安十三年八月'],
  ['lc',208,'Eighth to ninth lunar month 208','建安十三年八月至九月'],['xf',208,'Ninth lunar month 208, from the novel','建安十三年九月，小說情節'],
  ...(['pp','tx','cb','mi','rd','br','hf'].map((id):StoryDate=>[id,208,'Ninth lunar month 208','建安十三年九月'])),
  ['se',208,'Ninth to tenth lunar month 208','建安十三年九月至十月'],
];
const sites:Record<string,string[]>={
  xuchang:['lt','xm','kr'],xiangyang:['zy','th','ts','lz','lq','lc','pp','tx'],wuchang:['gn','lq','hf','se'],jiangling:['se'],
};

export const sleepingDragonStory=buildStory(book,{prefix:'sd-',campOf,control,dates,sites});
export const {scenes:sleepingDragonScenes,routes:sleepingDragonRoutes,moments:sleepingDragonMoments,shots:sleepingDragonShots}=sleepingDragonStory;
