import {CHAPTERS} from '../data/chapters';
import type {StoryShot} from '../data/dossierScenes';
import type {Duel} from '../data/duels';
import {sleepingDragonCast,sleepingDragonFigure,sleepingDragonGroup} from '../data/sleepingDragonCast';
import {personName,sleepingDragonStory} from '../data/sleepingDragonScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch07-sleeping-dragon')!;

// The kill panel is kept for one famous general beating another in a fight. The officers Zhao Yun kills at Changban are barely names.
function duelOf({shot}:StoryShot):Duel|undefined {
  if(shot.id!=='zy-5')return;
  const [{killer,victim}]=shot.kills!;
  return {winner:personName(killer).en,loser:personName(victim).en,verb:'kills',verbZh:'刺死',killed:true,slice:true};
}

// Fire, water and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'zy-3':'dusk','th-2':'dusk','th-3':'dusk','th-4':'dusk','th-5':'dusk','ts-4':'water','ts-5':'water','wm-1':'dusk','wm-4':'dusk','xs-5':'fire',
  'bw-5':'fire','xf-3':'fire','xf-4':'water','cb-2':'dusk','cb-3':'dusk','mi-1':'smoke',
};
// The reeds, towns and rivers, not the people beside them.
const effectSites:Record<string,[number,number]>={
  'ts-4':[112.105,32.008],'ts-5':[112.105,32.008],'xs-5':[112.31,32.385],'bw-5':[112.67,33.08],'xf-3':[112.358,32.525],'xf-4':[112.30,32.41],'mi-1':[112.09,31.025],
};

export const sleepingDragonFilm=makeFilm({
  chapter,shots:storyShots({chapter,story:sleepingDragonStory,cast:sleepingDragonCast,group:sleepingDragonGroup,duelOf,effects,effectSites}),
  name:{en:'THE SLEEPING DRAGON',zh:'臥龍出山'},figure:sleepingDragonFigure,
  end:{years:'208 CE',title:{en:'One small boat against a million men.',zh:'一葉扁舟，獨對百萬雄師'},
    text:{en:'Cao Cao holds the north, Jing Province and its navy. Liu Bei has one river town left. Everything now depends on what Zhuge Liang can say to Sun Quan.',zh:'曹操坐擁北方，又得荊州與水軍。劉備只剩夏口一隅。成敗全看孔明如何說動孫權。'}},
  sound:{score:'/audio/music.mp3'},
});
