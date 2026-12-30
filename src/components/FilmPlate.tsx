import {useEffect,useRef} from 'react';
import type {Playback} from '../engine/usePlayback';
import {dateText,useChinese} from '../data/reader';

export function FilmPlate({playback}:{playback:Playback}){
  const {shot,playing,finished,revision,speed}=playback;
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
  if(!shot||!(finished||shot.intro||shot.illustration))return null;
  const {moment}=shot;
  const art=moment.illustration!;
  return <section className={'film-plate'+(finished?' end':'')} ref={plate} key={finished?'end':moment.id}>
    <img src={art.src} alt={art.alt}/>
    {!shot.illustration&&<div>
      <small>{finished?(zh?'官渡之戰 · 終':'GUANDU · 200 CE'):
        (zh?'官渡之戰':'GUANDU')+'  /  '+String(moment.order).padStart(2,'0')+'  ·  '+dateText(moment.dateLabel,zh)}</small>
      <h2>{finished?(zh?'北軍敗退':'The siege is broken'):(zh?moment.title.zh:moment.title.en)}</h2>
      {finished&&<p>{zh?'袁紹仍據河北，爭奪北方的戰事尚未結束。':'Yuan Shao still holds the north. The struggle for his lands will outlive him.'}</p>}
    </div>}
  </section>;
}
