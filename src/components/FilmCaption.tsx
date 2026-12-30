import type {Film,Shot} from '../engine/film';
import type {Figure} from '../data/filmCast';
import {translated,useChinese} from '../data/reader';
import {Portrait,hasPortrait} from './Library';

function Face({figure}:{figure:Figure}) {
  // No portrait has been drawn for this person, so show a name seal instead of a stand-in face.
  return hasPortrait(figure.name)?<Portrait name={figure.name}/>
    :<span className="figure-seal" data-long={figure.zh.length>3?'very':figure.zh.length>2||undefined} aria-hidden="true" lang="zh-Hant">{figure.zh}</span>;
}

function Speaker({figure,zh}:{figure:Figure;zh:boolean}) {
  return <figure className="film-figure" data-side={figure.side}>
    <Face figure={figure}/>
    <figcaption><strong>{zh?figure.zh:figure.name}</strong><span>{zh?figure.roleZh:figure.role}</span></figcaption>
  </figure>;
}

export function FilmCaption({film,shot}:{film:Film;shot:Shot}) {
  const zh=useChinese();
  const [lead,other]=shot.cast;
  const [title,caption]=translated(shot.moment.id,shot.step.order);
  return <div className={'film-caption'+(shot.introduction?' introducing':'')} data-map-obstacle="">
    {!shot.introduction&&<Speaker figure={lead} zh={zh}/>}
    <div className="film-line">
      <div className="film-head">{zh?title:shot.step.label}<span>{shot.moment.order} / {film.chapter.moments.length} · {shot.step.order} / {shot.moment.steps!.length}</span></div>
      <p>{zh?caption:shot.caption}</p>
    </div>
    {!shot.introduction&&other&&<Speaker figure={other} zh={zh}/>}
  </div>;
}

/** Large cards for the people a shot introduces, beside the map. */
export function Introduction({shot}:{shot:Shot}) {
  const zh=useChinese();
  return <div className="introduction">{shot.cast.map(f=><figure key={f.name} data-side={f.side}>
    <Face figure={f}/>
    <figcaption><b lang="zh-Hant">{f.zh}</b>{!zh&&<strong>{f.name}</strong>}<span>{zh?f.roleZh:f.role}</span></figcaption>
  </figure>)}</div>;
}
