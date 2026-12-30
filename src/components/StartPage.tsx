import {Chinese,save,saved} from '../data/reader';
import {useState} from 'react';

export type Entry='play'|'browse';

const text={
  en:{
    title:'Chronicles of the Three Kingdoms',
    story:[
      'In 184, farmers in yellow headscarves rise against the Han, the dynasty that has ruled China for most of four centuries. The revolt is crushed, but the empire never recovers.',
      'Warlords tear it apart until three kingdoms are left: Wei, Shu and Wu. It takes until 280 to make China one again.',
    ],
    play:'Begin the story',browse:'Choose a chapter',language:'中文',
    han:'Han empire',realms:{wei:'Wei',shu:'Shu',wu:'Wu'},founders:{wei:'Cao Cao',shu:'Liu Bei',wu:'Sun Quan'},
    map:'Map of China. The Han empire splits into three kingdoms: Wei in the north, Shu in the west and Wu in the south.',
  },
  zh:{
    title:'三國',
    story:[
      '公元184年，頭裹黃巾的農民起兵反漢。漢朝統治中國將近四百年，起義雖被平定，帝國卻再也沒有恢復元氣。',
      '群雄割據，互相攻伐，最後剩下魏、蜀、吳三國。直到280年，天下才重歸一統。',
    ],
    play:'開始故事',browse:'選擇章節',language:'English',
    han:'大漢',realms:{wei:'魏',shu:'蜀',wu:'吳'},founders:{wei:'曹操',shu:'劉備',wu:'孫權'},
    map:'中國地圖。漢朝分裂為三國：魏在北，蜀在西，吳在南。',
  },
};
const seals={wei:'魏',shu:'蜀',wu:'吳'};

/** The first page. One map becomes three kingdoms while the reader takes in the premise. */
export function StartPage({onStart}:{onStart:(entry:Entry)=>void}) {
  const [zh,setZh]=useState(()=>saved('zh',false));
  const t=text[zh?'zh':'en'];
  return <Chinese.Provider value={zh}><main className="start-page" lang={zh?'zh-Hant':'en'}>
    <div className="start-backdrop"><div className="start-map" role="img" aria-label={t.map}>
      <img src="/cover/han.webp" alt="" fetchPriority="high"/>
      <img src="/cover/realms.webp" alt="" className="start-realms"/>
      <p className="start-han" aria-hidden="true"><b lang="zh-Hant">漢</b>{!zh&&t.han}</p>
      {(['wei','shu','wu'] as const).map(k=><p key={k} className="start-realm" data-realm={k} aria-hidden="true">
        <b lang="zh-Hant">{seals[k]}</b>{!zh&&<strong>{t.realms[k]}</strong>}<span>{t.founders[k]}</span>
      </p>)}
    </div></div>
    <div className="start-text">
      <h1>{t.title}</h1>
      {t.story.map(p=><p key={p}>{p}</p>)}
      <div className="start-actions">
        <button className="start-play" onClick={()=>onStart('play')}>{t.play}</button>
        <button className="start-browse" onClick={()=>onStart('browse')}>{t.browse}</button>
      </div>
    </div>
    <button className="start-language" lang={zh?'en':'zh-Hant'} onClick={()=>{save('zh',!zh);setZh(!zh)}}>{t.language}</button>
    <p className="start-credit"><a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer">Terrain: Mapzen, USGS, NOAA</a>. Made with Natural Earth.</p>
  </main></Chinese.Provider>;
}
