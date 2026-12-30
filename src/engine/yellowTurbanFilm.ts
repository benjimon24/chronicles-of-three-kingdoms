import {CHAPTERS} from '../data/chapters';
import type {StoryShot} from '../data/dossierScenes';
import type {Duel} from '../data/duels';
import {yellowTurbanCast,yellowTurbanGroup,yellowTurbanFigure} from '../data/yellowTurbanCast';
import {personName,yellowTurbanStory} from '../data/yellowTurbanScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch01-yellow-turbans')!;

// The kill panel stops the film, so it is kept for one deed: Guan Yu's first great kill. Captions tell the rest.
const showdowns=new Set(['pg-6']);
function duelOf({shot}:StoryShot):Duel|undefined {
  if(!showdowns.has(shot.id))return;
  const [{killer,victim}]=shot.kills!;
  return {winner:personName(killer).en,loser:personName(victim).en,verb:'kills',verbZh:'斬',killed:true};
}

// Fire and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={'ri-3':'fire','cs-3':'dusk','cs-4':'fire','dz-7':'dusk'};

export const yellowTurbanFilm=makeFilm({
  chapter,shots:storyShots({chapter,story:yellowTurbanStory,cast:yellowTurbanCast,group:yellowTurbanGroup,duelOf,effects}),
  name:{en:'YELLOW TURBANS',zh:'黃巾之亂'},figure:yellowTurbanFigure,
  end:{years:'189 CE',title:{en:'The rebels are beaten. The court is not saved.',zh:'黃巾既平，漢室未安'},
    text:{en:'The men who beat Zhang Jue now have armies and famous names. He Jin is about to call one of them to the capital: Dong Zhuo.',zh:'平定張角的將領，個個手握兵馬、名動天下。何進即將召其中一人入京：董卓。'}},
  sound:{score:'/audio/music.mp3'},
});
