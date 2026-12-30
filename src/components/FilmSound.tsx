import {useChinese,save,saved} from '../data/reader';
import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type {Playback} from '../engine/usePlayback';
import {canNarrate,narrate} from '../engine/narration';

const sources=['score','battle'] as const;
const channels=[...sources,'narration'] as const;
type Channel=typeof sources[number];

export function FilmSound({playback}:{playback:Playback}){
  const zh=useChinese();
  const {film,index,playing,speed,revision}=playback;
  const refs=useRef<Partial<Record<Channel,HTMLAudioElement>>>({});
  const [enabled,setEnabled]=useState(()=>({
    score:saved('score',true), battle:saved('battle',true), narration:saved('guanduNarration',false)
  }));
  const [error,setError]=useState(false);
  const [retry,setRetry]=useState(0);
  const labels=zh?['音樂','戰場音效','旁白']:['Music','Battlefield sounds','Narration'];

  /** The last jump the music was lined up with. */
  const placed=useRef('');
  useEffect(()=>{
    save('score',enabled.score);
    save('battle',enabled.battle);
    save('guanduNarration',enabled.narration);
  },[enabled]);

  useEffect(()=>{
    const tracks=Object.values(refs.current);
    return ()=>tracks.forEach(track=>track.pause());
  },[]);

  useEffect(()=>{
    if(index===null||!film){
      for(const track of Object.values(refs.current))track.pause();
      return;
    }
    let active=true;
    // Guandu’s mixes span the whole film. A shorter score starts again when it ends.
    const sync=(begin:boolean)=>{
      for(const channel of sources){
        const track=refs.current[channel];
        if(!track)continue;
        const start=channel==='battle'&&film.sound.battleStart?film.sound.battleStart(index):film.shotStart[index];
        if(start===undefined){track.pause();continue}
        const t=start+playback.elapsed();
        const at=track.duration>0&&t>track.duration?t%track.duration:t;
        if(!playing||!enabled[channel]){
          if(!track.paused)track.pause();
          continue;
        }
        track.volume=channel==='score'?(enabled.narration ? 0.21 : 0.62):(enabled.narration ? 0.24 : 0.49);
        // Music keeps its own tempo at every film speed, so it drifts from the film clock. Line it up only after a jump.
        const music=channel==='score';
        track.playbackRate=music?1:speed;
        track.preservesPitch=true;
        const jump=film.chapter.id+revision;
        if(music){
          // Before its length is known, a long film's position can't be mapped onto the loop.
          if(placed.current!==jump&&track.duration>0){placed.current=jump;track.currentTime=at}
        }else if(!track.seeking && Math.abs(track.currentTime-at)>.14)track.currentTime=at;
        if(begin && track.paused)track.play().catch(e=>{
          if(active && e.name!=='AbortError')setError(true);
        });
      }
    };
    sync(true);
    const timer=playing?window.setInterval(()=>sync(false),300):undefined;
    return ()=>{active=false;window.clearInterval(timer)};
  },[film,index,playing,speed,revision,enabled,retry]);

  useEffect(()=>{
    if(index===null||!playing||!enabled.narration)return;
    return narrate(playback,zh);
  },[index,playing,speed,revision,enabled.narration,zh]);

  return <details className="film-sound" data-film-action="">
    <summary aria-label="Sound settings" title={zh?'音訊設定':'Music, effects and narration'}>
      {error?'!':Object.values(enabled).some(Boolean)?<Volume2 size={16}/>:<VolumeX size={16}/>}
    </summary>
    <div>
      {channels.map((channel,i)=>(channel==='narration'?canNarrate():film?.sound[channel])&&<label key={channel}>
        <input type="checkbox" checked={enabled[channel]}
          onChange={()=>{setError(false);setEnabled(old=>({...old,[channel]:!old[channel]}))}}/>
        {labels[i]}
      </label>)}
      {error&&<button onClick={()=>{setError(false);setRetry(n=>n+1)}}>{zh?'重試音訊':'Retry audio'}</button>}
    </div>
    {sources.map(channel=>film?.sound[channel]&&<audio key={film.chapter.id+channel} ref={el=>{if(el)refs.current[channel]=el;else delete refs.current[channel]}}
      preload={enabled[channel]?'auto':'none'} loop={channel==='score'} src={film.sound[channel]}/>)}
  </details>;
}
