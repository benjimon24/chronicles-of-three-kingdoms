import {CLOSE_ZOOM,type StoryShot,type buildStory} from '../data/dossierScenes';
import type {Duel} from '../data/duels';
import type {Figure} from '../data/filmCast';
import type {ChapterData} from '../types/atlas';
import {scenePainting} from '../data/paintings';
import {cameraMove,middleOf,openWide,type Opening,type Shot} from './film';

interface Staging {
  chapter:ChapterData;
  story:ReturnType<typeof buildStory>;
  cast:(index:number)=>Figure[];
  group?:(index:number)=>Figure[]|undefined;
  duelOf:(entry:StoryShot)=>Duel|undefined;
  /** Fire, smoke and darkness by shot ID. Other shots take their effect from what moves on the map. */
  effects:Record<string,string>;
  /** Where something burns, when that is not where the scene's lead ends up. */
  effectSites?:Record<string,[number,number]>;
}
/** A dossier's sections open wide for long enough to find the place, and the scene grows to fit. */
export const storyOpening:Opening={hold:1.2,zoom:2.8,longer:true};
/** Film shots for a chapter told from a dossier. */
export const storyShots=(staging:Staging):Shot[]=>openWide(stageShots(staging),storyOpening);
/** The same shots before their wide openings, for a film that mixes them with others. */
export function stageShots({chapter,story,cast,group,duelOf,effects,effectSites={}}:Staging):Shot[] {
  const shots=story.shots.map((entry,i):Shot=>{
    const {shot,momentId,order}=entry;
    const moment=chapter.moments.find(m=>m.id===momentId)!;
    const scene=story.scenes[momentId][order-1];
    const step=moment.steps![order-1];
    const art=scenePainting(momentId.split('-')[0]+'-'+shot.id);
    return {
      moment,step,center:middleOf(scene.points),points:scene.points,zoom:CLOSE_ZOOM,places:scene.places,
      seconds:shot.seconds,caption:shot.caption.en,intro:order===1?2.25:0,illustration:!!art,art,
      duel:duelOf(entry),cast:cast(i),group:group?.(i),introduction:!!shot.introduces,
      effect:effects[shot.id]??(scene.clashes.length?'clash':scene.routes.length?'dust':''),
      land:scene.territories.some(t=>t.change),
      pinned:['fire','smoke'].includes(effects[shot.id]),
      effectAt:effectSites[shot.id]??scene.clashes[0]?.position??step.focusCoord!,
    };
  });
  // Give the viewer time to follow the camera across the map before anyone marches.
  shots.forEach((shot,i)=>{
    if(!i||shot.intro)return;
    const {screens,zoom}=cameraMove(shots[i-1],shot);
    shot.settle=Math.min(2.4,.85+screens*.7+zoom*.45);
  });
  return shots;
}
