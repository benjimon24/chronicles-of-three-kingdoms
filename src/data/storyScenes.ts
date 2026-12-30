import {caoCaoStory} from './caoCaoScenes';
import {dongZhuoStory} from './dongZhuoScenes';
import {emperorTigersStory} from './emperorTigersScenes';
import {fallOfLuBuStory} from './fallOfLuBuScenes';
import {guanduStory} from './guanduStoryScenes';
import {redCliffsStory} from './redCliffsScenes';
import {sleepingDragonStory} from './sleepingDragonScenes';
import type {Scene,SceneText} from './dossierScenes';
import {yellowTurbanStory} from './yellowTurbanScenes';

// Every chapter told from a research dossier. Moment IDs carry a chapter prefix, so they never clash.
export const stories=[yellowTurbanStory,dongZhuoStory,caoCaoStory,emperorTigersStory,fallOfLuBuStory,guanduStory,sleepingDragonStory,redCliffsStory];
export const storyScenes:Record<string,Scene[]>=Object.assign({},...stories.map(s=>s.scenes));
export const storyDatesZh:Record<string,string>=Object.assign({},...stories.map(s=>s.datesZh));
/** The words and sources behind one scene, or nothing for a moment from another chapter. */
export function sceneText(momentId:string,order:number):SceneText|undefined {
  for(const story of stories){
    const text=story.sceneText(momentId,order);
    if(text)return text;
  }
}
