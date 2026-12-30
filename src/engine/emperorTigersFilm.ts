import {CHAPTERS} from '../data/chapters';
import {emperorTigersCast,emperorTigersGroup,emperorTigersFigure} from '../data/emperorTigersCast';
import {emperorTigersStory} from '../data/emperorTigersScenes';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch04-emperor-and-tigers')!;

// The kill panel is kept for famous generals killing each other. No one that famous dies in a duel here.
const duelOf=()=>undefined;

// Fire and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'gq-4':'fire','rc-2':'smoke','xh-4':'dusk','xh-5':'dusk','xh-6':'dusk','dr-6':'dusk','dr-7':'dusk','sc-1':'dusk','sc-4':'fire','st-7':'dusk',
  'se-3':'fire','se-4':'dusk','se-5':'dusk','br-6':'dusk','wc-3':'dusk','wc-4':'fire','wc-5':'fire','wc-6':'fire','wc-7':'dusk','ys-8':'dusk','ys-5':'fire','sh-6':'fire',
};
// The palace, camps and city burn, not the people beside them.
const effectSites:Record<string,[number,number]>={
  'gq-4':[108.96,34.345],'rc-2':[112.596,34.75],'sc-4':[118.50,31.63],'se-3':[120.24,30.215],'wc-4':[112.585,33.05],'wc-5':[112.585,33.05],'wc-6':[112.585,33.05],
  'ys-5':[117.79,33.90],'sh-6':[116.79,32.565],
};

export const emperorTigersFilm=makeFilm({
  chapter,shots:storyShots({chapter,story:emperorTigersStory,cast:emperorTigersCast,group:emperorTigersGroup,duelOf,effects,effectSites}),
  name:{en:'THE EMPEROR AND THE TIGERS',zh:'天子與群虎'},figure:emperorTigersFigure,
  end:{years:'197 CE',title:{en:'The pit is dug. The tiger is Lu Bu.',zh:'陷阱已成，只待猛虎'},
    text:{en:'Cao Cao has the emperor. Liu Bei is back beside the man who robbed him. Next they will close in on Lu Bu.',zh:'曹操手握天子，劉備又回到奪走他徐州的人身旁。下一個，就輪到呂布了。'}},
  sound:{score:'/audio/music.mp3'},
});
