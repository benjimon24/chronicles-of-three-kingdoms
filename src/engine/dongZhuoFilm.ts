import {CHAPTERS} from '../data/chapters';
import type {Duel} from '../data/duels';
import {dongZhuoCast,dongZhuoFigure} from '../data/dongZhuoCast';
import {dongZhuoScenes,dongZhuoShots,personName,STILL_ZOOM} from '../data/dongZhuoScenes';
import {makeFilm,middleOf,type Shot} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch02-dong-zhuo')!;

// Killed in a fight, so the Chinese verb is 斬. Everyone else is 殺: murdered, poisoned, executed or ambushed.
const inBattle=new Set(['sj-4','ww-5','ch-5']);
// Lu Bu murders Dong Zhuo, so the verb stays 殺, but it is the climax and he does it with his halberd.
const sliced=new Set(['kd-7']);
function duelOf({shot}:typeof dongZhuoShots[number]):Duel|undefined {
  // The panel holds one pair. A shot with two deaths tells them in the caption.
  if(shot.kills?.length!==1)return;
  const [{killer,victim}]=shot.kills;
  return {winner:personName(killer).en,loser:personName(victim).en,verb:'kills',verbZh:inBattle.has(shot.id)?'斬':'殺',killed:true,...(sliced.has(shot.id)&&{slice:true as const})};
}

// Fire and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'hj-5':'fire','px-1':'dusk','px-2':'dusk','sj-3':'raid','sj-4':'raid','lb-4':'dusk','lu-6':'dusk','lu-8':'dusk',
  'bl-4':'fire','ch-4':'dusk','sl-2':'dusk','sl-6':'smoke','js-1':'dusk','kd-5':'dusk',
};
const shots=dongZhuoShots.map((entry,i):Shot=>{
  const {shot,momentId,order}=entry;
  const moment=chapter.moments.find(m=>m.id===momentId)!;
  const scene=dongZhuoScenes[momentId][order-1];
  const step=moment.steps![order-1];
  const moves=scene.points.some(p=>Math.abs(p[1]-scene.points[0][1])>.004)||scene.routes.length>0;
  return {
    moment,step,center:middleOf(scene.points),points:scene.points,zoom:moves?11.2:STILL_ZOOM,
    seconds:shot.seconds,caption:shot.caption.en,intro:order===1?2.25:0,illustration:false,
    duel:duelOf(entry),cast:dongZhuoCast(i),
    effect:effects[shot.id]??(scene.clashes.length?'clash':scene.routes.length?'dust':''),
    pinned:['fire','smoke'].includes(effects[shot.id]),
    effectAt:scene.clashes[0]?.position??step.focusCoord!,
  };
});

export const dongZhuoFilm=makeFilm({
  chapter,shots,name:{en:'DONG ZHUO',zh:'董卓之亂'},figure:dongZhuoFigure,
  end:{years:'192 CE',title:{en:'The tyrant is dead',zh:'國賊伏誅'},
    text:{en:'His generals still have an army, and no pardon. Chang’an will not be safe for long.',zh:'涼州諸將擁兵在外，未獲赦免。長安難得久安。'}},
  sound:{score:'/audio/music.mp3'},
});
