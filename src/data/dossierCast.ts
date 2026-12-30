import type {BilingualName,FactionId} from '../types/atlas';
import type {Camp,StoryShot} from './dossierScenes';
import type {Figure} from './filmCast';

export type Role=[en:string,zh:string];
interface CastPlan {
  personName:(id:string)=>BilingualName;
  shotIndex:(id:string)=>number;
  campOf:(force:{commanders:string[];factionId:FactionId},i:number)=>Camp;
  /** What the viewer needs to know about each person in order to follow the scene. */
  roles:Record<string,Role>;
  /** Roles that change, from the named shot onward. */
  changes:[from:string,person:string,role:Role][];
  houses:Record<string,'wei'|'shu'|'wu'>;
  /** Shots whose pair is not simply the acting person and the first other name in the caption. */
  pairs:Record<string,string>;
  /** Shots where several people stand together, so all their faces show side by side. */
  together?:Record<string,string>;
}
/** Works out who is on screen in each shot of a dossier, and what to call them. */
export function buildCast(shots:StoryShot[],{personName,shotIndex,campOf,roles,changes,houses,pairs,together={}}:CastPlan) {
  const idOf=new Map(Object.keys(roles).map(id=>[personName(id).en,id]));
  function figure(name:string,index:number):Figure {
    const id=idOf.get(name);
    if(!id)throw new Error('no role written for '+name);
    const [role,roleZh]=changes.reduce<Role>((now,[from,who,next])=>who===id&&index>=shotIndex(from)?next:now,roles[id]);
    const factionId:FactionId=houses[id]??'han';
    const camp=campOf({commanders:[id],factionId},index);
    const side=camp==='yuan'?'han':camp??(houses[id]??'lord');
    return {name,role,zh:personName(id).zh,roleZh,side};
  }
  function cast(index:number):Figure[] {
    const {shot}=shots[index];
    const {en}=shot.caption;
    const mentioned=[...idOf].filter(([name,id])=>id!==shot.focus&&en.includes(name)).sort(([a],[b])=>en.indexOf(a)-en.indexOf(b));
    const other=shot.kills?.find(k=>k.killer===shot.focus)?.victim??mentioned[0]?.[1];
    const ids=shot.introduces??pairs[shot.id]?.split(' ')??(other?[shot.focus,other]:[shot.focus]);
    return ids.map(id=>figure(personName(id).en,index));
  }
  function group(index:number):Figure[]|undefined {
    return together[shots[index].shot.id]?.split(' ').map(id=>figure(personName(id).en,index));
  }
  return {figure,cast,group};
}
