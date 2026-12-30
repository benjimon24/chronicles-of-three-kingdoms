import {dateText} from '../data/reader';
import {translated,useChinese} from '../data/reader';
import { FilmSound } from './FilmSound';
import type { Playback } from '../engine/usePlayback';
import { locateTime } from '../engine/film';
import { useEffect, useRef } from 'react';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import type { ChapterData, StoryMoment } from '../types/atlas';

interface RailProps {
  playback: Playback;
  chapter: ChapterData;
  moment: StoryMoment;
  /** The step on the map, so the seek bar has a place before playback starts. */
  order: number | null;
  onChapter: (id: string) => void;
  onMoment: (id: string) => void;
  onStep: (direction: 1 | -1) => void;
}

export function ChronicleRail({ playback, chapter, moment, order, onChapter, onMoment, onStep }: RailProps) {
  const { playing, toggle, shot, index, finished, film } = playback;
  const {shots,runtime,shotStart}=film??{shots:[],runtime:0,shotStart:[]};
  const zh=useChinese();
  const at=index??Math.max(0,shots.findIndex(s=>s.moment.id===moment.id&&s.step.order===(order??1)));
  const here=shots[at];
  const sections=(open:(id:string)=>void)=><div ref={shot?undefined:track}>{chapter.moments.map(m=>{
    const title=zh?m.title.zh:m.title.en;
    return <button key={m.id} aria-current={m.id===moment.id?'step':undefined} title={title} aria-label={title} onClick={()=>open(m.id)}>
      {m.illustration&&<img src={m.illustration.src} alt=""/>}<b>{m.order}</b></button>;
  })}</div>;
  const time = (s: number) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const scrub=useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!film) return;
    const update = () => {
      const t=shotStart[at]+playback.elapsed();
      if(scrub.current){
        scrub.current.value=String(t);
        scrub.current.style.setProperty('--played',100*t/runtime+'%');
      }
      if (timeRef.current) timeRef.current.textContent = time(Math.floor(t)) + ' / ' + time(runtime);
    };
    update();
    if (!playing) return;
    const timer = window.setInterval(update, 75);
    return () => clearInterval(timer);
  }, [film, at, index, playing, playback.speed, finished, playback.revision]);
  const track = useRef<HTMLDivElement>(null);
  const first = moment.id === CHAPTERS[0].moments[0].id;
  const last = moment.id === CHAPTERS.at(-1)?.moments.at(-1)?.id;

  useEffect(() => {
    const rail = track.current;
    const active = rail?.querySelector<HTMLElement>('[aria-current]');
    if (!rail || !active) return;
    const center = () => { rail.scrollLeft = active.offsetLeft + (active.offsetWidth - rail.clientWidth)/2; };
    center();
    const observer = new ResizeObserver(center);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [chapter.id, moment.id, !!shot]);

  useEffect(() => {
    if (last && playing) playback.exit();
  }, [last, playing]);

  return (
    <nav className="chronicle-rail" aria-label="Chronicle playback">
      <div className="rail-caption">
        <span>{dateText(moment.dateLabel,zh)}</span><strong>{zh?moment.title.zh:moment.title.en}</strong>
      </div>
      <div className="transport">
        <button aria-label="Step backward" disabled={index === null ? first : index === 0} onClick={() => index === null ? onStep(-1) : playback.seek(index-1)}><SkipBack size={15}/></button>
        <button className="play" aria-label={playing ? 'Pause chronicle' : finished ? 'Replay '+chapter.title.en : last ? 'Replay chronicle' : 'Play chronicle'}
          title={playing ? 'Pause' : playback.inChapter ? 'Play '+chapter.title.en : 'Advance every 12 seconds'}
          onClick={() => {
            if (last) onChapter(CHAPTERS[0].id);
            toggle();
          }}>
          {playing ? <Pause size={15} fill="currentColor"/> : <Play size={15} fill="currentColor"/>}
        </button>
        <button aria-label="Step forward" disabled={index === null ? last : index === shots.length-1} onClick={() => index === null ? onStep(1) : playback.seek(index+1)}><SkipForward size={15}/></button>
        {playback.inChapter&&<FilmSound playback={playback}/>}
      </div>
      {film && here ? (
        <div className="film-controls">
          <span ref={timeRef} className="film-time">{time(finished ? runtime : shotStart[at])} / {time(runtime)}</span>
          <div className="film-strip">
            {sections(id=>shot?playback.seek(shots.findIndex(s=>s.moment.id===id),playing):onMoment(id))}
          <input ref={scrub} aria-label="Seek scene" type="range" min={0} max={runtime} step={0.1}
            defaultValue={shotStart[at]} aria-valuetext={zh?translated(here.moment.id,here.step.order)[0]:here.step.label}
            onChange={e => {const target=locateTime(film,Number(e.target.value));playback.seek(target.index,false,target.offset)}} /></div>

          <select aria-label="Playback speed" value={playback.speed}
            onChange={e => playback.setSpeed(Number(e.target.value))}>
            {[.5, 1, 1.5, 2].map(n => <option key={n} value={n}>{n}×</option>)}
          </select>
          {shot && <button onClick={playback.exit} aria-label="Exit cinematic playback">{zh?'退出':'Exit'}</button>}
        </div>
      ) : <>
        <strong className="rail-section">{zh?moment.title.zh:moment.title.en}</strong>
        <div className="film-strip idle" role="group" aria-label={zh?'本章各節':'Sections of this chapter'}>{sections(onMoment)}</div>
      </>}
    </nav>
  );
}
