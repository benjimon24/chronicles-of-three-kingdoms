// Ground detail for close views of the Guandu campaign.
// Documented in the sources, with outlines and exact sites reconstructed:
//   Ji River      past Juan, Yuanwu, Yangwu, Wuchao Marsh and Fengqiu (水經注 卷七)
//   Wuchao Marsh  southeast of Suanzao, on the Ji (水經注 卷七)
//   Putian Marsh  west of Zhongmu, 40 by 20 li, reaching east to Guandu, north to the canal (水經注 卷二十二)
//   Sand dunes    Yuan Shao's camps ran along them for tens of li (三國志 卷一)
//   Siege works   mounds, towers, tunnels and Cao Cao's long trench (三國志 卷六)
//   County seats  CHGIS, 200 CE
// Fields, trees, villages and sandbars are illustrative. The plain was farmed, but no source maps it.
import type {GeoFeature,GeoFeatureCollection,GeoGeometry,GeoPolygon} from '../../types/atlas';
import {buildCurvedArc,smoothPolygonRing} from '../../geo/geometry';
import {HISTORICAL_CANALS_GEOJSON,YELLOW_RIVER_HAN_COURSE_GEOJSON} from './chinaBaseGeo';
import {places} from '../guanduScenes';

type Point=[number,number];
const river=buildCurvedArc(YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates,0,12);
const canal=HISTORICAL_CANALS_GEOJSON.features[0].geometry.coordinates;
export const jiRiver:Point[]=[[113.62,35.016],[113.79,35.008],[113.96,35.022],[114.09,35.012],[114.18,35.062],[114.28,35.075],[114.41,35.072],[114.62,35.05],[114.92,35.08]];
export const marshes:{en:string;zh:string;label:Point;ring:Point[]}[]=[
  {en:'Wuchao Marsh',zh:'烏巢澤',label:[114.225,35.082],ring:[[114.155,35.056],[114.185,35.078],[114.235,35.092],[114.275,35.082],[114.262,35.058],[114.215,35.046],[114.178,35.045]]},
  {en:'Putian Marsh',zh:'圃田澤',label:[113.945,34.715],ring:[[113.862,34.755],[113.92,34.768],[113.985,34.742],[114.045,34.727],[114.05,34.7],[114.01,34.675],[113.94,34.668],[113.878,34.69]]},
];
export const countySeats:{en:string;zh:string;at:Point}[]=[
  {en:'Juan',zh:'卷',at:[113.788,35.039]},{en:'Yuanwu',zh:'原武',at:[113.963,35.052]},{en:'Suanzao',zh:'酸棗',at:[114.066,35.139]},
  {en:'Yan',zh:'燕',at:[114.351,35.247]},{en:'Fengqiu',zh:'封丘',at:[114.409,35.04]},{en:'Junyi',zh:'浚儀',at:[114.343,34.785]},
  {en:'Huojia',zh:'獲嘉',at:[113.782,35.186]},{en:'Ji',zh:'汲',at:[113.969,35.382]},{en:'Zhaoge',zh:'朝歌',at:[114.194,35.606]},
];

const km=(a:readonly number[],b:readonly number[])=>Math.hypot((a[0]-b[0])*91,(a[1]-b[1])*111);
const near=(p:Point,line:readonly Point[],d:number)=>line.some((b,i)=>{
  if(!i)return km(p,b)<d;
  const a=line[i-1],dx=(b[0]-a[0])*91,dy=(b[1]-a[1])*111;
  const t=Math.max(0,Math.min(1,((p[0]-a[0])*91*dx+(p[1]-a[1])*111*dy)/(dx*dx+dy*dy||1)));
  return km(p,[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])<d;
});
export function inside([x,y]:Point,ring:readonly Point[]) {
  let hit=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [xi,yi]=ring[i],[xj,yj]=ring[j];
    if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;
  }
  return hit;
}
/** Repeatable noise, so the countryside looks the same on every visit. */
const noise=(i:number,j:number,k:number)=>{const n=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return n-Math.floor(n)};
const dunes:Point[]=Array.from({length:11},(_,i)=>[113.915+i*.028,34.897+.007*Math.sin(i*2.1)]);
const seats=[...countySeats.map(s=>s.at),places['Baima walls'],places.Yangwu,places.Liyang];
/** Dry, level ground away from water, dunes and the western hills. */
export function farmable(p:Point) {
  if(p[0]<113.5&&p[1]<34.86||p[0]<114.12&&p[1]>35.42)return false;
  return !near(p,river,2.2)&&!near(p,canal,.9)&&!near(p,jiRiver,.8)&&!near(p,dunes,1.8)&&!marshes.some(m=>inside(p,m.ring)||near(p,m.ring,.7));
}

type Props={kind:string;from:number;to:number;tint?:number;size?:number};
const features:GeoFeature<GeoGeometry,Props>[]=[];
const always={from:-1,to:99};
const add=(geometry:GeoGeometry,kind:string,rest:Partial<Props>={})=>features.push({type:'Feature',properties:{kind,...always,...rest},geometry});
const spot=(at:Point,kind:string,rest?:Partial<Props>)=>add({type:'Point',coordinates:at},kind,rest);
const area=(ring:Point[],kind:string,rest?:Partial<Props>)=>add({type:'Polygon',coordinates:[[...ring,ring[0]]]} as GeoPolygon,kind,rest);

for(let i=0;i<74;i++)for(let j=0;j<74;j++){
  const p:Point=[113.26+(i+.5+.5*(noise(i,j,1)-.5))*.024,34.26+(j+.5+.5*(noise(i,j,2)-.5))*.02];
  if(!farmable(p))continue;
  const roll=noise(i,j,3);
  if(roll>.94)spot(p,'village',{size:1});
  else if(roll>.7)spot(p,'trees',{size:.9+.2*noise(i,j,9)});
}
// Plowed land spreads around each town in one uneven stretch that stops short of the water.
seats.forEach((seat,k)=>{
  const ring=Array.from({length:22},(_,n):Point=>{
    const a=n/22*2*Math.PI,at=(r:number):Point=>[seat[0]+r*Math.cos(a)/91,seat[1]+r*Math.sin(a)/111];
    let r=1.5;
    const reach=4.5+4.5*noise(k,n,4);
    while(r<reach&&farmable(at(r+.8)))r+=.4;
    return at(r);
  });
  area(smoothPolygonRing([...ring,ring[0]],2).slice(0,-1),'field');
});
for(const m of marshes){
  area(smoothPolygonRing([...m.ring,m.ring[0]],2).slice(0,-1),'marsh');
}
add({type:'LineString',coordinates:buildCurvedArc(jiRiver,0,10)},'stream');
for(const {at} of countySeats)spot(at,'walls');
dunes.forEach((p,i)=>{spot(p,'dune',{size:1});spot([p[0]+.013,p[1]-.008-.004*(i%2)],'dune',{size:1})});
// Bars lie along the current.
for(let i=5;i<river.length-1;i+=4){
  const [a,b]=[river[i],river[i+1]],mid:Point=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(mid[0]>115.2)break;
  const angle=Math.atan2((b[1]-a[1])*111,(b[0]-a[0])*91),long=.9+noise(i,1,21),off=(noise(i,2,22)-.5)*.35;
  area(Array.from({length:12},(_,k):Point=>{
    const t=k/12*2*Math.PI,x=long*Math.cos(t),y=off+.13*Math.sin(t);
    return [mid[0]+(x*Math.cos(angle)-y*Math.sin(angle))/91,mid[1]+(x*Math.sin(angle)+y*Math.cos(angle))/111];
  }),'bar');
}
// Works of war appear with the shot that brings them, counted from zero across all sixty.
const offset=([x,y]:Point,e:number,n:number):Point=>[x+e/91,y+n/111];
for(const [e,n] of [[-1.6,1.1],[1.4,1.5],[-.4,2.4]])spot(offset(places.Baima,e,n),'tent',{from:16,to:25});
for(const [e,n] of [[-1.5,-1],[1.6,-.9],[.1,-2]])spot(offset(places.Guandu,e,n),'tent',{from:9});
for(const p of dunes.filter((_,i)=>i%2===0))spot([p[0]+.006,p[1]-.022],'tent',{from:36});
for(const e of [-3.4,-1.2,1.3,3.5]){
  spot(offset(places['Siege lines'],e,-1.6),'mound',{from:37,to:55});
  if(e<3)spot(offset(places['Siege lines'],e+1.1,-1.1),'tower',{from:37,to:38});
}
for(const e of [-1.6,.4,2.2])add({type:'LineString',coordinates:[offset(places['Siege lines'],e,-1.8),offset(places['Guandu walls'],e*.8,.5)]},'tunnel',{from:38,to:55});
add({type:'LineString',coordinates:[offset(places['Guandu walls'],-3.4,-.2),offset(places['Guandu walls'],-1,.3),offset(places['Guandu walls'],1.4,.3),offset(places['Guandu walls'],3.6,-.3)]},'trench',{from:38,to:56});
for(const [e,n] of [[-.9,-.7],[.9,-.6],[1.5,.2],[-1.5,.1]])spot(offset(places.Wuchao,e,n),'wagon',{from:40,to:53});
for(const [e,n] of [[-.7,.4],[.6,.7],[1.2,-.3]])spot(offset(places['South of Yanjin'],e,n),'wagon',{from:28,to:30});

export const guanduTerrain:GeoFeatureCollection<GeoGeometry,Props>={type:'FeatureCollection',features};
