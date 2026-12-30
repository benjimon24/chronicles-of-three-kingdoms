import {CHAPTERS} from '../data/chapters';
import {redCliffsCast,redCliffsFigure,redCliffsGroup} from '../data/redCliffsCast';
import {redCliffsStory} from '../data/redCliffsScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch05-chibi')!;

const night='qi-3 qi-4 qi-5 qi-6 qi-7 de-5 de-6 de-7 jg-7 jg-8 hg-3 kz-2 kz-3 kz-4 kz-5 kz-6 pt-2 pt-6 po-1 po-2 po-3 po-4 po-5 po-6 po-7 al-2 al-3 al-4 pl-1 pl-2 pl-3 pl-4 pl-5 fi-2 fi-3 fi-4'.split(' ');
// Fire, water and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  ...Object.fromEntries(night.map(id=>[id,'dusk'])),
  'fi-5':'fire','fi-6':'fire','fi-7':'fire','fi-8':'fire','fi-9':'fire','fi-10':'fire','la-1':'fire','la-3':'fire','la-5':'fire','la-6':'smoke','la-8':'smoke',
};
// The ships, camps and hills that burn, not the people beside them.
const fleet:[number,number]=[113.584,29.877], camp:[number,number]=[113.567,29.905];
const effectSites:Record<string,[number,number]>={
  'fi-5':fleet,'fi-6':fleet,'fi-7':fleet,'fi-8':fleet,'fi-9':camp,'fi-10':camp,'la-1':fleet,'la-3':[113.335,30.065],'la-5':[113.15,30.1],'la-6':[112.93,30.175],'la-8':[112.93,30.175],
};

export const redCliffsFilm=makeFilm({
  // Nobody here kills a famous rival in a fight, so no shot stops for the kill panel.
  chapter,shots:storyShots({chapter,story:redCliffsStory,cast:redCliffsCast,group:redCliffsGroup,duelOf:()=>undefined,effects,effectSites}),
  name:{en:'RED CLIFFS',zh:'赤壁之戰'},figure:redCliffsFigure,
  end:{years:'208 CE',title:{en:'One night of fire, and the empire is in three.',zh:'一夜東風，三分天下'},
    text:{en:'Cao Cao goes home without the south. Sun Quan still has the river, and Liu Bei has a chance to win a land of his own. Next they will fight over Jing Province.',zh:'曹操北歸，未得江南。孫權保住了長江，劉備也有了立足之機。接下來，三家要爭的是荊州。'}},
  sound:{score:'/audio/music.mp3'},
});
