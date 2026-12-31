import {pieces,scoreAt,type ScoreMode} from '../engine/score';
import {ScorePlayer} from '../engine/scorePlayer';
import {useChinese,save,saved} from '../data/reader';
import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type {Playback} from '../engine/usePlayback';
import {canNarrate,narrate} from '../engine/narration';

const channels=['score','battle','narration'] as const;
const choices:ScoreMode[]=['auto','original','peace','lament','march'];

export function FilmSound({playback}:{playback:Playback}){
  const zh=useChinese();
  const {film,index,playing,speed,revision}=playback;
  const battle=useRef<HTMLAudioElement>(null);
  const [music]=useState(()=>new ScorePlayer());
  const [mode,setMode]=useState<ScoreMode>('auto');
  const score=film&&index!==null&&film.shots[index] ? scoreAt(film,index,mode) : undefined;
  const [enabled,setEnabled]=useState(()=>({
    score:saved('score',true), battle:saved('battle',true), narration:saved('guanduNarration',false)
  }));
  const [error,setError]=useState(false);
  const [retry,setRetry]=useState(0);
  const currentPiece=Object.values(pieces).find(piece=>piece.src===score?.src);
  const labels=zh?['音樂','戰場音效','旁白']:['Music','Battlefield sounds','Narration'];

  useEffect(()=>{
    save('score',enabled.score);
    save('battle',enabled.battle);
    save('guanduNarration',enabled.narration);
  },[enabled]);

  useEffect(()=>()=>music.pause(),[music]);

  useEffect(()=>{
    if (!playing || !enabled.score || !film || !score) {
      music.pause();
      return;
    }
    music.play(score.src,film.chapter.id+'-'+revision,(mode==='auto'||mode==='original') ? score.start+playback.elapsed() : 0,
      enabled.narration ? 0.21 : 0.62,()=>setError(true));
  },[music,film,index,playing,revision,enabled.score,enabled.narration,mode,retry]);

  useEffect(()=>{
    const track=battle.current;
    if (!track || !film || index===null || !playing || !enabled.battle) {
      track?.pause();
      return;
    }
    const start=film.sound.battleStart ? film.sound.battleStart(index) : film.shotStart[index];
    if (start===undefined) {track.pause();return}
    let active=true;
    const sync=()=>{
      const time=start+playback.elapsed();
      const at=track.duration>0 ? time%track.duration : time;
      if (!track.seeking && Math.abs(track.currentTime-at)>.14) track.currentTime=at;
    };
    track.volume=enabled.narration ? 0.24 : 0.49;
    track.playbackRate=speed;
    track.preservesPitch=true;
    sync();
    if(track.paused)track.play().catch(e=>{
      if(active && e.name!=='AbortError')setError(true);
    });
    const timer=window.setInterval(sync,300);
    return ()=>{active=false;window.clearInterval(timer)};
  },[film,index,playing,speed,revision,enabled.battle,enabled.narration,retry]);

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
      {enabled.score&&<select aria-label={zh?'配樂':'Soundtrack'} value={mode}
        onChange={e=>{setError(false);setMode(e.target.value as ScoreMode)}}>
        {choices.map(key=><option value={key} key={key}>
          {key==='auto'?(zh?'隨劇情':'Follow story'):key==='original'?(zh?'章節原曲':'Original chapter score'):pieces[key][zh?'zh':'en']}
        </option>)}
      </select>}
      {enabled.score&&mode==='auto'&&currentPiece&&<small>{zh?'正在播放':'Now playing'} · {currentPiece[zh?'zh':'en']}</small>}
      {error&&<button onClick={()=>{setError(false);setRetry(n=>n+1)}}>{zh?'重試音訊':'Retry audio'}</button>}
    </div>
    {film?.sound.battle&&<audio key={film.chapter.id} ref={battle}
      preload={enabled.battle?'auto':'none'} src={film.sound.battle}/>}
  </details>;
}
