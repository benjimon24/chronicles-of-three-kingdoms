// Ground detail for close views of the Guandu campaign.
// Documented in the sources, with outlines and exact sites reconstructed:
//   Ji River      past Juan, Yuanwu, Yangwu, Wuchao Marsh and Fengqiu (水經注 卷七)
//   Wuchao Marsh  southeast of Suanzao, on the Ji (水經注 卷七)
//   Putian Marsh  west of Zhongmu, 40 by 20 li, reaching east to Guandu, north to the canal (水經注 卷二十二)
//   Sand dunes    Yuan Shao's camps ran along them for tens of li (三國志 卷一)
//   Siege works   mounds, tunnels and Cao Cao's long trench (三國志 卷六)
//   County seats  CHGIS, 200 CE
// The ground itself is painted from real elevations. Nothing is scattered for decoration: every feature here has a source.
import type {GeoFeature,GeoFeatureCollection,GeoGeometry} from '../../types/atlas';
import {buildCurvedArc,smoothPolygonRing} from '../../geo/geometry';
import {places} from '../guanduScenes';

type Point=[number,number];
/** Corners of public/geo/guandu-ground.webp, painted by scripts/paint_ground.py. */
export const groundBounds:[Point,Point,Point,Point]=[[112.95,36.25],[115.75,36.25],[115.75,34.12],[112.95,34.12]];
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

export function inside([x,y]:Point,ring:readonly Point[]) {
  let hit=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [xi,yi]=ring[i],[xj,yj]=ring[j];
    if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;
  }
  return hit;
}
type Props={kind:string;from:number;to:number};
const features:GeoFeature<GeoGeometry,Props>[]=[];
const always={from:-1,to:99};
const add=(geometry:GeoGeometry,kind:string,rest:Partial<Props>={})=>features.push({type:'Feature',properties:{kind,...always,...rest},geometry});
add({type:'LineString',coordinates:buildCurvedArc(jiRiver,0,10)},'stream');
/** An uneven shore: each side of the outline bends a little in or out. */
function shore(ring:Point[],depth:number):Point[] {
  const bent=ring.flatMap((a,i):Point[]=>{
    const b=ring[(i+1)%ring.length],dx=b[0]-a[0],dy=b[1]-a[1];
    return [a,...[.3,.62].map((t,k):Point=>{
      const out=depth*Math.sin(i*2.7+k*2.3);
      return [a[0]+dx*t-dy*out,a[1]+dy*t+dx*out];
    })];
  });
  return smoothPolygonRing([...bent,bent[0]],3);
}
for(const m of marshes)add({type:'Polygon',coordinates:[shore(m.ring,.07)]},'marsh');
/** The sand ridge, about 25 km long and 2 km wide. It matters from the shot where the camps line up along it. */
export const duneLabel:Point=[114.13,34.873];
add({type:'Polygon',coordinates:[shore([[113.91,34.897],[113.97,34.908],[114.05,34.9],[114.12,34.909],[114.19,34.902],[114.2,34.892],[114.13,34.888],[114.05,34.883],[113.98,34.888]],.02)]},'dune',{from:35});
// Works of war appear with the shot that brings them, counted from zero across all sixty.
const offset=([x,y]:Point,e:number,n:number):Point=>[x+e/91,y+n/111];
add({type:'LineString',coordinates:[[-3.8,-1.35],[-1.6,-1.65],[.6,-1.7],[2.4,-1.5],[4,-1.2]].map(([e,n])=>offset(places['Siege lines'],e,n))},'rampart',{from:37,to:55});
for(const e of [-1.6,.4,2.2])add({type:'LineString',coordinates:[offset(places['Siege lines'],e,-1.8),offset(places['Guandu walls'],e*.8,.5)]},'tunnel',{from:38,to:55});
add({type:'LineString',coordinates:[offset(places['Guandu walls'],-3.4,-.2),offset(places['Guandu walls'],-1,.3),offset(places['Guandu walls'],1.4,.3),offset(places['Guandu walls'],3.6,-.3)]},'trench',{from:38,to:56});

export const guanduTerrain:GeoFeatureCollection<GeoGeometry,Props>={type:'FeatureCollection',features};
