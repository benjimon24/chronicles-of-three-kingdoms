import dossierFile from '../../docs/scenarios/ch06-guandu/dossier.json';
import type {FactionId,OwnershipSpan} from '../types/atlas';
import {buildStory,openDossier,type Camp,type StoryDate} from './dossierScenes';
import {guanduBorders} from './guanduBorders';
import {POLY_CAO_CENTRAL_200,POLY_GUANDU_CONTESTED,POLY_JING_LIU_BIAO,POLY_NORTH_YUAN,POLY_WU_JIANGDONG_200} from './historicalTerritories';

// The parts of Guandu around the battle: how the war begins, and Guan Yu's ride. The battle itself is in guanduScenes.ts.
const book=openDossier(dossierFile);
export const {personName,shotIndex}=book;
/** The battle scene whose borders each section shares. */
const beats:[from:string,beat:number][]=[['op-1',15],['bm-1',21],['bl-1',24],['wc-1',29],['br-1',30],['tf-1',58]];
const beatAt=(i:number)=>beats.filter(([from])=>shotIndex(from)<=i).at(-1)![1];
const inYuanCamp=new Set(['yuan-shao','tian-feng','yan-liang','feng-ji','ju-shou','wen-chou','yuan-tan']);

export function campOf({id,commanders:[lead],factionId}:{id?:string;commanders:string[];factionId:FactionId}):Camp {
  if(factionId!=='han')return;
  if(lead==='liu-xie')return 'court';
  if(inYuanCamp.has(lead)||id?.startsWith('yuan-shao')||id?.startsWith('yan-liang'))return 'yuan';
}
const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:200,endYear:200,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), yuan=held('han','Yuan Shao','袁紹');
const lands=[POLY_NORTH_YUAN,POLY_CAO_CENTRAL_200,POLY_GUANDU_CONTESTED,POLY_WU_JIANGDONG_200,POLY_JING_LIU_BIAO];
/** Land and towns match the battle scenes on either side. Yuan Shao camps at Yangwu from scene 30 until he is beaten. */
function control(i:number) {
  const beat=beatAt(i);
  return {
    territories:guanduBorders(lands,beat),
    owners:{luoyang:cao,xuchang:cao,xiapi:cao,xiaopei:cao,guandu:cao,baima:cao,yanjin:cao,wuchao:cao,ye:yuan,liyang:yuan,yangwu:beat===30?yuan:cao},
  };
}
const dates:StoryDate[]=[
  ['op',200,'Spring 200','200 年春'],['gf',200,'Early 200, from the novel','建安五年春，小說情節'],
  ['bm',200,'Fourth lunar month, 200, from the novel','建安五年四月，小說情節'],['bl',200,'Fourth lunar month, 200, from the novel','建安五年四月，小說情節'],
  ['wc',200,'After Yanjin, 200, from the novel','建安五年延津戰後，小說情節'],
  ['br',200,'Summer 200, from the novel','建安五年夏，小說情節'],['fp',200,'Summer 200, from the novel','建安五年夏，小說情節'],
  ['gc',200,'Summer 200, from the novel','建安五年夏，小說情節'],['re',200,'Autumn 200, from the novel','建安五年秋，小說情節'],
  ['tf',200,'Late 200 and aftermath','建安五年末及戰後'],
];
const sites:Record<string,string[]>={xuchang:['op','gf','br'],guandu:['op','gf','re'],ye:['op','tf'],luoyang:['fp'],baima:['bm','bl','fp'],yangwu:['re'],liyang:['bl'],yanjin:['wc']};

export const guanduStory=buildStory(book,{prefix:'guandu-',campOf,control,dates,sites,
  unnamed:id=>({'cao-cao:guandu':{en:'Cao Cao’s advance guard',zh:'曹軍前隊'},'yan-liang:remnants':{en:'Yan Liang’s beaten men',zh:'顏良敗兵'},'yuan-shao:messenger':{en:'Yuan Shao’s messenger',zh:'袁紹使者'}})[id]});
