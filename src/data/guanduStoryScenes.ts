import dossierFile from '../../docs/scenarios/ch06-guandu/dossier.json';
import type {FactionId,Flood,OwnershipSpan} from '../types/atlas';
import {buildStory,openDossier,type Camp,type StoryDate} from './dossierScenes';
import {smoothPolygonRing} from '../geo/geometry';
import {guanduBorders} from './guanduBorders';
import {POLY_CAO_204,POLY_CAO_205,POLY_CAO_CENTRAL_200,POLY_GUANDU_CONTESTED,POLY_JING_LIU_BIAO,POLY_NORTH_YUAN,POLY_WU_JIANGDONG_200,POLY_YUAN_SONS_202,POLY_YUAN_SONS_204} from './historicalTerritories';

// The parts of Guandu around the battle: how the war begins, Guan Yu's ride, and what becomes of the Yuans. The battle itself is in guanduScenes.ts.
const book=openDossier(dossierFile);
export const {personName,shotIndex}=book;
/** The battle scene whose borders each section shares. */
const beats:[from:string,beat:number][]=[['op-1',15],['bm-1',21],['bl-1',24],['wc-1',29],['br-1',30],['tf-1',58]];
const beatAt=(i:number)=>beats.filter(([from])=>shotIndex(from)<=i).at(-1)![1];
const inYuanCamp=new Set(['yuan-shao','tian-feng','yan-liang','feng-ji','ju-shou','wen-chou','yuan-tan','yuan-shang','yuan-xi','shen-pei','shen-rong','lady-liu','lady-zhen','wang-xiu','guo-tu','gao-gan']);

export function campOf({id,commanders:[lead],factionId}:{id?:string;commanders:string[];factionId:FactionId}):Camp {
  if(factionId!=='han')return;
  if(lead==='liu-xie')return 'court';
  if(inYuanCamp.has(lead)||id?.startsWith('yuan-shao')||id?.startsWith('yan-liang'))return 'yuan';
}
const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:200,endYear:208,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), yuan=held('han','Yuan Shao','袁紹');
const lands=[POLY_NORTH_YUAN,POLY_CAO_CENTRAL_200,POLY_GUANDU_CONTESTED,POLY_WU_JIANGDONG_200,POLY_JING_LIU_BIAO];
/** The Zhang River, let into Ye. The outline is ours: the sources say only that the city was flooded from the fifth month to the eighth. */
const FLOOD:Flood={coordinates:[smoothPolygonRing([[114.33,36.37],[114.385,36.385],[114.44,36.372],[114.49,36.345],[114.505,36.305],[114.475,36.272],[114.425,36.265],[114.38,36.285],[114.362,36.325],[114.33,36.345],[114.33,36.37]],3)]};
function flooded(i:number):Flood|undefined {
  const start=shotIndex('sp-2');
  if(i<start||i>=shotIndex('sp-5'))return;
  return i===start?{...FLOOD,change:{kind:'spreads',at:[114.34,36.36],from:.1,to:1}}:FLOOD;
}
/** What Cao Cao takes from Yuan Shao's sons, as he takes it. */
function afterYuanShao(i:number) {
  const past=(id:string)=>i>=shotIndex(id);
  const [north,south]=past('gj-2')?[undefined,POLY_CAO_205]:past('sp-5')?[POLY_YUAN_SONS_204,POLY_CAO_204]:[POLY_YUAN_SONS_202,POLY_CAO_CENTRAL_200];
  const sons=held('han','Yuan Shang','袁尚');
  return {
    flood:flooded(i),
    territories:[...north?[north]:[],south,POLY_WU_JIANGDONG_200,POLY_JING_LIU_BIAO],
    owners:{luoyang:cao,xuchang:cao,xiapi:cao,xiaopei:cao,guandu:cao,baima:cao,yanjin:cao,wuchao:cao,yangwu:cao,liyang:past('ys-4')?cao:sons,ye:past('sp-5')?cao:sons},
  };
}
/** Land and towns match the battle scenes on either side. Yuan Shao camps at Yangwu from scene 30 until he is beaten. */
function control(i:number) {
  if(i>=shotIndex('ys-1'))return afterYuanShao(i);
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
  ['ca',201,'Fourth lunar month, 201','建安六年四月'],['ys',202,'Summer 202 to autumn 203','建安七年夏至八年秋'],
  ['sp',204,'Second to eighth lunar month, 204','建安九年二月至八月'],['xy',204,'Autumn 204','建安九年秋'],
  ['gj',207,'Early 205 to early 208','建安十年至十三年初'],
];
const sites:Record<string,string[]>={xuchang:['op','gf','br','gj'],xiangping:['gj'],guandu:['op','gf','re'],ye:['op','tf','ca','ys','sp','xy','gj'],luoyang:['fp'],baima:['bm','bl','fp'],yangwu:['re'],liyang:['bl','ys'],yanjin:['wc']};

export const guanduStory=buildStory(book,{prefix:'guandu-',campOf,control,dates,sites,
  unnamed:id=>({'cao-cao:guandu':{en:'Cao Cao’s advance guard',zh:'曹軍前隊'},'yan-liang:remnants':{en:'Yan Liang’s beaten men',zh:'顏良敗兵'},'yuan-shao:messenger':{en:'Yuan Shao’s messenger',zh:'袁紹使者'}})[id]});
