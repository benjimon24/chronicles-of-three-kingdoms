#!/usr/bin/env node
// Follows every person through a dossier, whichever army marker they are under, and checks that the journey makes sense.
// Usage: node check-movement.mjs <dossier.json> [--journeys] [--terrain]
// --journeys prints where each person is in every shot, to compare with the sources.
// --terrain looks for roads drawn over mountains. It downloads public elevation tiles and keeps them in the temp folder.
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inflateSync} from 'node:zlib';
import {distanceKm} from './check-dossier.mjs';

const gazetteer=JSON.parse(readFileSync(new URL('./han-places.json',import.meta.url),'utf8'));
const JUMP_KM=12,FAR_JUMP_KM=60,SAME_PLACE_KM=30;
const STEEP=.12,STEEP_KM=5;
const COMPASS={north:0,northeast:45,east:90,southeast:135,south:180,southwest:225,west:270,northwest:315};
const MOVES=/\b(?:rides?|marche?s?|flees?|goes|go|races?|pours?|runs?|retreats?|heads?|turns?|leads?|chases?|hurr(?:y|ies)|gallops?|rush(?:es)?|sails?|withdraws?|escapes?|storms?|comes?)\b[^.,;!?“”]*?\b(north|south|east|west)(east|west)?\b(?! (?:gate|wall|of\b|side|bank|camp))/i;

export function bearing(a,b){
  const dx=(b[0]-a[0])*Math.cos((a[1]+b[1])*Math.PI/360),dy=b[1]-a[1];
  return (Math.atan2(dx,dy)*180/Math.PI+360)%360;
}
const turn=(a,b)=>Math.abs((a-b+540)%360-180);

export function checkMovement(d){
  const warnings=[],journeys=new Map(),named=new Map();
  const warn=(where,text)=>warnings.push(`${where}: ${text}`);
  const shots=[...(d.moments??[])].sort((a,b)=>a.order-b.order).flatMap(m=>(m.shots??[]).map(s=>({...s,momentId:m.id}))).filter(s=>s.map);
  const last=new Map(),fights=[];   // fights: who met whom, with the shot's position in the story
  for(const [i,s] of shots.entries()){
    for(const c of s.map.clashes??[])fights.push({i,pair:[c.attackerId,c.defenderId]});
    const routes=new Map((s.map.routes??[]).map(r=>[r.id,r])),here=new Map();
    for(const f of s.map.forces??[]){
      const where=`${s.id} ${f.id}`,route=routes.get(f.routeId);
      for(const end of [f.start,f.end])if(end?.place&&end.coordinates){
        const seat=gazetteer.places[end.place];
        if(seat){
          const km=distanceKm([seat,end.coordinates]);
          if(km>gazetteer.toleranceKm)warn(where,`is drawn ${km.toFixed(0)} km from ${end.place}`);
        }
        const seen=named.get(end.place);
        if(!seen)named.set(end.place,{at:end.coordinates,shot:s.id});
        else if(!/road|field|river|camp/i.test(end.place)&&distanceKm([seen.at,end.coordinates])>SAME_PLACE_KM)
          warn(where,`"${end.place}" is ${distanceKm([seen.at,end.coordinates]).toFixed(0)} km from where ${seen.shot} put it`);
        const side=end.place.match(/^(North|South|East|West)(east|west)? of (.+)$/i),around=side&&gazetteer.places[side[3]];
        if(around&&distanceKm([around,end.coordinates])>3){
          const want=COMPASS[(side[1]+(side[2]??'')).toLowerCase()];
          if(turn(want,bearing(around,end.coordinates))>68)warn(where,`"${end.place}" is drawn on another side of ${side[3]}`);
        }
      }
      for(const p of f.commanders??[]){
        if(here.has(p)&&distanceKm([here.get(p),f.end.coordinates])>2)warn(s.id,`${p} is in two places at once`);
        here.set(p,f.end.coordinates);
        const before=last.get(p),km=before?distanceKm([before.at,f.start.coordinates]):0;
        if(km>JUMP_KM&&!f.movedOffscreen)warn(where,`${p} was ${km.toFixed(0)} km away in ${before.shot}; show the journey or explain it in movedOffscreen`);
        else if(km>FAR_JUMP_KM&&s.map.newView!==true&&before.momentId===s.momentId)warn(where,`${p} jumps ${km.toFixed(0)} km while the viewer is watching`);
        if(!journeys.has(p))journeys.set(p,[]);
        journeys.get(p).push({shot:s.id,from:f.start.place,to:f.end.place,at:f.end.coordinates,
          unseenKm:Math.round(km),why:f.movedOffscreen,routeKm:route?Math.round(distanceKm(route.waypoints)):0,basis:route?.basis??f.evidence,status:f.end.status});
        last.set(p,{at:f.end.coordinates,shot:s.id,momentId:s.momentId});
      }
      // Someone pulling back should end farther from whoever they have just fought.
      if(route?.kind==='retreat')for(const foe of s.map.forces){
        if(!fights.some(x=>i-x.i<3&&x.pair.includes(f.id)&&x.pair.includes(foe.id)&&f!==foe))continue;
        const was=distanceKm([f.start.coordinates,foe.start.coordinates]),now=distanceKm([f.end.coordinates,foe.start.coordinates]);
        if(now<was-1)warn(where,`retreats toward ${foe.id}`);
      }
    }
    // Someone in the field stays in sight until they are beaten, killed or gone.
    const before=shots[i-1];
    if(before?.momentId===s.momentId&&!s.map.newView&&!s.introduces){
      // Only those whose place is still in view count.
      const seen=[...(s.map.forces??[]).flatMap(f=>[f.start.coordinates,f.end.coordinates]),...[...routes.values()].flatMap(r=>r.waypoints),...(s.map.frame??[])];
      const inView=p=>[0,1].every(k=>{const v=seen.map(q=>q[k]),lo=Math.min(...v),hi=Math.max(...v),room=(hi-lo)*.2+.08;return p[k]>=lo-room&&p[k]<=hi+room});
      const killed=new Set((before.kills??[]).map(k=>k.victim)),left=new Set(s.map.leaves??[]);
      for(const f of before.map.forces??[])if(f.kind!=='garrison'&&f.end.status!=='routed'&&inView(f.end.coordinates))for(const p of f.commanders??[])
        if(!here.has(p)&&!killed.has(p)&&!left.has(p))warn(s.id,`${p} was on the map in ${before.id} and is gone; keep them, or list them in map.leaves`);
    }
    const said=(s.caption?.en??'').match(MOVES);
    if(said){
      const word=(said[1]+(said[2]??'')).toLowerCase();
      const lines=[...routes.values()].filter(r=>r.waypoints?.length>1);
      if(!lines.length)warn(s.id,`the caption says "${said[0]}" but nothing moves on the map`);
      else if(!lines.some(r=>turn(COMPASS[word],bearing(r.waypoints[0],r.waypoints.at(-1)))<=68))warn(s.id,`the caption says "${said[0]}" but no route goes ${word}`);
    }
  }
  return {warnings,journeys,shots};
}

// Reads the 8-bit RGB tiles this service sends. Zoom 9 is about 250 m a pixel here.
const ZOOM=9,WORLD=2**ZOOM*256;
function pixels(png){
  let at=8,width=0,channels=3;const parts=[];
  while(at<png.length){
    const size=png.readUInt32BE(at),type=png.toString('latin1',at+4,at+8),body=png.subarray(at+8,at+8+size);
    if(type==='IHDR'){width=body.readUInt32BE(0);if(body[8]!==8||![2,6].includes(body[9])||body[12])throw new Error('unexpected tile format');channels=body[9]===6?4:3}
    if(type==='IDAT')parts.push(body);
    at+=size+12;
  }
  const raw=inflateSync(Buffer.concat(parts)),row=width*channels,out=Buffer.alloc(row*width);
  for(let y=0;y<width;y++){
    const kind=raw[y*(row+1)];
    for(let x=0;x<row;x++){
      const a=x>=channels?out[y*row+x-channels]:0,b=y?out[(y-1)*row+x]:0,c=x>=channels&&y?out[(y-1)*row+x-channels]:0;
      const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
      const guess=[0,a,b,(a+b)>>1,pa<=pb&&pa<=pc?a:pb<=pc?b:c][kind];
      out[y*row+x]=raw[y*(row+1)+1+x]+guess;
    }
  }
  return {out,row,channels};
}
export async function steepRoads(shots){
  const folder=join(tmpdir(),'three-kingdoms-elevation');mkdirSync(folder,{recursive:true});
  const tiles=new Map();
  const tile=(x,y)=>{
    const key=`${x}_${y}`;
    if(!tiles.has(key))tiles.set(key,(async()=>{
      const file=join(folder,`${ZOOM}_${key}.png`);
      if(!existsSync(file)){
        const res=await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${ZOOM}/${x}/${y}.png`,{signal:AbortSignal.timeout(20000)});
        if(!res.ok)throw new Error(`elevation tile ${key}: ${res.status}`);
        writeFileSync(file,Buffer.from(await res.arrayBuffer()));
      }
      return pixels(readFileSync(file));
    })());
    return tiles.get(key);
  };
  const height=async([lng,lat])=>{
    const x=Math.floor((lng+180)/360*WORLD),y=Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*WORLD);
    const {out,row,channels}=await tile(x>>8,y>>8),i=(y&255)*row+(x&255)*channels;
    return out[i]*256+out[i+1]+out[i+2]/256-32768;
  };
  const found=[];
  await Promise.all(shots.flatMap(s=>(s.map.routes??[]).filter(r=>!r.overMountains).map(async r=>{
    const points=[];
    r.waypoints.slice(1).forEach((b,i)=>{
      const a=r.waypoints[i],n=Math.max(1,Math.round(distanceKm([a,b])));
      for(let k=0;k<n;k++)points.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);
    });
    const hs=await Promise.all(points.map(height));
    let steep=0,worst=0;
    hs.forEach((h,i)=>{if(i&&Math.abs(h-hs[i-1])/1000>STEEP){steep++;if(h>hs[worst])worst=i}});
    if(steep>=STEEP_KM)found.push(`${s.id} ${r.id}: ${steep} km of ${points.length} km over steep ground, up to ${Math.round(Math.max(...hs))} m near ${points[worst].map(n=>n.toFixed(2))}; follow a valley, or say in overMountains why the road crosses here`);
  })));
  return found.sort();
}

if(import.meta.url===pathToFileURL(process.argv[1]??'').href){
  const args=process.argv.slice(2),d=JSON.parse(readFileSync(args.find(a=>!a.startsWith('--')),'utf8'));
  const {warnings,journeys,shots}=checkMovement(d);
  const steep=args.includes('--terrain')?await steepRoads(shots):[];
  for(const w of [...warnings,...steep])console.log('check  '+w);
  if(args.includes('--journeys'))for(const [p,legs] of journeys){
    console.log(`\n${p}`);
    let shown='';
    for(const l of legs){
      const line=`${l.from}${l.routeKm?` → ${l.to} (${l.routeKm} km, ${l.basis})`:''} ${l.status}`+(l.unseenKm>2?`  [moved ${l.unseenKm} km unseen: ${l.why??'NO REASON'}]`:'');
      if(line!==shown)console.log(`  ${l.shot.padEnd(14)} ${line}`);
      shown=line;
    }
  }
  console.log(`${warnings.length+steep.length} to check. ${journeys.size} people followed through ${shots.length} shots.`);
  if(warnings.length+steep.length)process.exitCode=1;
}
