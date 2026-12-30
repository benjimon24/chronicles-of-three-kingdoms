import type {Shot} from '../engine/guanduFilm';
import {shots} from '../engine/guanduFilm';
import {castOf,type Figure} from '../data/filmCast';
import {translated,useChinese} from '../data/reader';
import {Portrait,hasPortrait} from './Library';

function Speaker({figure,zh}:{figure:Figure;zh:boolean}) {
  return <figure className="film-figure" data-side={figure.side}>
    {hasPortrait(figure.name)?<Portrait name={figure.name}/>
      // No portrait has been drawn for this person, so show a name seal instead of a stand-in face.
      :<span className="figure-seal" aria-hidden="true" lang="zh-Hant">{figure.zh}</span>}
    <figcaption><strong>{zh?figure.zh:figure.name}</strong><span>{zh?figure.roleZh:figure.role}</span></figcaption>
  </figure>;
}

export function FilmCaption({shot}:{shot:Shot}) {
  const zh=useChinese();
  const [lead,other]=castOf(shots.indexOf(shot));
  const [title,caption]=translated(shot.moment.id,shot.step.order);
  return <div className="film-caption" data-map-obstacle="">
    <Speaker figure={lead} zh={zh}/>
    <div className="film-line">
      <div className="film-head">{zh?title:shot.step.label}<span>{shot.moment.order} / 12 · {shot.step.order} / 5</span></div>
      <p>{zh?caption:shot.caption}</p>
    </div>
    {other&&<Speaker figure={other} zh={zh}/>}
  </div>;
}
