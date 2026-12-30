import {createPortal} from 'react-dom';
import {useLayoutEffect,useRef} from 'react';
import type {Map as AtlasMap} from 'maplibre-gl';
import {YELLOW_RIVER_HAN_COURSE_GEOJSON} from '../data/geo/chinaBaseGeo';
import {MAP_LOCATIONS} from '../data/locations';
import {places as p,eastRoad} from '../data/guanduScenes';
import {campaignState} from '../engine/campaignState';
import {useChinese} from '../data/reader';

type Point=[number,number];
const river=YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates;
const location=(id:string)=>MAP_LOCATIONS.find(p=>p.id===id)!.coordinates;
const roads:Point[][]=[
  [location('luoyang'),location('hulao-pass'),[113.66,34.79],[113.9,34.785],[114.02,34.752],p.Guandu],
  [location('xuchang'),[113.94,34.36],p.Guandu],
  [p.Ye,p.Liyang],
  [p.Guandu,p['Yanjin ford'],...eastRoad,p['Baima walls']],
  [p.Yangwu,p['Northern camp'],p['Siege lines'],p['Guandu walls'],p.Guandu],
];
const grain:Point[]=[p['Supply road'],p.Wuchao,p['Northern camp']];
const front:Point[]=[p.Guandu,p['Guandu walls'],p['Siege lines'],p['Northern camp']];
const inset=([x,y]:Point)=>[(x-113.2)*84,10+(36.4-y)*53];
const route=(path:Point[],fn:(p:Point)=>number[])=>path.map(p=>fn(p).join(',')).join(' ');
export function CampaignMap({map,beat,terrain,routes,control,film}:{map:AtlasMap;beat:number;terrain:boolean;routes:boolean;control:boolean;film:boolean}) {
 const mini=useRef<SVGRectElement>(null);
 const overlay=useRef<SVGSVGElement>(null);
 const zh=useChinese();
 const {supply,burned,camp,advance}=campaignState(beat);
 useLayoutEffect(()=>{
   const draw=()=>{
     const project=(p:Point)=>{const {x,y}=map.project(p);return [x,y]};
     const svg=overlay.current;
     if(!svg)return;
     svg.style.visibility=map.getZoom()<5.9?'hidden':'visible';
     // Roads widen from dotted lines to tracks as the camera closes in.
     svg.style.setProperty('--road',String(1.5+Math.max(0,map.getZoom()-8.5)*1.5));
     svg.querySelectorAll('polyline').forEach(line=>{
       const path=line.dataset.route==='grain'?grain:line.dataset.route==='front'?front:roads[Number(line.dataset.route)];
       line.setAttribute('points',route(path,project));
     });
     svg.querySelectorAll('circle').forEach(node=>{
       const [x,y]=project(node.dataset.camp==='north'?grain[2]:grain[1]);
       node.setAttribute('cx',String(x));node.setAttribute('cy',String(y));
     });
     const b=map.getBounds();
     const [x,y]=inset([b.getWest(),b.getNorth()]);
     const [r,d]=inset([b.getEast(),b.getSouth()]);
     const rect=mini.current;
     if(rect)for(const [k,v] of Object.entries({x,y,width:r-x,height:d-y}))rect.setAttribute(k,String(v));
   };
   draw();map.on('move',draw);map.on('resize',draw);
   return ()=>{map.off('move',draw);map.off('resize',draw)};
 },[map,beat,terrain,routes,control,film]);
 return <>
 {createPortal(<svg ref={overlay} className="campaign-paths" aria-hidden="true" fill="none">
 {terrain&&roads.map((_,i)=><polyline key={i} data-route={i} className="road"/>)}
 {control&&advance&&<polyline key={'front-'+advance} data-route="front" className="front-line" pathLength="100" stroke={advance==='yuan'?'#e8ad35':'#468bd6'} strokeWidth="17" strokeLinecap="round" strokeOpacity=".36" strokeDasharray={advance==='yuan'?'0 38 62':'100'}/>}
 {routes&&supply&&<polyline data-route="grain" stroke={burned?'#862e20':'#fff0bd'} strokeWidth="3" strokeDasharray={burned?'3 12':'9 5'} className={burned?'':'grain-road'}/>}
 {control&&beat>=40&&<circle data-camp="stores" key={'stores-'+burned} r="38" className="control-ring" stroke={burned?'#fb9b64':'#fff1ac'} fill={burned?'#98341c63':'#cd962b47'}/>}
 {control&&beat>=36&&<circle data-camp="north" key={'camp-'+camp} r="40" className="control-ring" stroke={camp==='cao'?'#badaff':camp==='abandoned'?'#cabca9':'#fff1ac'} fill={camp==='cao'?'#2861a358':camp==='abandoned'?'#31281e50':'#cd962b47'}/>}
 </svg>,map.getCanvasContainer())}
 {film&&<aside className="campaign-mini" data-map-obstacle="" aria-label="Guandu campaign overview">
 <svg viewBox="0 0 150 150">
 <polyline points={route(river,inset)} stroke="#72a2b7" strokeWidth="2" fill="none"/>
 {terrain&&roads.map((road,i)=><polyline key={i} points={route(road,inset)} stroke="#b5996a" strokeDasharray="2 3" fill="none"/>)}
 {routes&&supply&&<polyline points={route(grain,inset)} stroke={burned?'#f97d54':'#ffda84'} strokeWidth="2" strokeDasharray={burned?'2 3':undefined} fill="none"/>}
 {control&&advance&&<polyline points={route(advance==='yuan'?front.slice(2):front,inset)} stroke={advance==='yuan'?'#e8ad35':'#69a8ec'} strokeWidth="4" fill="none"/>}
 {control&&beat>=36&&<circle cx={inset(p['Northern camp'])[0]} cy={inset(p['Northern camp'])[1]} r="3" fill={camp==='cao'?'#69a8ec':camp==='abandoned'?'#a89f93':'#e8ad35'}/>}
 {([[...p.Ye,'Ye','鄴'],[...p['Baima walls'],'Baima','白馬'],[...p.Guandu,'Guandu','官渡'],[...p.Wuchao,'Wuchao','烏巢']] as const).map(([lon,lat,en,cn])=>{
 const [x,y]=inset([lon,lat]);return <g key={en}><circle cx={x} cy={y} r="2" fill="#f1ce88"/><text x={x-5} y={y+3} textAnchor="end" fontSize="10" fill="#fff4df">{zh?cn:en}</text></g>})}
 <rect ref={mini} fill="#ffdd991c" stroke="#ffdb86"/>
 </svg>
 <small>{control&&camp==='cao'?(zh?'曹軍占領袁營':'Cao takes the camp'):control&&camp==='abandoned'?(zh?'袁軍潰逃':'Northern rout'):routes&&(supply||burned)?(burned?(zh?'糧道中斷':'Supply cut'):(zh?'烏巢糧道':'Wuchao supply line')):(zh?'官渡戰局':'Guandu campaign')}</small>
 </aside>}
 </>
}
