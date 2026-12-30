import {caoCaoCast,caoCaoGroup,caoCaoFigure} from '../data/caoCaoCast';
import {caoCaoStory} from '../data/caoCaoScenes';
import {CHAPTERS} from '../data/chapters';
import {storyShots} from './dossierFilm';
import {makeFilm} from './film';

const chapter=CHAPTERS.find(ch=>ch.id==='ch03-cao-cao-revenge')!;

// The kill panel is kept for famous generals killing each other. This chapter has none: its great fights are rescues and draws.
const duelOf=()=>undefined;

// Fire and darkness come from the story. Other shots take their effect from what moves on the map.
const effects:Record<string,string>={
  'fa-3':'dusk','fa-4':'dusk','xz-7':'smoke','lb-5':'dusk','pw-4':'raid','pb-3':'dusk','pb-4':'dusk','pb-5':'fire','pb-6':'fire','pb-7':'fire','pb-8':'fire','pb-9':'fire',
  'xc-4':'dusk','dt-6':'fire',
};
// The gates burn, not the people. Lu Bu's own men set fire to the wood beside them.
const effectSites:Record<string,[number,number]>={
  'pb-5':[115.098,35.645],'pb-6':[115.078,35.630],'pb-7':[115.062,35.655],'pb-8':[115.062,35.655],'pb-9':[115.108,35.640],'dt-6':[115.665,35.115],
};

export const caoCaoFilm=makeFilm({
  chapter,shots:storyShots({chapter,story:caoCaoStory,cast:caoCaoCast,group:caoCaoGroup,duelOf,effects,effectSites}),
  name:{en:'CAO CAO’S REVENGE',zh:'曹操復仇'},figure:caoCaoFigure,
  end:{years:'195 CE',title:{en:'Cao Cao has his home back. Liu Bei has a guest.',zh:'曹操重得兗州，劉備引狼入室'},
    text:{en:'Lu Bu sleeps one town away from Liu Bei. In the west, the emperor is about to run from his captors, with no one to protect him.',zh:'呂布就住在劉備身旁的小沛。而在西方，天子正要逃出虎口，身邊卻無人護駕。'}},
  sound:{score:'/audio/music.mp3'},
});
