import {saved, save} from '../data/reader';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { filmWithMoment } from './films';

export function usePlayback(momentId: string, select: (id:string) => void, step: (dir: 1|-1) => void, selectedOrder:number|null) {
  const film = filmWithMoment(momentId);
  const shots = film?.shots ?? [];
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const [speed, setSpeed] = useState(()=>saved('speed',1));
  useEffect(()=>save('speed',speed),[speed]);
  useEffect(()=>{if(index!==null&&film){save('resume-v2',index);save('resume-chapter',film.chapter.id)}},[index,film]);
  const [finished, setFinished] = useState(false);
  const remaining = useRef(0);
  const [revision,setRevision]=useState(0);
  const generation=useRef(0);
  const clock = useRef({ started: 0, duration: 0, speed: 1 });
  function elapsed() {
    if (!shot) return 0;
    if (finished) return shot.seconds;
    const c = clock.current;
    const left = playing ? c.duration - (performance.now() - c.started) * c.speed : remaining.current || shot.seconds * 1000;
    return Math.min(shot.seconds, Math.max(0, shot.seconds - left / 1000));
  }
  const shot = index === null ? undefined : shots[index];
  const inChapter = !!film;

  function exit() {
    setPlaying(false);

    setIndex(null);
    setFinished(false);
    remaining.current = 0;
  }

  function seek(i: number, run = playing, offset=0) {
    const next = shots[i];
    if (!next) return;
    generation.current++;
    setRevision(generation.current);
    remaining.current=Math.max(1,(next.seconds-offset)*1000);
    setIndex(i);
    setFinished(false);
    setPlaying(run);
    if (next.moment.id !== momentId) select(next.moment.id);
  }

  function toggle() {
    if (playing) { setPlaying(false); return; }
    if (finished) { seek(0, true); return; }
    if (inChapter && !shot) {
      seek(shots.findIndex(s => s.moment.id === momentId && s.step.order === (selectedOrder ?? 1)), true);
    } else setPlaying(true);
  }

  useEffect(() => {
    if (!shot) return;
    const next = film?.chapter.moments[shot.moment.order]?.illustration;
    if (next) {
      const image = new Image();
      image.fetchPriority = 'low';
      image.src = next.src;
    }
    for (const s of shots) if (s.moment === shot.moment && s.art) new Image().src = s.art.src;
  }, [shot?.moment]);

  useLayoutEffect(() => {
    if (!playing) return;
    if (finished) { setPlaying(false); return; }
    if (inChapter && index === null) {
      setIndex(shots.findIndex(s => s.moment.id === momentId));
      remaining.current = 0;
      return;
    }
    const ticket=generation.current;
    const started = performance.now();
    const duration = remaining.current || (shot?.seconds ?? 12) * 1000;
    remaining.current = duration;
    clock.current = {started, duration, speed};
    let advanced = false;
    const timer = window.setTimeout(() => {
      advanced = true;
      remaining.current = 0;
      if (index === null) { step(1); return; }
      const next = shots[index + 1];
      if (!next) { setFinished(true); setPlaying(false); return; }
      setIndex(index + 1);
      if (next.moment.id !== momentId) select(next.moment.id);
    }, duration / speed);
    return () => {
      clearTimeout(timer);
      if(ticket!==generation.current || (!advanced && remaining.current === 0))return;
      if (!advanced && remaining.current === duration)
        remaining.current = Math.max(1, duration - (performance.now() - started) * speed);
    };
  }, [revision, playing, speed, index, momentId, step, select, inChapter, shot, finished]);

  useEffect(() => {
    if (!playing && index === null) return;
    const interrupt = (e: Event) => {
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest('.atlas-library, [data-film-action]')) return;
      if (el?.closest('[data-force-panel], [data-force-side], [data-army-id], [data-clash-id]') && (e.type === 'pointerdown' || (e instanceof KeyboardEvent && ['Enter',' '].includes(e.key)))) {
        setPlaying(false);
        return;
      }
      if (e.type === 'visibilitychange' || e.type === 'wheel') { setPlaying(false); return; }
      if (e instanceof KeyboardEvent) {
        if (el?.closest('.film-controls') && e.key !== 'Escape') return;
        if (e.key === ' ' && !el?.closest('button, input, select, a')) {
          e.preventDefault();
          if (!e.repeat) toggle();
          return;
        }
        if (e.key === 'Escape') { exit(); return; }
        if (el?.closest('.chronicle-rail') && ['Enter',' '].includes(e.key)) return;
        if (['ArrowLeft','ArrowRight'].includes(e.key)) {
          if (index !== null) {
            e.preventDefault();
            seek(index + (e.key === 'ArrowLeft' ? -1 : 1));
          } else exit();
        } else if (['Enter',' '].includes(e.key)) exit();
        return;
      }
      if (el?.closest('.transport, .film-controls')) return;
      if (el?.closest('.atlas-surface') && !el.closest('button')) setPlaying(false);
      else exit();
    };
    document.addEventListener('visibilitychange', interrupt);
    document.addEventListener('pointerdown', interrupt, true);
    document.addEventListener('keydown', interrupt, true);
    document.addEventListener('wheel', interrupt, {passive:true});
    return () => {
      document.removeEventListener('visibilitychange', interrupt);
      document.removeEventListener('pointerdown', interrupt, true);
      document.removeEventListener('keydown', interrupt, true);
      document.removeEventListener('wheel', interrupt);
    };
  }, [playing,index,finished,momentId]);
  return {film, elapsed, revision, playing, index, shot, finished, speed, setSpeed, exit, toggle, seek, inChapter};
}
export type Playback = ReturnType<typeof usePlayback>;
