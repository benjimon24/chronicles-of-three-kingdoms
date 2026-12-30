import type {Film,Shot} from '../engine/film';
import type {Figure} from '../data/filmCast';
import {translated,useChinese} from '../data/reader';
import {Portrait,hasPortrait} from './Library';

function Speaker({figure,zh}:{figure:Figure;zh:boolean}) {
  return <figure className="film-figure" data-side={figure.side}>
    {hasPortrait(figure.name)?<Portrait name={figure.name}/>
      // No portrait has been drawn for this person, so show a name seal instead of a stand-in face.
      :<span className="figure-seal" data-long={figure.zh.length>3?'very':figure.zh.length>2||undefined} aria-hidden="true" lang="zh-Hant">{figure.zh}</span>}
    <figcaption><strong>{zh?figure.zh:figure.name}</strong><span>{zh?figure.roleZh:figure.role}</span></figcaption>
  </figure>;
}

export function FilmCaption({film,shot}:{film:Film;shot:Shot}) {
  const zh=useChinese();
  const [lead,other]=shot.cast;
  const [title,caption]=translated(shot.moment.id,shot.step.order);
  return <div className="film-caption" data-map-obstacle="">
    <Speaker figure={lead} zh={zh}/>
    <div className="film-line">
      <div className="film-head">{zh?title:shot.step.label}<span>{shot.moment.order} / {film.chapter.moments.length} · {shot.step.order} / {shot.moment.steps!.length}</span></div>
      <p>{zh?caption:shot.caption}</p>
    </div>
    {other&&<Speaker figure={other} zh={zh}/>}
  </div>;
}
