import {officerNames,legendaryFigures} from '../data/expandedCast';
import {castGroups,romanceOnly} from '../data/openingCast';
import {dateText} from '../data/reader';
import {biographiesZh,titlesZh,relationsZh} from '../data/biographiesZh';
import {useState, useRef} from 'react';
import {Search, Bookmark, X} from 'lucide-react';
import {CHARACTERS} from '../data/characters';
import {CHAPTERS} from '../data/chapters';
import {MAP_LOCATIONS} from '../data/locations';
import {saved,save,useChinese,translated} from '../data/reader';
import {filmOf} from '../engine/films';
import {portraitStyle} from '../data/portraits';
export {Portrait} from './Portrait';
export const hasPortrait=(name:string)=>!!portraitStyle(name);

import {Portrait} from './Portrait';
import {roster} from '../data/portraitRoster';

const entries=CHAPTERS.flatMap(c=>c.moments.map(m=>({c,m})));
export function Library({moment,step,jump,locate,language}:{moment:string;step:number; jump:(chapter:string,moment:string,step:number)=>void; locate:(id:string,coord:[number,number])=>void;language:()=>void}) {
 const zh=useChinese();
 const dialog=useRef<HTMLDialogElement>(null);
 const [group,setGroup]=useState(-1);
 const [q,query]=useState('');
 const [person,select]=useState('');
 const [pins,setPins]=useState(()=>saved<string[]>('bookmarks',[]));
 const key=moment+'#'+step;
 const current=pins.includes(key);
 const matches=(...names:string[])=>names.join(' ').toLowerCase().includes(q.trim().toLowerCase());
 const ch=CHARACTERS.find(c=>c.name.en===person);
 const bio=roster.find(r=>r[0]===person);
 const resumed=filmOf(saved('resume-chapter','ch04-guandu')), last=resumed?.shots[saved('resume-v2',-1)];
 const go=(c:string,m:string,s:number)=>{dialog.current?.close(); jump(c,m,s)};
 return <>
 <button title="Search atlas and bookmarks" aria-label="Search atlas and bookmarks" onClick={()=>{select('');setGroup(-1);query('');dialog.current?.showModal();dialog.current?.querySelector('input')?.focus()}}><Search size={17}/></button>
 <button data-film-action aria-label="Bookmark current moment" title="Bookmark current moment" aria-pressed={current} onClick={()=>{
 const next=current?pins.filter(k=>k!==key):[key,...pins];setPins(next);save('bookmarks',next);
 }}><Bookmark size={16} fill={current?'currentColor':'none'}/></button>
 <button data-film-action aria-label="Switch language" onClick={language}>{zh?'EN':'中文'}</button>
 <dialog ref={dialog} className="atlas-library" onKeyDown={e=>e.stopPropagation()}>
 <header><strong>{zh?'搜尋與書籤':'Atlas search & bookmarks'}</strong><button aria-label="Close search" onClick={()=>dialog.current?.close()}><X size={18}/></button></header>
 <input type="search" aria-label="Search the atlas" placeholder={zh?'人物、地點、戰役':'Commander, place or battle…'} value={q} onChange={e=>{query(e.target.value);select('')}}/>
 {bio?<article><button onClick={()=>select('')}>← {zh?'返回':'Results'}</button>
 <Portrait name={person} role={bio[2]}/><h2>{bio[0]} · {bio[1]}</h2>
 <p>{group===2&&romanceOnly.has(person)?(zh?"《三國演義》中的討董人物，其參戰情節依據小說。":"This appearance in the coalition campaign comes from Romance of the Three Kingdoms.") : zh ? bio[3] ?? (ch && biographiesZh[ch.id]) : bio[2]}</p>{ch&&<details><summary>{zh?(bio[3]?'完整傳記 · 含後續事跡':'歷任職務與人物關係'):'Full biography · Includes later events'}</summary>{(!zh||bio[3])&&<p>{zh?biographiesZh[ch.id]:ch.biography}</p>}
 {ch.affiliations.map(a=><p key={a.startYear}>{a.startYear}–{a.endYear} · {zh?titlesZh[a.title]:a.title}</p>)}
 {ch.relationships.map(rel=>{const target=CHARACTERS.find(t=>t.id===rel.targetId);return target&&<button key={rel.targetId+rel.label} onClick={()=>select(target.name.en)}>{zh?target.name.zh:target.name.en} · {zh?relationsZh[rel.label]:rel.label}</button>})}</details>}
 {entries.filter(({m})=>m.keyCharacterIds.includes(ch?.id??'')||m.summary.includes(person)||m.steps?.some(s=>s.text.includes(person))).map(({c,m})=><button key={m.id} onClick={()=>go(c.id,m.id,1)}>{dateText(m.dateLabel,zh)} · {zh?m.title.zh:m.title.en} ↗</button>)}
 </article>:<>
 {!q&&<>{resumed&&last&&<button onClick={()=>go(resumed.chapter.id,last.moment.id,last.step.order)}>{zh?'繼續':'Resume'} · {zh?translated(last.moment.id,last.step.order)[0]:last.step.label}</button>}
 <h3>{zh?'書籤':'Bookmarks'} · {pins.length}</h3>
 {pins.map(pin=>{const [id,s]=pin.split('#');const e=entries.find(({m})=>m.id===id);
 return e&&<button key={pin} onClick={()=>go(e.c.id,id,+s)}>{zh?e.m.title.zh:e.m.title.en} · {s}</button>})}</>}
 <h3>{zh?'人物':'People'}</h3><div className="cast-filter">
 <button aria-pressed={group===-1} onClick={()=>setGroup(-1)}>{zh?'全部':'All people'}</button>
 {castGroups.map((g,i)=><button key={g.en} aria-pressed={group===i} onClick={()=>setGroup(i)}>{zh?g.zh:g.en}</button>)}
 </div><div className="people">
 {roster.filter(p=>(group<0||castGroups[group].members.has(p[0]))&&matches(p[0],p[1],officerNames.get(p[0])??'')).map(([name,cn,role])=><button key={name+cn} onClick={()=>select(name)}><Portrait name={name} role={role}/><span>{zh?cn:name}{name==="Zhang Bao"&&!zh&&" (Yellow Turbans)"}{(legendaryFigures.has(name)||group===2&&romanceOnly.has(name))&&<small className="literary">{zh?"演義與傳說":"Literature & legend"}</small>}</span></button>)}</div>
 <h3>{zh?'戰役':'Campaigns & events'}</h3>
 {entries.filter(({c,m})=>matches(c.title.en,c.title.zh,m.title.en,m.title.zh,m.dateLabel)).map(({c,m})=><button key={m.id} onClick={()=>go(c.id,m.id,1)}>{dateText(m.dateLabel,zh)} · {zh?m.title.zh:m.title.en}</button>)}
 <h3>{zh?'地點':'Places'}</h3>
 {MAP_LOCATIONS.filter(l=>matches(l.name.en,l.name.zh)).map(l=><button key={l.id} onClick={()=>{dialog.current?.close();locate(l.id,l.coordinates)}}>{l.name.en} · {l.name.zh}</button>)}
 </>}
 </dialog></>
}
