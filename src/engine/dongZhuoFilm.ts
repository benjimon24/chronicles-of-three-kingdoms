import {CHAPTERS} from '../data/chapters';
import type {Duel} from '../data/duels';
import {dongZhuoCast,dongZhuoGroup,dongZhuoFigure} from '../data/dongZhuoCast';
import {dongZhuoStory,personName} from '../data/dongZhuoScenes';
import type {StoryShot} from '../data/dossierScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch02-dong-zhuo')!;

// The kill panel stops the film, so it is kept for the great kills between famous generals. Captions tell the rest.
// Lu Bu murders Dong Zhuo, so the verb is 殺 and the slice is asked for. Guan Yu wins a fight: 斬.
const showdowns:Record<string,Pick<Duel,'verbZh'|'slice'>>={'ww-4':{verbZh:'斬'},'kd-7':{verbZh:'殺',slice:true}};
function duelOf({shot}:StoryShot):Duel|undefined {
  const showdown=showdowns[shot.id];
  if(!showdown)return;
  const [{killer,victim}]=shot.kills!;
  return {winner:personName(killer).en,loser:personName(victim).en,verb:'kills',killed:true,...showdown};
}

// Fire and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'hj-5':'fire','px-1':'dusk','px-2':'dusk','sj-3':'raid','sj-4':'raid','lb-4':'dusk','lu-6':'dusk','lu-8':'dusk',
  'bl-4':'fire','ch-3':'dusk','ch-4':'dusk','sl-2':'dusk','sl-6':'smoke','js-1':'dusk','kd-5':'dusk','wy-4':'fire','wy-7':'dusk',
};
// Luoyang burns while Lu Bu is away at the tombs.
const effectSites:Record<string,[number,number]>={'bl-4':[112.596,34.732]};
const shots=storyShots({chapter,story:dongZhuoStory,cast:dongZhuoCast,group:dongZhuoGroup,duelOf,effects,effectSites});

export const dongZhuoFilm=makeFilm({
  chapter,shots,name:{en:'DONG ZHUO',zh:'董卓之亂'},figure:dongZhuoFigure,
  end:{years:'192 CE',title:{en:'Chang’an is lost',zh:'長安陷落'},
    text:{en:'Dong Zhuo is dead, but his generals hold the emperor. The lords who swore to save him have turned on each other.',zh:'董卓雖死，天子又落入李傕、郭汜之手。當年會盟的諸侯，早已各自相攻。'}},
  sound:{score:'/audio/music.mp3'},
});
