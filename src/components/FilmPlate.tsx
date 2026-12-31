import {panoramas} from '../data/paintings';
import {useEffect,useRef} from 'react';
import type {Playback} from '../engine/usePlayback';
import {dateText,useChinese} from '../data/reader';

export function FilmPlate({playback}:{playback:Playback}){
  const {film,shot,playing,finished,revision,speed}=playback;
  const zh=useChinese();
  const plate=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=plate.current;
    if(!el||!shot||finished)return;
    let frame=0;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update=()=>{
      const t=playback.elapsed();
      const alpha=shot.illustration?1:reduce?Number(t<shot.intro-.35):Math.min(1,Math.max(0,(shot.intro-t)/.68));
      el.style.opacity=String(alpha);
      el.style.visibility=alpha?'visible':'hidden';
      if(playing&&alpha&&!shot.illustration)frame=requestAnimationFrame(update);
    };
    // The parent starts the shot clock in its layout effect.
    update();
    return ()=>cancelAnimationFrame(frame);
  },[shot,playing,finished,revision,speed]);
  if(!film||!shot||!(finished||shot.intro||shot.illustration))return null;
  const {moment}=shot;
  const art=shot.art??moment.illustration, word=zh?'zh':'en';
  return <section className={'film-plate'+(finished?' end':'')} data-section={moment.id} data-panorama={art && !finished && panoramas.has(art.src) || undefined} ref={plate} key={finished?'end':moment.id}>
    {art&&<img src={art.src} alt={art.alt}/>}
    {!shot.illustration&&<div>
      <small>{finished?(zh?film.name.zh+' · 終':film.name.en+' · '+film.end.years):
        film.name[word]+'  /  '+String(moment.order).padStart(2,'0')+'  ·  '+dateText(moment.dateLabel,zh)}</small>
      <h2>{finished?film.end.title[word]:(zh?moment.title.zh:moment.title.en)}</h2>
      {finished&&<p>{film.end.text[word]}</p>}
    </div>}
  </section>;
}
