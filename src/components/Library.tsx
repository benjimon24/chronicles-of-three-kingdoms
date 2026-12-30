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

const people = [
 ['Cao Cao','曹操','Led the relief of Baima and the strike on Wuchao.','率軍解白馬之圍，後親自奇襲烏巢。'],
 ['Yuan Shao','袁紹','Led the northern coalition from Liyang to the siege of Guandu.','率北方大軍自黎陽南下，進圍官渡。'],
 ['Liu Yan','劉延','Administrator of Dong Commandery. He held Baima against Yan Liang.','東郡太守，在白馬抵禦顏良。'],
 ['Yan Liang','顏良','Led the advance on Baima for Yuan Shao. Guan Yu killed him during the relief.','奉袁紹之命進攻白馬，解圍時被關羽斬殺。'],
 ['Guan Yu','關羽','Repaid Cao Cao by killing Yan Liang at Baima, then left to rejoin Liu Bei on Yuan Shao’s side.','在白馬斬顏良報答曹操，隨後辭別曹操，回到投奔袁紹的劉備身邊。'],
 ['Zhang Liao','張遼','Advanced alongside Guan Yu in the relief of Baima.','與關羽一同擔任白馬援軍的先鋒。'],
 ['Wen Chou','文醜','Pursued Cao Cao with Liu Bei and died in the fighting near Yanjin.','與劉備追擊曹操，在延津附近戰死。'],
 ['Liu Bei','劉備','Joined Yuan Shao after losing his base. Pursued Cao Cao alongside Wen Chou at Yanjin. Guan Yu later returned to his service.','失去根據地後投奔袁紹，在延津與文醜一同追擊曹軍，後與關羽重聚。'],
 ['Xu Huang','徐晃','Fought in Cao Cao’s relief and counterattack operations.','參與曹軍的解圍與反擊。'],
 ['Chunyu Qiong','淳于瓊','One of the commanders guarding the grain convoy attacked at Wuchao.','負責護送糧草的將領之一，在烏巢遭曹軍突襲。'],
 ['Xu You','許攸','Left Yuan Shao and advised Cao Cao to strike the grain convoy.','離開袁紹，向曹操獻計突襲糧隊。'],
 ['Cao Hong','曹洪','Held the camp at Guandu while Cao Cao attacked Wuchao.','曹操突襲烏巢時留守官渡大營。'],
 ['Zhang He','張郃','Attacked Cao Hong’s position, then defected to Cao Cao alongside Gao Lan.','進攻曹洪的陣地，後與高覽一同投降曹操。'],
 ['Gao Lan','高覽','Joined Zhang He in abandoning the assault and surrendering to Cao Cao.','與張郃放棄進攻，投降曹操。'],
 ['Xun Yu','荀彧','Advised Cao Cao to continue holding Guandu when supplies ran low.','曹軍糧草將盡時，勸曹操堅守官渡。'],
 ['Guo Jia','郭嘉','Strategist in Cao Cao’s circle during the struggle with Yuan Shao.','曹操與袁紹爭雄時的謀士。']
];
export const hasPortrait=(name:string)=>!!portraitStyle(name);
export function Portrait({name}:{name:string}) {
 const style=portraitStyle(name);
 return style?<span role="img" aria-label={name+' illustration'} className="portrait" style={style}/>:null;
}
const entries=CHAPTERS.flatMap(c=>c.moments.map(m=>({c,m})));
const roster=[...people,...CHARACTERS.filter(c=>!people.some(p=>p[0]===c.name.en)).map(c=>[c.name.en,c.name.zh,c.roleSummary])];
export function Library({moment,step,jump,locate,language}:{moment:string;step:number; jump:(chapter:string,moment:string,step:number)=>void; locate:(id:string,coord:[number,number])=>void;language:()=>void}) {
 const zh=useChinese();
 const dialog=useRef<HTMLDialogElement>(null);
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
 <button title="Search atlas and bookmarks" aria-label="Search atlas and bookmarks" onClick={()=>{select('');query('');dialog.current?.showModal();dialog.current?.querySelector('input')?.focus()}}><Search size={17}/></button>
 <button data-film-action aria-label="Bookmark current moment" title="Bookmark current moment" aria-pressed={current} onClick={()=>{
 const next=current?pins.filter(k=>k!==key):[key,...pins];setPins(next);save('bookmarks',next);
 }}><Bookmark size={16} fill={current?'currentColor':'none'}/></button>
 <button data-film-action aria-label="Switch language" onClick={language}>{zh?'EN':'中文'}</button>
 <dialog ref={dialog} className="atlas-library" onKeyDown={e=>e.stopPropagation()}>
 <header><strong>{zh?'搜尋與書籤':'Atlas search & bookmarks'}</strong><button aria-label="Close search" onClick={()=>dialog.current?.close()}><X size={18}/></button></header>
 <input type="search" aria-label="Search the atlas" placeholder={zh?'人物、地點、戰役':'Commander, place or battle…'} value={q} onChange={e=>{query(e.target.value);select('')}}/>
 {bio?<article><button onClick={()=>select('')}>← {zh?'返回':'Results'}</button>
 <Portrait name={person}/><h2>{bio[0]} · {bio[1]}</h2>
 <p>{zh ? bio[3] ?? (ch && biographiesZh[ch.id]) : bio[2]}</p>{ch&&<details><summary>{zh?(bio[3]?'完整傳記 · 含後續事跡':'歷任職務與人物關係'):'Full biography · Includes later events'}</summary>{(!zh||bio[3])&&<p>{zh?biographiesZh[ch.id]:ch.biography}</p>}
 {ch.affiliations.map(a=><p key={a.startYear}>{a.startYear}–{a.endYear} · {zh?titlesZh[a.title]:a.title}</p>)}
 {ch.relationships.map(rel=>{const target=CHARACTERS.find(t=>t.id===rel.targetId);return target&&<button key={rel.targetId+rel.label} onClick={()=>select(target.name.en)}>{zh?target.name.zh:target.name.en} · {zh?relationsZh[rel.label]:rel.label}</button>})}</details>}
 {entries.filter(({m})=>m.keyCharacterIds.includes(ch?.id??'')||m.summary.includes(person)||m.steps?.some(s=>s.text.includes(person))).map(({c,m})=><button key={m.id} onClick={()=>go(c.id,m.id,1)}>{dateText(m.dateLabel,zh)} · {zh?m.title.zh:m.title.en} ↗</button>)}
 </article>:<>
 {!q&&<>{resumed&&last&&<button onClick={()=>go(resumed.chapter.id,last.moment.id,last.step.order)}>{zh?'繼續':'Resume'} · {zh?translated(last.moment.id,last.step.order)[0]:last.step.label}</button>}
 <h3>{zh?'書籤':'Bookmarks'} · {pins.length}</h3>
 {pins.map(pin=>{const [id,s]=pin.split('#');const e=entries.find(({m})=>m.id===id);
 return e&&<button key={pin} onClick={()=>go(e.c.id,id,+s)}>{zh?e.m.title.zh:e.m.title.en} · {s}</button>})}</>}
 <h3>{zh?'人物':'People'}</h3><div className="people">
 {roster.filter(p=>matches(p[0],p[1])).map(([name,cn])=><button key={name+cn} onClick={()=>select(name)}><Portrait name={name}/>{zh?cn:name}</button>)}</div>
 <h3>{zh?'戰役':'Campaigns & events'}</h3>
 {entries.filter(({c,m})=>matches(c.title.en,c.title.zh,m.title.en,m.title.zh,m.dateLabel)).map(({c,m})=><button key={m.id} onClick={()=>go(c.id,m.id,1)}>{dateText(m.dateLabel,zh)} · {zh?m.title.zh:m.title.en}</button>)}
 <h3>{zh?'地點':'Places'}</h3>
 {MAP_LOCATIONS.filter(l=>matches(l.name.en,l.name.zh)).map(l=><button key={l.id} onClick={()=>{dialog.current?.close();locate(l.id,l.coordinates)}}>{l.name.en} · {l.name.zh}</button>)}
 </>}
 </dialog></>
}
