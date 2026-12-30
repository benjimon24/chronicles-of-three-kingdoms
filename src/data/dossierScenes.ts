import type {
  ArmyUnit,ArmyUnitKind,ArmyUnitStatus,BattleClash,BilingualName,CampaignRoute,EvidenceType,FactionId,
  MomentStep,OwnershipSpan,RouteKind,StoryMoment,TerritoryZone,Flood} from '../types/atlas';
import {sectionPainting} from './paintings';
import {cameraFrame,middleOf} from '../engine/film';
import {CHARACTERS_BY_ID} from './characters';

// Turns a researched dossier into scenes the map and film can play. Story text is edited in the dossier, never here.
type Point=[number,number];
export interface Place {name:BilingualName;coordinates:Point}
interface Post {place:string;coordinates:Point;status:ArmyUnitStatus}
interface Force {id:string;commanders:string[];factionId:FactionId;kind:ArmyUnitKind;start:Post;end:Post;routeId?:string;evidence:EvidenceType}
interface Citation {sourceId:string;passage:string}
interface DossierShot {
  id:string;focus:string;introduces?:string[];label:BilingualName;caption:BilingualName;seconds:number;eventIds:string[];
  evidence:EvidenceType;quoteId?:string;note?:string;kills?:{killer:string;victim:string;basis:string}[];
  map:{
    forces:Force[];
    routes:{id:string;kind:RouteKind;waypoints:Point[];basis:string}[];
    clashes:{attackerId:string;defenderId:string;place:string}[];
    /** Towns and passes to name, and points to keep in view besides the armies. */
    places?:Place[];frame?:Point[];
    /** The camera moves for this scene even when it could share the view before it. */
    newView?:boolean;
  };
}
interface Dossier {
  sources:{id:string;work:string;locator:string;url:string}[];
  people:{id:string;name:BilingualName}[];
  events:{id:string;citations:Citation[]}[];
  quotes:{id:string;citation:Citation}[];
  moments:{id:string;order:number;title:BilingualName;turn:{choice:string};cast:{personId:string}[];shots:DossierShot[]}[];
}

export interface Scene {
  armies:ArmyUnit[];routes:CampaignRoute[];clashes:BattleClash[];step:MomentStep;
  territories:TerritoryZone[];owners:Record<string,OwnershipSpan>;flood?:Flood;
  /** Everything the camera keeps in view, shared by neighboring scenes. */
  points:Point[];places:Place[];
}

export interface SceneSource {label:string;url:string;passage:string}
export interface SceneText {
  label:BilingualName;caption:BilingualName;evidence:EvidenceType;note?:string;sources:SceneSource[];
}
export interface StoryShot {shot:DossierShot;momentId:string;order:number}
export type StoryDate=[momentId:string,year:number,en:string,zh:string];
/** Whose colors a force carries, when its faction in the records does not settle it. The emperor's own is 'court'. */
export type Camp='court'|'dong'|'yuan'|'turban'|'lu'|'tao'|'huai'|'biao'|undefined;

const kinds:Record<ArmyUnitKind,BilingualName>={
  infantry:{en:'Troops',zh:'部眾'},cavalry:{en:'Riders',zh:'騎兵'},navy:{en:'Boats',zh:'船隊'},
  supply:{en:'People on the move',zh:'百姓'},garrison:{en:'In residence',zh:'駐留'},
};

/** The closest view in the film. One limit for every scene, so the map does not zoom in just because someone moves. */
export const CLOSE_ZOOM=10.7;
/** How much wider a scene may be shown so that it can share its neighbors' view. */
const SHARE_ZOOM=1;
/** Width of a degree of longitude in pixels, on a map as narrow as a phone's. */
function pixelsPerDegree(points:Point[]) {
  const size=(axis:0|1)=>Math.max(...points.map(p=>p[axis]))-Math.min(...points.map(p=>p[axis]));
  return Math.min(512*2**CLOSE_ZOOM/360,420/Math.max(size(0),size(1)*1.9,1e-6));
}

/** An ID such as 'dong:hua-xiong' gives the force its camp's color. */
const inCamp=(camp:Camp,id:string)=>camp==='court'?'court':camp&&!id.startsWith(camp+':')?camp+':'+id:id;

/** People and shots of one dossier. The dossier has its own checker (reviewing-a-scenario/check-dossier.mjs). */
export function openDossier(file:unknown,names:Record<string,BilingualName>={}) {
  const dossier=file as Dossier;
  const people=new Map(dossier.people.map(p=>[p.id,names[p.id]??{
    // The dossier explains some names in brackets. The map has room only for the name.
    en:p.name.en.replace(/ \(.*\)$/,''),zh:p.name.zh.replace(/（.*）$/,''),
  }]));
  function personName(id:string):BilingualName {
    const name=people.get(id);
    if(!name)throw new Error('dossier has no person '+id);
    return name;
  }

  const allShots=dossier.moments.flatMap(m=>m.shots);
  const position=new Map(allShots.map((s,i)=>[s.id,i]));
  /** Film position of a dossier shot, from zero. */
  function shotIndex(id:string):number {
    const i=position.get(id);
    if(i===undefined)throw new Error('dossier has no shot '+id);
    return i;
  }
  /** Film positions from one shot up to, but not including, another. */
  const from=(id:string,until?:string)=>[shotIndex(id),until?shotIndex(until):Infinity] as const;
  return {dossier,allShots,personName,shotIndex,from};
}
export const within=(i:number,[a,b]:readonly [number,number])=>i>=a&&i<b;

export interface StoryPlan {
  /** Put before each moment's ID, so moments from different chapters never clash. */
  prefix:string;
  campOf:(force:Pick<Force,'commanders'|'factionId'>,i:number)=>Camp;
  control:(i:number)=>Pick<Scene,'territories'|'owners'|'flood'>;
  dates:StoryDate[];
  /** Places on the main map that matter in each moment. */
  sites:Record<string,string[]>;
  /** Names for forces that march without a named commander. */
  unnamed?:(forceId:string,i:number)=>BilingualName|undefined;
}
export function buildStory({dossier,allShots,personName,shotIndex}:ReturnType<typeof openDossier>,{prefix,campOf,control,dates,sites,unnamed}:StoryPlan) {
  const momentId=(id:string)=>prefix+id;
  const joined=(names:string[],comma:string,and:string)=>
    names.length<3?names.join(and):names.slice(0,-1).join(comma)+and+names.at(-1);
  const label=(ids:string[]):BilingualName=>{
    const names=ids.map(personName);
    return {en:joined(names.map(n=>n.en),', ',' & '),zh:names.map(n=>n.zh).join('、')};
  };
  const nameOf=(force:Force,i:number):BilingualName=>{
    if(force.commanders.length)return label(force.commanders);
    const name=unnamed?.(force.id,i);
    if(!name)throw new Error('no name written for the leaderless force '+force.id);
    return name;
  };
  const leadOf=({focus,map:{forces}}:DossierShot)=>
    forces.find(f=>f.commanders[0]===focus)??forces.find(f=>f.commanders.includes(focus))??forces[0];
  /** Two forces that finish closer than this, in degrees, are still fighting. Farther apart, one has broken away. */
  const MEETING=.037;
  /**
   * People in one scene often share a building or fight face to face. Set them side by side where they finish,
   * just far enough apart to read as separate flags at the zoom that fits the shot. Routes still start at the true place.
   * Returns where each force finishes and which pairs meet there.
   */
  function arrange(shot:DossierShot,pixels:number) {
    const {forces}=shot.map;
    const gap=76/pixels;
    const nodes=new Map(forces.map(f=>[f.id,{x:f.end.coordinates[0],y:f.end.coordinates[1]*1.22,from:f.start.coordinates[0],fixed:false}]));
    const node=(id:string)=>{
      const n=nodes.get(id);
      if(!n)throw new Error(shot.id+' has no force '+id);
      return n;
    };
    // Each army can stand in only one duel marker. When several riders attack one man, the leading one is drawn in it.
    // After a chase the two are far apart, so there is no meeting to mark.
    const lead=leadOf(shot);
    const pairs=[...shot.map.clashes].sort((a,b)=>Number(b.attackerId===lead.id)-Number(a.attackerId===lead.id)).filter(c=>{
      const a=node(c.attackerId), b=node(c.defenderId);
      if(a.fixed||b.fixed||Math.hypot(a.x-b.x,a.y-b.y)>MEETING)return false;
      const middle=(a.x+b.x)/2, way=Math.sign(a.from-a.x)||(a.x>b.x?1:-1);
      // The attacker stands on the side they rode in from.
      a.x=middle+way*gap/2;b.x=middle-way*gap/2;
      a.fixed=b.fixed=true;
      // Nobody else stands inside the marker. They keep to the side where they finish, or else the side they came from.
      let turn=1;
      for(const n of nodes.values())if(!n.fixed&&Math.abs(n.x-middle)<gap*1.5&&Math.abs(n.y-a.y)<gap){
        // Someone who flees the duel itself is kept on the side they run to.
        const side=[n.x,n.from].map(x=>x-middle).filter(x=>Math.abs(x)>gap*.2).map(Math.sign)[0]??(turn=-turn);
        // The small extra keeps people on the same side in their true order.
        n.x=middle+side*gap*1.5+(n.x-middle)*.01;
      }
      return true;
    });
    // Flags that crowd each other move apart without ever passing each other.
    const all=[...nodes.values()].sort((a,b)=>a.x-b.x);
    for(let round=0;round<200;round++){
      let settled=true;
      all.forEach((a,i)=>all.slice(i+1).forEach(b=>{
        if(a.fixed&&b.fixed)return;
        const need=Math.sqrt(Math.max(0,gap**2-(a.y-b.y)**2)), have=b.x-a.x;
        if(!need||have>=need*.995)return;
        settled=false;
        const push=(need-have)/(a.fixed||b.fixed?1:2);
        if(!a.fixed)a.x-=push;
        if(!b.fixed)b.x+=push;
      }));
      if(settled)break;
    }
    return {pairs,finish:(f:Force):Point=>[node(f.id).x,f.end.coordinates[1]]};
  }
  const pointsOf=({map}:DossierShot)=>[
    ...map.forces.flatMap(f=>[f.start.coordinates,f.end.coordinates]),...map.routes.flatMap(r=>r.waypoints),...map.frame??[],
  ];
  const fitted=(points:Point[])=>cameraFrame({points,center:middleOf(points),zoom:CLOSE_ZOOM},1280,650).zoom;
  /** Neighboring scenes in one area share a view, so the camera moves only when the story does. */
  const views=allShots.reduce<{shots:DossierShot[];points:Point[];closest:number}[]>((all,shot)=>{
    const own=pointsOf(shot), view=all.at(-1), zoom=fitted(own);
    if(view&&!shot.map.newView){
      const points=[...view.points,...own], closest=Math.max(view.closest,zoom);
      if(fitted(points)>=closest-SHARE_ZOOM){Object.assign(view,{points,closest});view.shots.push(shot);return all}
    }
    return [...all,{shots:[shot],points:own,closest:zoom}];
  },[]);
  const viewOf=new Map(views.flatMap(v=>v.shots.map(s=>[s.id,v] as const)));
  function buildScene(shot:DossierShot,order:number):Scene {
    const i=shotIndex(shot.id);
    const view=viewOf.get(shot.id)!;
    const {pairs,finish}=arrange(shot,pixelsPerDegree(view.points)), lead=leadOf(shot);
    const {forces}=shot.map;
    const unitId=(id:string)=>{
      const force=forces.find(f=>f.id===id);
      if(!force)throw new Error(shot.id+' has no force '+id);
      return inCamp(campOf(force,i),id);
    };
    const routes=shot.map.routes.map(r=>{
      const force=forces.find(f=>f.routeId===r.id);
      if(!force)throw new Error(shot.id+' has an unused route '+r.id);
      const camp=campOf(force,i);
      // A force may stop short of its destination to leave room for another flag. Leave out the road beyond that point.
      const end=r.waypoints.at(-1)!, stop=finish(force), road=r.waypoints.slice(0,-1);
      const away=(p:Point)=>Math.hypot(p[0]-end[0],p[1]-end[1]);
      while(road.length>1&&away(road.at(-1)!)<=away(stop)*1.1)road.pop();
      const waypoints=[...road,stop];
      return {force,route:{
        id:(camp?camp+':':'')+shot.id+':'+r.id,label:nameOf(force,i),factionId:force.factionId,kind:r.kind,waypoints,
        curvature:.1,commanderIds:camp==='court'?[]:force.commanders,summary:force.start.place+' to '+force.end.place,
        activeMomentIds:[] as string[],
      } satisfies CampaignRoute};
    }).sort((a,b)=>Number(b.force===lead)-Number(a.force===lead));
    const armies=forces.map((f):ArmyUnit=>({
      id:unitId(f.id),name:kinds[f.kind],factionId:f.factionId,kind:f.kind,commanderId:f.commanders[0],
      commanderLabel:nameOf(f,i),status:f.end.status,
      ...f.end.status==='routed'&&f.start.status!=='routed'&&shot.kills?.some(k=>f.commanders.includes(k.victim))?{falls:true as const}:{},position:finish(f),
      routeId:routes.find(r=>r.force===f)?.route.id,summary:f.end.place+'.',evidence:f.evidence,
    }));
    const clashes=pairs.map((c):BattleClash=>{
      // The marker draws its first army on the left, so put whoever stands farther west there.
      const [attacker,defender]=[c.attackerId,c.defenderId].map(id=>armies.find(a=>a.id===unitId(id))!).sort((a,b)=>a.position[0]-b.position[0]);
      const at=(axis:0|1)=>(attacker.position[axis]+defender.position[axis])/2;
      return {
        id:shot.id+'-'+c.attackerId+'-'+c.defenderId,label:shot.label,position:[at(0),at(1)],
        attackerId:attacker.id,defenderId:defender.id,attackerLabel:attacker.commanderLabel.en,defenderLabel:defender.commanderLabel.en,
        outcome:shot.label.en,summary:c.place,evidence:shot.evidence,
      };
    });
    const points=[...armies.map(a=>a.position),...routes.flatMap(r=>r.route.waypoints),...shot.map.frame??[]];
    return {
      armies,routes:routes.map(r=>r.route),clashes,points,...control(i),
      places:[...new Map(view.shots.flatMap(s=>s.map.places??[]).map(p=>[p.name.en,p])).values()],
      step:{order,label:shot.label.en,text:shot.caption.en,focusCoord:armies.find(a=>a.id===unitId(lead.id))!.position,
        armyId:unitId(lead.id),routeId:routes[0]?.route.id,clashId:clashes[0]?.id},
    };
  }

  const scenes:Record<string,Scene[]>=Object.fromEntries(dossier.moments.map(m=>{
    const id=momentId(m.id);
    const list=m.shots.map((s,j)=>buildScene(s,j+1));
    for(const scene of list)scene.routes=scene.routes.map(r=>({...r,activeMomentIds:[id],highlightMomentIds:[id]}));
    return [id,list];
  }));
  // Flags spread out a little from their true places, so a shared view covers where they end up.
  const built=dossier.moments.flatMap(m=>m.shots.map((s,j)=>[viewOf.get(s.id)!,scenes[momentId(m.id)][j]] as const));
  for(const view of views){
    const shared=built.filter(([v])=>v===view).map(([,scene])=>scene);
    const points=shared.flatMap(s=>s.points);
    for(const scene of shared)scene.points=points;
  }
  const routes=Object.values(scenes).flatMap(list=>list.flatMap(s=>s.routes));

  const work=new Map(dossier.sources.map(s=>[s.id,s]));
  /** The words and sources behind one scene, or nothing for a moment from another chapter. */
  function sceneText(id:string,order:number):SceneText|undefined {
    const shot=dossier.moments.find(m=>momentId(m.id)===id)?.shots[order-1];
    if(!shot)return;
    const quote=dossier.quotes.find(q=>q.id===shot.quoteId);
    const cited=[...(quote?[quote.citation]:[]),...dossier.events.filter(e=>shot.eventIds.includes(e.id)).flatMap(e=>e.citations)];
    // One link for each work, at the first passage that supports the scene.
    const sources=[...new Map([...cited].reverse().map(c=>[c.sourceId,c])).values()].reverse().map(({sourceId,passage})=>{
      const s=work.get(sourceId);
      if(!s)throw new Error(shot.id+' cites an unknown source '+sourceId);
      return {label:s.work+' '+s.locator,passage,url:s.url+'#:~:text='+encodeURIComponent(passage.split('…')[0])};
    });
    return {label:shot.label,caption:shot.caption,evidence:shot.evidence,note:shot.note,sources};
  }

  const moments:StoryMoment[]=dossier.moments.map((m,i)=>{
    const id=momentId(m.id), list=scenes[id];
    const date=dates.find(d=>d[0]===m.id);
    if(!date)throw new Error('no date written for moment '+m.id);
    const [,year,dateLabel]=date;
    const count=(e:EvidenceType)=>m.shots.filter(s=>s.evidence===e).length;
    const evidence=(['literary','documented','disputed','reconstructed'] as const).reduce((best,e)=>count(e)>count(best)?e:best);
    return {
      id,order:i+1,year,dateLabel,title:m.title,evidence,summary:m.turn.choice,illustration:sectionPainting(id),
      focusCenter:list[0].step.focusCoord!,focusZoom:8,steps:list.map(s=>s.step),clashes:list.flatMap(s=>s.clashes),
      // The overview lists everyone who appears, as they stand when last seen.
      armies:[...new Map(list.flatMap(s=>s.armies.map(a=>[a.id,a] as const))).values()],
      keyLocationIds:Object.keys(sites).filter(site=>sites[site].includes(m.id)),
      keyCharacterIds:m.cast.map(c=>c.personId).filter(p=>p in CHARACTERS_BY_ID),perspectives:[],
    };
  });
  const shots=dossier.moments.flatMap(m=>m.shots.map((shot,j)=>({shot,momentId:momentId(m.id),order:j+1})));
  return {scenes,routes,moments,shots,sceneText,datesZh:Object.fromEntries(dates.map(([,,en,zh])=>[en,zh]))};
}
