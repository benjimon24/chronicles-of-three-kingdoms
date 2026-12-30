import {CHAPTERS} from '../data/chapters';
import type {Duel} from '../data/duels';
import {dongZhuoCast,dongZhuoFigure} from '../data/dongZhuoCast';
import {dongZhuoScenes,dongZhuoShots,personName,CLOSE_ZOOM} from '../data/dongZhuoScenes';
import {cameraMove,makeFilm,middleOf,type Shot} from './film';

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
  'bl-4':'fire','ch-4':'dusk','sl-2':'dusk','sl-6':'smoke','js-1':'dusk','kd-5':'dusk','wy-4':'fire','wy-7':'dusk',
};
const shots=dongZhuoShots.map((entry,i):Shot=>{
  const {shot,momentId,order}=entry;
  const moment=chapter.moments.find(m=>m.id===momentId)!;
  const scene=dongZhuoScenes[momentId][order-1];
  const step=moment.steps![order-1];
  return {
    moment,step,center:middleOf(scene.points),points:scene.points,zoom:CLOSE_ZOOM,places:scene.places,
    seconds:shot.seconds,caption:shot.caption.en,intro:order===1?2.25:0,illustration:false,
    duel:duelOf(entry),cast:dongZhuoCast(i),introduction:!!shot.introduces,
    effect:effects[shot.id]??(scene.clashes.length?'clash':scene.routes.length?'dust':''),
    pinned:['fire','smoke'].includes(effects[shot.id]),
    effectAt:scene.clashes[0]?.position??step.focusCoord!,
  };
});

// Give the viewer time to follow the camera across the map before anyone marches.
shots.forEach((shot,i)=>{
  if(!i||shot.intro)return;
  const {screens,zoom}=cameraMove(shots[i-1],shot);
  shot.settle=Math.min(2.4,.85+screens*.7+zoom*.45);
});

export const dongZhuoFilm=makeFilm({
  chapter,shots,name:{en:'DONG ZHUO',zh:'董卓之亂'},figure:dongZhuoFigure,
  end:{years:'192 CE',title:{en:'Chang’an is lost',zh:'長安陷落'},
    text:{en:'Dong Zhuo is dead, but his generals hold the emperor. The lords who swore to save him have turned on each other.',zh:'董卓雖死，天子又落入李傕、郭汜之手。當年會盟的諸侯，早已各自相攻。'}},
  sound:{score:'/audio/music.mp3'},
});
