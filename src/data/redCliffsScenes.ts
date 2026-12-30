import dossierFile from '../../docs/scenarios/ch08-red-cliffs/dossier.json';
import type {FactionId,OwnershipSpan} from '../types/atlas';
import {buildStory,openDossier,type StoryDate} from './dossierScenes';
import {POLY_CAO_205,POLY_JIANGXIA_LIU_QI,POLY_JING_NORTH_CAO,POLY_JING_SOUTH_CAO,POLY_WU_JIANGDONG_200} from './historicalTerritories';

// Red Cliffs: who holds what, scene by scene. Cao Cao loses his fleet here, but no land changes hands until the next year.
const book=openDossier(dossierFile);
export const {personName,shotIndex}=book;

const held=(factionId:FactionId,en:string,zh:string):OwnershipSpan=>({startYear:208,endYear:208,factionId,ruler:{en,zh}});
const cao=held('wei','Cao Cao','曹操'), liuQi=held('han','Liu Qi','劉琦'), sunQuan=held('wu','Sun Quan','孫權');
function control(i:number) {
  return {
    // The same borders on which The Sleeping Dragon ends.
    territories:[POLY_CAO_205,POLY_JING_NORTH_CAO,POLY_JING_SOUTH_CAO,POLY_JIANGXIA_LIU_QI,POLY_WU_JIANGDONG_200],
    owners:{
      luoyang:cao,xuchang:cao,ye:cao,xiapi:cao,xiaopei:cao,xiangyang:cao,jiangling:cao,wuchang:liuQi,jianye:sunQuan,
      // Zhou Yu camps there from the day the fleets meet.
      chibi:i<shotIndex('jg-1')?liuQi:sunQuan,
    },
  };
}

const novel=(id:string,en:string,zh:string):StoryDate=>[id,208,en+', from the novel',zh+'，小說情節'];
const dates:StoryDate[]=[
  ['ls',208,'Winter 208','建安十三年冬'],...['sc','qi'].map(id=>novel(id,'Winter 208','建安十三年冬')),
  ...['pq','de','gy','jg'].map((id):StoryDate=>[id,208,'Winter 208','建安十三年冬']),
  ...['ar','hg','kz','pt','po','ew','al'].map(id=>novel(id,'Eleventh lunar month 208','建安十三年十一月')),
  novel('pl','The night of the fire','火攻當夜'),['fi',208,'The night of the fire, winter 208','建安十三年冬，火攻當夜'],
  novel('la','The next day','次日'),novel('hr','After the retreat','敗退之後'),
];
const sites:Record<string,string[]>={
  jiangling:['ls','de','jg','la','hr'],wuchang:['ls','sc','gy','jg','pl','hr'],chibi:['jg','ar','hg','kz','pt','po','ew','al','fi'],xiangyang:['hr'],
};

export const redCliffsStory=buildStory(book,{prefix:'rc-',campOf:()=>undefined,control,dates,sites});
export const {scenes:redCliffsScenes,routes:redCliffsRoutes,moments:redCliffsMoments,shots:redCliffsShots}=redCliffsStory;
