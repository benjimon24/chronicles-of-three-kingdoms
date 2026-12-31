import {useEffect,useState} from 'react';
import type {Playback} from '../engine/usePlayback';
import type {Film,Shot} from '../engine/film';
import type {Figure} from '../data/filmCast';
import {translated,useChinese} from '../data/reader';
import {Portrait} from './Portrait';

const groups=new Set(['Lü Boshe’s household','The rebels','The people of Xu']);

function Face({figure}:{figure:Figure}) {
  if(!groups.has(figure.name))return <Portrait name={figure.name} role={figure.role}/>;
  return <span className="figure-seal" data-long={figure.zh.length>3?'very':figure.zh.length>2||undefined} aria-hidden="true" lang="zh-Hant">{figure.zh}</span>;
}

function Speaker({figure,zh}:{figure:Figure;zh:boolean}) {
  return <figure className="film-figure" data-side={figure.side}>
    <Face figure={figure}/>
    <figcaption><strong>{zh?figure.zh:figure.name}</strong><span>{zh?figure.roleZh:figure.role}</span></figcaption>
  </figure>;
}

/** One face, or several people side by side when they share the scene. */
function Side({people,zh}:{people:Figure[];zh:boolean}) {
  const faces=people.map(f=><Speaker key={f.name} figure={f} zh={zh}/>);
  return people.length>1?<div className="film-group" data-many={people.length>3||undefined}>{faces}</div>:<>{faces}</>;
}

/** Who stands on each side of the caption. */
function sidesOf({cast:[lead,other],group}:Shot):[Figure[],Figure[]] {
  if(!group)return [[lead],other?[other]:[]];
  const joined=(f:Figure)=>group.some(g=>g.name===f.name);
  if(!joined(lead))return [[lead],group];
  return [group,other&&!joined(other)?[other]:[]];
}

/** Earlier panels still on screen above the newest one. */
const KEPT=2;

/**
 * Captions of a scene told in words. Each new panel floats in from below and lifts the older ones, which fade as they rise.
 * The shot after the run still renders them, so the last ones can drift away.
 */
export function StoryStack({film,index}:{film:Film;index:number}) {
  const talking=film.shots[index].talk!==undefined;
  const newest=talking?index:index-1, first=film.shots[newest]?.talk;
  if(first===undefined)return null;
  // One more than is visible, so the oldest has time to fade out.
  const from=Math.max(first,newest-KEPT-1);
  return <>
    <div className="story-shade" data-leaving={!talking||undefined} aria-hidden="true"/>
    <div className="story-stack" data-leaving={!talking||undefined}>
      {film.shots.slice(from,newest+1).map((shot,i)=>{
        const age=newest-from-i;
        return <div className="story-panel" key={from+i} data-age={age} aria-hidden={age>0||!talking||undefined}><div><FilmCaption film={film} shot={shot}/></div></div>;
      })}
    </div>
  </>;
}

export function FilmCaption({film,shot}:{film:Film;shot:Shot}) {
  const zh=useChinese();
  const [left,right]=sidesOf(shot);
  const [title,caption]=translated(shot.moment.id,shot.step.order);
  return <div className={'film-caption'+(shot.introduction?' introducing':'')} data-map-obstacle="">
    {!shot.introduction&&<Side people={left} zh={zh}/>}
    <div className="film-line">
      <div className="film-head">{zh?title:shot.step.label}<span>{shot.moment.order} / {film.chapter.moments.length} · {shot.step.order} / {shot.moment.steps!.length}</span></div>
      <p>{zh?caption:shot.caption}</p>
    </div>
    {!shot.introduction&&<Side people={right} zh={zh}/>}
  </div>;
}

/** Large cards for the people a shot introduces, beside the map. */
export function Introduction({shot,playback}:{shot:Shot;playback:Playback}) {
  const zh=useChinese();
  // While the map zooms in on a new place, the cards wait so they don't cover it.
  const [wait,setWait]=useState(shot.opening?undefined:0);
  // The scene clock starts after this first renders, so read it in an effect.
  useEffect(()=>{
    if(shot.opening)setWait(Math.max(0,shot.opening.to-.5-playback.elapsed())/playback.speed);
  },[shot,playback.revision]);
  if(wait===undefined)return null;
  return <div className="introduction">{shot.cast.map((f,i)=><figure key={f.name+playback.revision} data-side={f.side} style={{animationDelay:wait+i*.15+'s'}}>
    <Face figure={f}/>
    <figcaption><b lang="zh-Hant">{f.zh}</b>{!zh&&<strong>{f.name}</strong>}<span>{zh?f.roleZh:f.role}</span></figcaption>
  </figure>)}</div>;
}
