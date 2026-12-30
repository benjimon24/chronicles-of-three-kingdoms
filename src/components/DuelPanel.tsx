import {useEffect,useRef} from 'react';
import {duelFrame,isSliced} from '../data/duels';
import {useChinese} from '../data/reader';
import {duelEnd} from '../engine/film';
import type {Playback} from '../engine/usePlayback';
import {Portrait,hasPortrait} from './Library';

/** The victor and the beaten commander flash in from each side when the blow lands. */
export function DuelPanel({playback}:{playback:Playback}) {
  const {film,shot,playing,revision,speed}=playback;
  const zh=useChinese();
  const root=useRef<HTMLDivElement>(null);
  const duel=shot?.duel;
  useEffect(()=>{
    const el=root.current;
    if(!el||!shot?.duel)return;
    const sliced=isSliced(shot.duel);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame=0;
    const update=()=>{
      const f=duelFrame(playback.elapsed(),duelEnd(shot),sliced);
      // Without motion the panels simply appear, already crossed out.
      const still=(n:number)=>reduce?Number(n>.5):n;
      el.style.setProperty('--winner',String(still(f.winner)));
      el.style.setProperty('--loser',String(still(f.loser)));
      el.style.setProperty('--strike',String(reduce?1:f.strike));
      el.style.setProperty('--cross',String(reduce?1:f.cross));
      el.style.setProperty('--split',String(reduce?Number(sliced):f.split));
      el.style.setProperty('--blade',String(reduce?0:f.blade));
      el.style.setProperty('--flash',String(reduce?0:f.flash));
      el.style.visibility=f.winner?'visible':'hidden';
      if(playing)frame=requestAnimationFrame(update);
    };
    update();
    return ()=>cancelAnimationFrame(frame);
  },[shot,playing,revision,speed]);
  if(!film||!shot||!duel)return null;
  const index=film.shots.indexOf(shot);
  const side=(name:string,won:boolean)=>{
    const f=film.figure(name,index);
    const face=hasPortrait(name)?<Portrait name={name}/>:<span className="duel-seal" lang="zh-Hant">{f.zh}</span>;
    return <figure className={won?'duel-winner':'duel-loser'} data-side={f.side}>
      {!won&&isSliced(duel)?<>
        <div className="duel-half duel-upper">{face}</div><div className="duel-half duel-lower">{face}</div>
        <i className="duel-blade"/>
      </>:face}
      {!won&&duel.killed&&<><i className="duel-cut"/><i className="duel-cut duel-cross"/></>}
      <figcaption>
        <b lang="zh-Hant">{f.zh}</b>
        {won?<strong>{zh?duel.verbZh:f.name+' '+duel.verb}</strong>:!zh&&<strong>{f.name}</strong>}
      </figcaption>
    </figure>;
  };
  // The caption already says this, so screen readers skip the panel.
  return <div className="duel" ref={root} aria-hidden="true" key={index}>
    <div className="duel-flash"/>{side(duel.winner,true)}{side(duel.loser,false)}
  </div>;
}
