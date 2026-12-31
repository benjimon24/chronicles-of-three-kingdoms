import {useEffect,useRef,type CSSProperties} from 'react';
import type {Playback} from '../engine/usePlayback';
import {dateText,useChinese} from '../data/reader';
import type {Art} from '../data/paintings';

const MIDDLE=[.15,.85] as const;
/** A picture that fills the screen, or shrinks until the people in it fit. A blurred copy fills what is left. */
function Picture({art}:{art:Art}){
  const measure=(img:HTMLImageElement)=>{
    const ratio=img.naturalWidth/img.naturalHeight;
    const [from,to]=(ratio>2?art.strip:art.keep)??MIDDLE;
    for(const [name,value] of Object.entries({'--ratio':ratio,'--from':from,'--span':to-from}))img.style.setProperty(name,String(value));
  };
  return <>
    <img className="backdrop" src={art.src} alt="" aria-hidden/>
    <img className="picture" src={art.src} alt={art.alt} onLoad={e=>measure(e.currentTarget)}
      style={{'--ratio':16/9,'--from':MIDDLE[0],'--span':MIDDLE[1]-MIDDLE[0]} as CSSProperties}/>
  </>;
}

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
  return <section className={'film-plate'+(finished?' end':'')} data-section={moment.id} ref={plate} key={finished?'end':moment.id}>
    {art&&<Picture art={art} key={art.src}/>}
    {!shot.illustration&&<div>
      <small>{finished?(zh?film.name.zh+' · 終':film.name.en+' · '+film.end.years):
        film.name[word]+'  /  '+String(moment.order).padStart(2,'0')+'  ·  '+dateText(moment.dateLabel,zh)}</small>
      <h2>{finished?film.end.title[word]:(zh?moment.title.zh:moment.title.en)}</h2>
      {finished&&<p>{film.end.text[word]}</p>}
    </div>}
  </section>;
}
