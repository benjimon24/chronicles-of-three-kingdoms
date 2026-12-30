import {sceneText} from '../data/dongZhuoScenes';
import {useChinese} from '../data/reader';

const basis={
  documented:['From the historical records','出自史書'],literary:['From the novel','出自小說'],
  disputed:['The sources disagree','諸書記載不一'],reconstructed:['Reconstructed','推測重建'],unknown:['Uncertain','不詳'],
} as const;

/** The scene in words, where it comes from, and the passages behind it. */
export function SceneNotes({momentId,order}:{momentId:string;order:number}) {
  const zh=useChinese();
  const scene=sceneText(momentId,order);
  if(!scene)return null;
  return <section className="field-report" data-reader="action">
    <p>{zh?scene.caption.zh:scene.caption.en}</p>
    <details className="step-context">
      <summary>{basis[scene.evidence][zh?1:0]} · {zh?'史料':'Sources'}</summary>
      {/* The research notes are written in English only. */}
      {scene.note&&!zh&&<p>{scene.note}</p>}
      {scene.sources.map(s=><a key={s.url} className="source-note" target="_blank" rel="noreferrer" href={s.url}>
        <span lang="zh-Hant">{s.label}「{s.passage}」</span> ↗</a>)}
    </details>
  </section>;
}
