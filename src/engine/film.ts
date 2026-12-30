import {DUEL_SECONDS,type Duel} from '../data/duels';
import type {Figure} from '../data/filmCast';
import type {BilingualName,ChapterData,MomentStep,StoryMoment} from '../types/atlas';

// What every chapter film is made of, whichever chapter it tells.
export type Point=[number,number];
export interface Shot {
  moment:StoryMoment; step:MomentStep;
  center:Point; points:Point[]; zoom:number;
  seconds:number; caption:string; intro:number; illustration:boolean;
  /** A picture shown instead of the map, for a scene that happens indoors. */
  art?:{src:string;alt:string};
  duel?:Duel;
  /** Who is on screen. The first leads, the second is the other party. */
  cast:Figure[];
  /** Several people together in one place, shown side by side. It takes the lead's side of the caption, or the other side if the lead faces them. */
  group?:Figure[];
  /** The shot introduces its cast, so their faces fill the screen instead of flanking the caption. */
  introduction?:boolean;
  /** Weather and battle effect drawn over the map, and where it sits when it follows no route. */
  effect:string; effectAt:Point; rain?:boolean;
  /** Keeps the effect at `effectAt` even when armies are moving. */
  pinned?:boolean;
  /** Towns and passes named for this film only. */
  places?:{name:BilingualName;coordinates:Point}[];
  /** Index of the first shot in a run told in words while nothing moves on the map. Its captions stack up. */
  talk?:number;
  /** Seconds the camera needs to arrive. Armies set off after that. */
  settle?:number;
  /** A section that begins somewhere new opens on this wider view, then zooms in between these two seconds. */
  opening?:{center:Point;points:Point[];zoom:number;from:number;to:number};
  /** Land spreads or falls during the shot, so there is something to watch. */
  land?:boolean;
}
export interface Film {
  chapter:ChapterData; shots:Shot[]; shotStart:number[]; runtime:number;
  /** Short name on the title cards. */
  name:BilingualName;
  end:{years:string;title:BilingualName;text:BilingualName};
  /** `score` loops when it is shorter than the film. A film without recorded battle sound has no `battle`. A scene with none has no start. */
  sound:{score:string;battle?:string;battleStart?:(index:number)=>number|undefined};
  figure:(name:string,index:number)=>Figure;
}

// A fire on the map is something to watch, so it is not quiet either.
// A picture covers the map, and the story panels with it, so those scenes keep the caption bar.
const quiet=(s:Shot)=>!s.art&&!s.illustration&&!s.introduction&&!s.pinned&&!s.land&&!s.duel&&!s.step.routeId&&!s.step.clashId;

/** Marks runs of two or more quiet shots within one moment. */
function markTalk(shots:Shot[]):Shot[] {
  const joins=(i:number)=>i>0&&i<shots.length&&quiet(shots[i-1])&&quiet(shots[i])&&shots[i-1].moment===shots[i].moment;
  let first=0;
  return shots.map((s,i)=>{
    if(!joins(i))first=i;
    return joins(i)||joins(i+1)?{...s,talk:first}:s;
  });
}

export function makeFilm(film:Omit<Film,'shotStart'|'runtime'>):Film {
  let runtime=0;
  const shotStart=film.shots.map(s=>{const start=runtime;runtime+=s.seconds;return start});
  return {...film,shots:markTalk(film.shots),shotStart,runtime};
}

export function middleOf(points:Point[]):Point {
  const middle=(axis:0|1)=>{
    const values=points.map(p=>p[axis]);
    return (Math.min(...values)+Math.max(...values))/2;
  };
  return [middle(0),middle(1)];
}

/** Second at which the victory panel is gone again. */
export const duelEnd=(shot:Shot)=>shot.duel?.first?(shot.intro||.4)+DUEL_SECONDS:shot.seconds;

export function travel(shot:Shot,t:number){
  const first=shot.duel?.first;
  const delay=first?duelEnd(shot):shot.opening?.to??(shot.intro||shot.settle||.85);
  const p=Math.max(0,Math.min(1,(t-delay)/(shot.seconds-delay-(shot.duel&&!first?DUEL_SECONDS:1.15))));
  return p*p*(3-2*p);
}

// Mercator world size is 512 pixels at zoom zero. Reserve space below for subtitles.
export function cameraFrame(shot:Pick<Shot,'center'|'points'|'zoom'|'talk'>,width:number,height:number){
  const y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  const [lon,lat]=shot.center;
  const dx=Math.max(...shot.points.map(p=>Math.abs(p[0]-lon)/360));
  const dy=Math.max(...shot.points.map(p=>Math.abs(y(p[1])-y(lat))));
  const bottom=Math.min(height*.32,width<620?178:160);
  const xRoom=Math.max(60,width/2-Math.min(width*.23,175));
  const yRoom=Math.max(45,(height-bottom)/2-72);
  const zoom=Math.max(3.4,Math.min(shot.zoom,Math.log2(Math.min(xRoom/dx,yRoom/dy)/512)));
  // Stacked captions need more room, so lift the scene as far as its points allow.
  // On a phone the map key fills the top corner, so stop below it.
  const key=width<620?52:0;
  const lift=shot.talk===undefined?0:Math.max(0,Math.min(height*.2,yRoom-key-dy*512*2**zoom));
  return {center:shot.center,zoom,offset:[0,-bottom/2-lift] as Point};
}

/** Screens crossed and zoom steps between two views on a desktop map. */
export function cameraMove(from:Shot,to:Shot){
  const [a,b]=[from,to].map(s=>cameraFrame(s,1280,650));
  const scale=512*2**Math.min(a.zoom,b.zoom)/360;
  return {
    screens:Math.hypot(b.center[0]-a.center[0],(b.center[1]-a.center[1])*1.22)*scale/1280,
    zoom:Math.abs(b.zoom-a.zoom),
  };
}

const LUOYANG:Point=[112.596,34.732];
/** The widest a section opening gets, close enough to tell the regions apart. */
const WIDE_ZOOM=5.3;
export interface Opening {hold:number;zoom:number;longer:boolean}
/**
 * When a section begins in another part of the map, start wide enough to show the new place, the last one and the capital.
 * The wide view waits behind the title card. `longer` adds the time this takes to the scene.
 */
export function openWide(shots:Shot[],timing:Opening|((shot:Shot)=>Opening)):Shot[] {
  return shots.map((shot,i)=>{
    const {hold,zoom,longer}=typeof timing==='function'?timing(shot):timing;
    if(!shot.intro||shot.illustration)return shot;
    const last=shots[i-1], close=cameraFrame(shot,1280,650).zoom;
    // Already wide, or still in the same place.
    if(close<WIDE_ZOOM+.9)return shot;
    if(last){
      const move=cameraMove(last,shot);
      if(move.screens<.35&&move.zoom<1.5)return shot;
    }
    const points=[...shot.points,LUOYANG,...last?[last.center]:[]];
    const from=shot.intro+hold;
    return {...shot,seconds:shot.seconds+(longer?hold+zoom:0),
      opening:{center:middleOf(points),points,zoom:WIDE_ZOOM,from,to:from+zoom}};
  });
}

export function locateTime(film:Film,time:number){
  const t=Math.max(0,Math.min(film.runtime,time));
  const next=film.shotStart.findIndex(start=>start>t);
  const index=(next<0?film.shots.length:next)-1;
  return {index,offset:t-film.shotStart[index]};
}
