#!/usr/bin/env node
// Checks a scenario dossier for broken links, impossible order and passive wording.
// Usage: node check-dossier.mjs <dossier.json> [--final] [--texts <folder>]
// --texts compares every Chinese passage with the saved source, <folder>/<source id>.txt.
// Drafts may leave later sections out. --final requires everything to be present and checked.
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const EVIDENCE=['documented','disputed','reconstructed','literary','unknown'];
const STATUS=['marching','holding','raiding','besieging','retreating','routed','sailing','stationed'];
const BEATEN=['routed','retreating'];
// Wording that hides who acts. Warnings only: "Yuan Shao dies in 202" is fine.
const PASSIVE=/\b(falls|fell|dies|burns(?=\s*(?:[.!?,;]|$))|(is|are|was|were) (cut down|killed|slain|defeated|captured|taken|burned|routed|destroyed|beheaded))\b/i;
const PASSIVE_ZH=/戰死|陣亡|身亡|被殺|被擒|失守|淪陷/;
const CERTAINTY=['exact','approximate','disputed','unknown'];
const INFANTRY_KM_PER_DAY=17;
// A straight line longer than this usually cuts across hills or rivers that the road goes around.
const STRAIGHT_KM=60;
const SPEECH=/\b(says?|asks?|answers?|repl(y|ies)|tells?|cr(y|ies)|calls?|shouts?|roars?|snaps?|swears?|warns?|begs?|weeps?|laughs?|whispers?|curses?|orders?|promises|adds|writes|told|said|asked|answered)\b/i;
/** Does the caption hand the quoted words to someone? "Liu Xie snaps: “…”" and "“…” says Guan Yu" do. A quote standing alone does not. */
export function speakerIsClear(caption,name){
  const open=caption.indexOf('“');
  if(open<0||/[:,]$/.test(caption.slice(0,open).trim()))return true;
  // "“Why?” asks Cao Cao. Lu Bu answers: “…”" names the second speaker before the line.
  if([...caption.matchAll(/([^.!?“”]*):\s*“/g)].some(([,before])=>before.includes(name)||/\b(he|she|they)\b/i.test(before)))return true;
  // Otherwise look right after each closing mark, up to the end of that sentence.
  return [...caption.matchAll(/”([^“.!?]*)/g)].some(([,after])=>SPEECH.test(after)&&(after.includes(name)||/\b(he|she|they)\b/i.test(after)));
}
// Saved wiki pages may wrap names in links and templates. Keep only the text a reader sees.
const plain=t=>t.replace(/\{\{ProperNoun\|([^{}|]*)\}\}/g,'$1').replace(/\[\[(?:[^\[\]|]*\|)?([^\[\]|]*)\]\]/g,'$1');
// A trimmed quote may skip words but not reorder or add any.
const trimmed=(said,full)=>{let i=0;for(const w of full)if(w===said[i])i++;return i===said.length};
// The saved novel often misprints Red Hare (赤兔) as 赤免.
const han=t=>plain(t).replace(/\P{Script=Han}/gu,'').replaceAll('赤免','赤兔');

const wordsOf=(t,l)=>l==='zh'?[...han(t??'')]:(t??'').toLowerCase().replace(/[’']/g,'').match(/[\p{L}\p{N}]+/gu)??[];
/** Is a famous line in this caption word for word? It may be split around "says X", and the speaker may say more before or after it. */
export function quoteIsWordForWord(caption,quote,l){
  const lines=[...caption.matchAll(/[“「]([^”」]+)[”」]/g)].flatMap(x=>x[1].split(/[.!?。！？；]/)).map(x=>wordsOf(x,l)).filter(x=>x.length);
  const full=wordsOf(quote,l),enough=Math.min(full.length,3);
  return lines.some((_,i)=>lines.slice(i).some((_,n)=>{
    const said=lines.slice(i,i+n+1).flat();
    return said.length>=enough&&trimmed(said,full);
  }));
}
const WHO='(?:the |his |her |one |an? )?(?:[\\p{L}’-]+ ?){1,4}?';
const TAG='(?:says?|asks?|shouts?|cries|cry|roars?|repl(?:y|ies)|answers?|snaps?|calls?|whispers?|laughs|begs?|warns?|thinks?|tells?|screams?|sighs|swears|writes?|demands|sneers|yells|pleads|adds)';
const SPEECH_ZH='(?:說|道|問|答|喊|叫|罵|勸|令|想|書|諫|報|歎|嘆|笑|呼|喝)';
/** Direct speech outside quotation marks. It can miss a line that has no speaker, so read the captions too. */
export function unmarkedSpeech(caption,l){
  const left=caption.replace(/“[^”]*”|「[^」]*」/g,'§');
  const found=l==='zh'
    ?[`[^。§]*${SPEECH_ZH}[^。§：，]{0,3}：(?!§)[^。§]*`,'[^。§？！]*[我你您吾][^。§？！]*']
    :[ // "Take it, says Liu Bei." and "Take it, he tells Liu Bei." "He bows, says he is sorry" is reported speech.
      `[^.?!§]*[^.?!§\\s][,?!] ${TAG} (?!(?:he|she|they|it|no|yes|that|who|why|how|what|for|to)\\b)[^.§]*(?=\\.|$)`,
      `[^.?!§]*[^.?!§\\s][,?!] (?!(?:and|but|then|so|while|who|when|as|or) )${WHO} ${TAG}(?: (?:him|her|them|\\p{Lu}[^.,§]*|the \\p{L}+))?(?=[.,!]|$)(?!, §)`,
      `[^.?!§]*\\b(?:says|asks|shouts|cries|roars|replies|answers|snaps|whispers|begs|warns|orders|writes|answers|promises)\\b[^.?!§]{0,20}: (?!§)[^.§]*`,
      '[^.?!§]*\\b(?:I|I’m|I’ll|my|me|we|our|us|you|your)\\b[^.?!§]*'];
  return [...new Set(found.flatMap(p=>[...left.matchAll(new RegExp(p,'gu'))].map(x=>x[0].trim())))];
}

export function distanceKm(points){
  const rad=d=>d*Math.PI/180;
  let km=0;
  for(let i=1;i<points.length;i++){
    const [a,b]=[points[i-1],points[i]];
    const h=Math.sin(rad(b[1]-a[1])/2)**2+Math.cos(rad(a[1]))*Math.cos(rad(b[1]))*Math.sin(rad(b[0]-a[0])/2)**2;
    km+=2*6371*Math.asin(Math.sqrt(h));
  }
  return km;
}

export function check(d,{final=false,texts}={}){
  const errors=[],warnings=[];
  const error=(where,text)=>errors.push(`${where}: ${text}`);
  const warn=(where,text)=>warnings.push(`${where}: ${text}`);
  const incomplete=final?error:warn;
  const index=(name)=>{
    const map=new Map();
    for(const x of d[name]??[]){
      if(!x.id)error(name,'an entry has no id');
      else if(map.has(x.id))error(name,`duplicate id ${x.id}`);
      map.set(x.id,x);
    }
    return map;
  };
  const sources=index('sources'),people=index('people'),events=index('events'),quotes=index('quotes');
  index('conflicts');index('moments');index('findings');
  const known=(where,map,id,kind)=>{
    if(!map.has(id)){error(where,`unknown ${kind} "${id}"`);return false}
    return true;
  };
  const point=(where,p)=>{
    const ok=Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=73&&p[0]<=135&&p[1]>=15&&p[1]<=54;
    if(!ok)error(where,'coordinates must be [longitude, latitude] within the atlas');
    return ok;
  };
  const cited=(where,c)=>{
    if(!c)return error(where,'no citation');
    known(where,sources,c.sourceId,'source');
    if(!c.passage)incomplete(where,'citation has no passage');
    if(!c.checked)incomplete(where,'passage has not been opened and checked');
    if(texts&&han(c.passage??'')){
      const text=texts(c.sourceId);
      if(text===undefined)warn(where,`no saved text for ${c.sourceId}, so its passage was not compared`);
      else if(!c.passage.split(/…+/).every(part=>han(text).includes(han(part))))error(where,`passage is not in ${c.sourceId}: ${c.passage}`);
    }
  };

  for(const e of events.values()){
    if(!Number.isFinite(e.order))error(e.id,'needs a numeric order');
    if(!EVIDENCE.includes(e.evidence))error(e.id,`unknown evidence "${e.evidence}"`);
    if(!CERTAINTY.includes(e.date?.certainty))error(e.id,`date.certainty must be one of ${CERTAINTY.join(', ')}`);
    if(!e.citations?.length)error(e.id,'no citation');
    for(const c of e.citations??[])cited(e.id,c);
    for(const p of e.people??[])known(e.id,people,p,'person');
  }
  for(const c of d.conflicts??[]){
    for(const e of c.eventIds??[])known(c.id,events,e,'event');
    if(!['novel','records'].includes(c.uses))error(c.id,'"uses" must be novel or records');
  }
  for(const q of quotes.values()){
    if(!q.zh||!q.en)error(q.id,'needs both Chinese and English');
    if(!['narrator','saying'].includes(q.speaker))known(q.id,people,q.speaker,'person');
    cited(q.id,q.citation);
  }

  const moments=[...(d.moments??[])].sort((a,b)=>a.order-b.order);
  const shots=moments.flatMap(m=>(m.shots??[]).map(s=>({...s,momentId:m.id})));
  const shotAt=new Map();
  shots.forEach((s,i)=>{
    if(!s.id)error(s.momentId,'a shot has no id');
    else if(shotAt.has(s.id))error('shots',`duplicate id ${s.id}`);
    shotAt.set(s.id,i);
  });
  for(const name of ['sources','people','events','moments'])if(!d[name]?.length)incomplete('dossier',`no ${name}`);

  for(const m of moments){
    if(!m.shots?.length){incomplete(m.id,'no shots');continue}
    if(!m.turn?.choice||!m.turn?.cost)error(m.id,'no turn: name who decides, the choice and its cost');
    else{
      known(m.id,people,m.turn.decider,'person');
      if(m.turn.costLater&&!m.turn.costShotId){/* lands in another chapter */}
      else if(!shotAt.has(m.turn.costShotId))error(m.id,'turn.costShotId does not name a shot; use costLater if the cost lands outside this dossier');
      else if(shotAt.get(m.turn.costShotId)<shotAt.get(m.shots[0].id))error(m.id,'the cost lands before the choice');
    }
    if(!m.cast?.length)error(m.id,'no cast');
    for(const c of m.cast??[]){
      known(m.id,people,c.personId,'person');
      for(const k of ['wants','fears','knows','doesNotKnow'])if(!c[k])error(m.id,`cast ${c.personId} is missing ${k}`);
    }
    if(!m.shots.some(s=>s.quoteId)&&!m.noQuoteReason)error(m.id,'no quote used and no noQuoteReason given');
  }

  const last=new Map();   // where each force ended, by id
  const dead=new Map();   // person id -> shot id
  const happened=new Set();
  let lastOrder=-Infinity;
  for(const s of shots){
    for(const k of ['label','caption'])for(const l of ['en','zh'])if(!s[k]?.[l])error(s.id,`missing ${k}.${l}`);
    for(const t of [s.label?.en,s.caption?.en])if(PASSIVE.test(t??''))warn(s.id,`does this say who did it? "${t}"`);
    for(const t of [s.label?.zh,s.caption?.zh])if(PASSIVE_ZH.test(t??''))warn(s.id,`does this say who did it? 「${t}」`);
    if(!(s.seconds>0))error(s.id,'needs a length in seconds');
    else{
      const pace=(s.caption?.en??'').split(/\s+/).filter(Boolean).length/s.seconds;
      if(pace>3)warn(s.id,`${pace.toFixed(1)} words a second is too fast to read aloud`);
    }
    known(s.id,people,s.focus,'person');
    for(const p of s.introduces??[])known(s.id,people,p,'person');
    if(!EVIDENCE.includes(s.evidence))error(s.id,`unknown evidence "${s.evidence}"`);
    if(s.evidence!=='documented'&&!s.note)error(s.id,`${s.evidence} shot needs a note`);
    if(!s.eventIds?.length)error(s.id,'cites no event');
    for(const id of s.eventIds??[])if(known(s.id,events,id,'event')){
      const e=events.get(id);
      happened.add(id);
      // An introduction looks back, so its event may be older than the story around it.
      if(s.introduces)continue;
      if(e.order<lastOrder)warn(s.id,`event ${id} comes before one already shown`);
      lastOrder=Math.max(lastOrder,e.order);
    }
    if(s.quoteId&&known(s.id,quotes,s.quoteId,'quote')){
      for(const l of ['en','zh']){
        const text=s.caption?.[l]??'';
        if(!/[“「]/.test(text))warn(s.id,`quoteId is set but the ${l} caption has no quotation marks`);
        else if(!quoteIsWordForWord(text,quotes.get(s.quoteId)[l],l))warn(s.id,`the ${l} caption's wording differs from quote ${s.quoteId}`);
      }
      const speaker=people.get(quotes.get(s.quoteId).speaker)?.name?.en?.replace(/ \(.*\)$/,'');
      if(speaker&&!speakerIsClear(s.caption?.en??'',speaker))warn(s.id,`say in the same sentence that ${speaker} speaks: "${s.caption?.en}"`);
    }
    for(const l of ['en','zh']){
      const text=s.caption?.[l]??'';
      if(/[“”「」]/.test(text.replace(/“[^“”]*”|「[^「」]*」/g,'')))error(s.id,`a quotation mark is not closed in the ${l} caption`);
      for(const line of unmarkedSpeech(text,l))warn(s.id,`is this someone's direct words? Put them in marks (${l}): "${line}"`);
    }

    if(!s.map){incomplete(s.id,'no map');for(const k of s.kills??[])dead.set(k.victim,s.id);continue}
    const routes=new Map((s.map.routes??[]).map(r=>[r.id,r]));
    const forces=new Map((s.map.forces??[]).map(f=>[f.id,f]));
    if(forces.size!==(s.map.forces??[]).length)error(s.id,'the same force appears twice');
    for(const r of routes.values()){
      const ok=(r.waypoints??[]).length>1&&r.waypoints.every(p=>point(`${s.id} ${r.id}`,p));
      if(!ok)error(s.id,`route ${r.id} needs at least two valid waypoints`);
      if(!['documented','reconstructed','literary'].includes(r.basis))error(s.id,`route ${r.id} needs a basis`);
      if(ok)for(let i=1;i<r.waypoints.length;i++){
        const km=distanceKm(r.waypoints.slice(i-1,i+1));
        if(km>STRAIGHT_KM)warn(s.id,`route ${r.id} runs ${km.toFixed(0)} km in a straight line; add waypoints along the road`);
      }
      const riders=[...forces.values()].filter(f=>f.routeId===r.id);
      if(!riders.length)error(s.id,`no force uses route ${r.id}`);
      if(ok&&r.days>0&&riders.some(f=>['infantry','supply'].includes(f.kind))){
        const pace=distanceKm(r.waypoints)/r.days;
        if(pace>INFANTRY_KM_PER_DAY)warn(s.id,`route ${r.id} is ${pace.toFixed(0)} km a day; cite a passage that explains the speed`);
      }
    }
    for(const p of s.map.frame??[])point(`${s.id} frame`,p);
    for(const p of s.map.places??[]){
      point(`${s.id} place`,p.coordinates);
      if(!p.name?.en||!p.name?.zh)error(s.id,'a named place needs both languages');
    }
    for(const f of forces.values()){
      const where=`${s.id} ${f.id}`;
      const placed=['start','end'].map(k=>point(`${where} ${k}`,f[k]?.coordinates)).every(Boolean);
      for(const k of ['start','end'])if(!STATUS.includes(f[k]?.status))error(where,`unknown ${k} status "${f[k]?.status}"`);
      if(!EVIDENCE.includes(f.evidence))error(where,`unknown evidence "${f.evidence}"`);
      if(!f.commanders?.length&&!f.unnamedLeader)error(where,'name a commander, or set unnamedLeader to say why not');
      for(const p of f.commanders??[]){
        known(where,people,p,'person');
        if(dead.has(p))error(where,`${p} was killed in ${dead.get(p)}`);
      }
      const before=last.get(f.id);
      if(BEATEN.includes(f.start?.status)&&!BEATEN.includes(before?.status))error(where,`starts ${f.start.status} before anything beats it`);
      if(placed){
        const far=(a,b)=>distanceKm([a,b])>2;
        if(before?.coordinates&&far(before.coordinates,f.start.coordinates)&&!f.movedOffscreen)warn(where,'starts away from where the last shot left it; add a route, or say why in movedOffscreen');
        if(f.routeId){
          const r=routes.get(f.routeId);
          if(!r)error(where,`unknown route ${f.routeId}`);
          else if(r.waypoints?.length>1&&(far(r.waypoints[0],f.start.coordinates)||far(r.waypoints.at(-1),f.end.coordinates)))error(where,`route ${r.id} does not join its start and end`);
        }else if(far(f.start.coordinates,f.end.coordinates))error(where,'moves without a route');
      }
      last.set(f.id,f.end??{});
    }
    for(const c of s.map.clashes??[]){
      const a=forces.get(c.attackerId),b=forces.get(c.defenderId);
      if(!a||!b)error(s.id,'a clash names a force that is not on the map');
      else if(a.factionId===b.factionId&&!c.sameFactionReason)error(s.id,`${a.id} and ${b.id} fight but share a faction; set sameFactionReason if that is right`);
      if(a&&b)for(const [f,foe] of [[a,b],[b,a]]){
        const at=[f.start,f.end,foe.start].map(x=>x?.coordinates);
        if(routes.get(f.routeId)?.kind==='retreat'&&at.every(Boolean)&&distanceKm([at[1],at[2]])<distanceKm([at[0],at[2]]))warn(`${s.id} ${f.id}`,`retreats toward ${foe.id}; start the retreat where they fought, or show the ride out as its own shot`);
      }
    }
    for(const t of s.map.territory??[]){
      if(known(s.id,events,t.eventId,'event')&&!happened.has(t.eventId))error(s.id,`${t.area} changes hands before event ${t.eventId}`);
    }
    for(const k of s.kills??[]){
      const force=p=>[...forces.values()].find(f=>f.commanders?.includes(p));
      if(!['novel','records','dramatized'].includes(k.basis))error(s.id,'a kill needs basis novel, records or dramatized');
      if(k.basis!=='records'&&!s.note)error(s.id,`a ${k.basis} kill needs a note`);
      for(const role of ['killer','victim'])if(known(s.id,people,k[role],'person')&&!force(k[role]))error(s.id,`${role} ${k[role]} is not on the map`);
      // The blow lands when the riding stops, so a killer who is riding away has already struck.
      const [by,of]=[force(k.killer),force(k.victim)];
      const apart=end=>Math.hypot(by[end].coordinates[0]-of[end].coordinates[0],by[end].coordinates[1]-of[end].coordinates[1]);
      if(by?.routeId&&of&&by.start?.coordinates&&of.start?.coordinates&&apart('end')>apart('start')+.02)error(s.id,`${k.killer} rides away from ${k.victim} in the shot that kills them. Put the kill in the shot where they meet`);
      dead.set(k.victim,s.id);
    }
  }
  if(final)for(const f of d.findings??[]){
    for(const id of f.shotIds??[])if(!shotAt.has(id))error(f.id,`unknown shot "${id}"`);
    if(f.status==='open')error(f.id,`still open: ${f.problem}`);
  }
  return {errors,warnings,counts:{events:events.size,quotes:quotes.size,moments:moments.length,shots:shots.length}};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),at=args.indexOf('--texts');
  const folder=at<0?undefined:args.splice(at,2)[1];
  const file=args.find(a=>!a.startsWith('--'));
  if(!file){console.error('Usage: node check-dossier.mjs <dossier.json> [--final] [--texts <folder>]');process.exit(2)}
  const texts=folder&&(id=>{const f=join(folder,`${id}.txt`);return existsSync(f)?readFileSync(f,'utf8'):undefined});
  const r=check(JSON.parse(readFileSync(file,'utf8')),{final:args.includes('--final'),texts});
  for(const e of r.errors)console.log('ERROR  '+e);
  for(const w of r.warnings)console.log('check  '+w);
  console.log(`${r.errors.length} errors, ${r.warnings.length} to check. `+Object.entries(r.counts).map(([k,v])=>`${v} ${k}`).join(', ')+'.');
  process.exit(r.errors.length?1:0);
}
