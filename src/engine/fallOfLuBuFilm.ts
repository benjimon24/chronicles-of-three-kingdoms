import {CHAPTERS} from '../data/chapters';
import type {StoryShot} from '../data/dossierScenes';
import type {Duel} from '../data/duels';
import {fallOfLuBuCast,fallOfLuBuFigure,fallOfLuBuGroup} from '../data/fallOfLuBuCast';
import {fallOfLuBuStory,personName} from '../data/fallOfLuBuScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch05-fall-of-lu-bu')!;

// The kill panel is kept for one famous general beating another in a fight. Lu Bu is executed, so he gets none.
function duelOf({shot}:StoryShot):Duel|undefined {
  if(shot.id!=='cg-4')return;
  const [{killer,victim}]=shot.kills!;
  return {winner:personName(killer).en,loser:personName(victim).en,verb:'kills',verbZh:'刺死',killed:true,slice:true};
}

// Fire, water and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'jx-3':'dusk','cd-3':'fire','dt-2':'dusk','dt-3':'dusk','dt-4':'dusk','fl-1':'water','fl-2':'water','fl-3':'water','fl-4':'water','fl-5':'water','fl-6':'dusk',
  'hu-5':'dusk','be-5':'dusk','gz-4':'fire','gz-5':'fire','pw-1':'dusk','cg-2':'dusk','cz-2':'dusk','cz-3':'dusk','cz-4':'dusk','jp-2':'dusk',
  'br-3':'dusk','br-4':'fire','br-5':'fire','tc-3':'fire','tc-9':'dusk','sc-8':'dusk',
};
// The pass, camps and cities burn, not the people beside them.
const effectSites:Record<string,[number,number]>={
  'cd-3':[116.80,34.17],'fl-1':[117.887,34.118],'fl-2':[117.887,34.118],'fl-3':[117.887,34.118],'fl-4':[117.887,34.118],'fl-5':[117.887,34.118],
  'gz-4':[116.12,39.07],'gz-5':[116.067,38.996],'br-4':[116.60,34.61],'br-5':[116.94,34.72],'tc-3':[117.887,34.118],
};

export const fallOfLuBuFilm=makeFilm({
  chapter,shots:storyShots({chapter,story:fallOfLuBuStory,cast:fallOfLuBuCast,group:fallOfLuBuGroup,duelOf,effects,effectSites}),
  name:{en:'THE FALL OF LU BU',zh:'呂布敗亡'},figure:fallOfLuBuFigure,
  end:{years:'200 CE',title:{en:'Only two giants are left.',zh:'群雄散盡，兩強對峙'},
    text:{en:'Lu Bu, Yuan Shu, Gongsun Zan and Sun Ce are dead. Guan Yu rides with Cao Cao, and Liu Bei with Yuan Shao. The two armies are marching for Guandu.',zh:'呂布、袁術、公孫瓚、孫策都已不在人世。關羽身在曹營，劉備寄居袁紹帳下。兩軍正向官渡開去。'}},
  sound:{score:'/audio/music.mp3'},
});
