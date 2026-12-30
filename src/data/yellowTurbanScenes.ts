import dossierFile from '../../docs/scenarios/ch01-yellow-turbans/dossier.json';
import type {FactionId,OwnershipSpan,TerritoryZone} from '../types/atlas';
import {buildStory,openDossier,within,type Camp,type StoryDate} from './dossierScenes';
import {
  FOLLOWING_184,POLY_TURBAN_DONG,POLY_TURBAN_GUANGYANG,POLY_TURBAN_NANYANG,POLY_TURBAN_NORTH,POLY_TURBAN_RUNAN,POLY_TURBAN_YINGCHUAN,
} from './historicalTerritories';

// The Yellow Turban chapter: who stands with whom, and who holds what, scene by scene.
const book=openDossier(dossierFile,{
  // The captions call him by his title, so the map does too.
  'liu-hong':{en:'Emperor Ling',zh:'漢靈帝'},
});
const {from}=book;
export const {personName,shotIndex}=book;

const rebels=new Set([
  'zhang-jue','zhang-bao','zhang-liang','ma-yuanyi','tang-zhou','bo-cai','peng-tuo','bu-ji','zhang-mancheng','zhao-hong','sun-xia','cheng-yuanzhi','deng-mao',
]);
const lingReigns=from('zj-1','su-2'), bianReigns=from('su-3');
export function campOf({commanders,factionId}:{commanders:string[];factionId:FactionId},i:number):Camp {
  if(factionId==='contested'||rebels.has(commanders[0]))return 'turban';
  if(commanders.includes('liu-hong')&&within(i,lingReigns)||commanders.includes('liu-bian')&&within(i,bianReigns))return 'court';
  // These two keep the colors they carry in the next chapters.
  if(commanders[0]==='dong-zhuo')return 'dong';
  if(commanders[0]==='yuan-shao')return 'yuan';
}

const court:OwnershipSpan={startYear:184,endYear:189,factionId:'han',ruler:{en:'Han court',zh:'漢廷'}};
const turbans:OwnershipSpan={startYear:184,endYear:184,factionId:'han',ruler:{en:'Yellow Turbans',zh:'黃巾軍'}};
type Change=NonNullable<TerritoryZone['change']>;
type Point=Change['at'];
const julu:Point=[115.04,37.22];
interface Region {zone:TerritoryZone;rises:string;falls:string;/** Where its last rebels stand. */last:Point;grows:[from:number,to:number]}
// Each region turns yellow where the records have it rise, and goes back to the court where its rebels are beaten.
const risings:Region[]=[
  {zone:POLY_TURBAN_NORTH,rises:'ri-3',falls:'gz-5',last:[115.03,38.03],grows:[0,.5]},
  {zone:POLY_TURBAN_YINGCHUAN,rises:'ri-3',falls:'cs-6',last:[113.765,34.205],grows:[.3,.9]},
  {zone:POLY_TURBAN_DONG,rises:'ri-answer',falls:'gz-1',last:[115.75,36.12],grows:[0,.4]},
  {zone:POLY_TURBAN_RUNAN,rises:'ri-answer',falls:'cs-6',last:[114.352,33.682],grows:[.2,.65]},
  {zone:POLY_TURBAN_GUANGYANG,rises:'ri-answer',falls:'gz-5',last:[116.39,39.9],grows:[.35,.8]},
  {zone:POLY_TURBAN_NANYANG,rises:'ri-answer',falls:'wn-6',last:[112.535,33.002],grows:[.5,1]},
];
const {north:home}=Object.fromEntries(risings.map(r=>[r.zone.id.split(':')[1],r]));
const centerOf=({coordinates:[ring]}:TerritoryZone):Point=>{
  const middle=(axis:0|1)=>{const v=ring.map(p=>p[axis]);return (Math.min(...v)+Math.max(...v))/2};
  return [middle(0),middle(1)];
};
// Zhang Jue heals the sick at home first. Then his disciples carry his teaching outward, nearest provinces first.
const following:[zone:TerritoryZone,starts:string,grows:[number,number]][]=[
  [FOLLOWING_184.ji,'zj-4',[.1,1]],[FOLLOWING_184.yan,'zj-5',[0,.45]],[FOLLOWING_184.qing,'zj-5',[.1,.55]],[FOLLOWING_184.you,'zj-5',[.15,.6]],
  [FOLLOWING_184.yu,'zj-5',[.3,.75]],[FOLLOWING_184.xu,'zj-5',[.35,.8]],[FOLLOWING_184.jing,'zj-5',[.5,1]],[FOLLOWING_184.yang,'zj-5',[.55,1]],
];
// The pale land belongs to the wide map of the first three moments. After that the story follows the fighting.
const followingEnds=shotIndex('ri-6')+1;
/** The nearest point of a region to Zhang Jue, so that it fills outward from his side. */
const towardJulu=(zone:TerritoryZone):Point=>{
  const [x,y]=centerOf(zone), t=.55;
  return [x+(julu[0]-x)*t,y+(julu[1]-y)*t];
};
function control(i:number) {
  const land:TerritoryZone[]=[];
  for(const [zone,starts,[from,to]] of following){
    const start=shotIndex(starts);
    if(i<start||i>=followingEnds)continue;
    const at=zone===FOLLOWING_184.ji?julu:towardJulu(zone);
    land.push(i===start?{...zone,change:{kind:'spreads',at,from,to}}:zone);
  }
  for(const {zone,rises,falls,last,grows:[from,to]} of risings){
    const start=shotIndex(rises), end=shotIndex(falls);
    if(i<start||i>end)continue;
    // The land draws back through the fighting and is gone once it is decided.
    land.push(i===start?{...zone,change:{kind:'spreads',at:last,from,to}}:i===end?{...zone,change:{kind:'falls',at:last,from:.25,to:1}}:zone);
  }
  const risen=i>=shotIndex(home.rises)&&i<shotIndex(home.falls);
  return {territories:land,owners:{luoyang:court,ye:court,xuchang:court,julu:risen?turbans:court}};
}

const dates:StoryDate[]=[
  ['zj',184,'Before 184','184 年以前'],['pl',184,'Early 184','184 年初'],['ri',184,'Second to third lunar month, 184','中平元年二月至三月'],
  ['pg',184,'Spring 184','184 年春'],['cs',184,'Fourth to sixth lunar month, 184','中平元年四月至六月'],['lz',184,'Sixth lunar month, 184','中平元年六月'],
  ['dz',184,'Sixth to eighth lunar month, 184','中平元年六月至八月'],['gz',184,'Tenth to eleventh lunar month, 184','中平元年十月至十一月'],
  ['wn',184,'Eleventh lunar month, 184','中平元年十一月'],['ht',185,'Winter 184 to autumn 185','184 年冬至 185 年秋'],
  ['in',185,'After the war, about 185','戰後，約 185 年'],['su',189,'Summer 189','189 年夏'],
];
const sites:Record<string,string[]>={
  luoyang:['zj','pl','ri','cs','lz','ht','su'],julu:['zj','pl','ri','lz','dz','gz'],
};
const believers={en:'Yellow Turbans',zh:'黃巾軍'}, followers={en:'Zhang Jue’s followers',zh:'張角信眾'}, riders={en:'Zhang Jue’s riders',zh:'張角信使'};
export const yellowTurbanStory=buildStory(book,{prefix:'yt-',campOf,control,dates,sites,unnamed:(id,i)=>
  // The scarves come on with the rising.
  id.startsWith('turban:riders')?riders:id.startsWith('turban:')?(i<shotIndex('ri-3')?followers:believers):({
    'arrest-party':{en:'Men sent to arrest Zhang Jue',zh:'捉拿張角的官差'},
    'horse-traders':{en:'Two horse traders',zh:'兩位馬商'},
    'huangfu-raiders':{en:'Huangfu Song’s best fighters',zh:'皇甫嵩的精兵'},
    'siege-army':{en:'Lu Zhi’s old army',zh:'盧植舊部'},
    'head-courier':{en:'Rider with Zhang Jue’s head',zh:'傳送張角首級的使者'},
    'sun-jian-men':{en:'Sun Jian’s men',zh:'孫堅部眾'},
  } as const)[id],
});
export const {scenes:yellowTurbanScenes,routes:yellowTurbanRoutes,moments:yellowTurbanMoments,shots:yellowTurbanShots}=yellowTurbanStory;
