import {plan} from '../data/guanduPlan';
import {CHAPTERS} from '../data/chapters';
import {guanduScenes,places} from '../data/guanduScenes';

export const guandu = CHAPTERS.find(ch => ch.id === 'ch04-guandu')!;

type Point=[number,number];
type Place=keyof typeof places;
type Cut=[zoom:number,...anchors:Place[]];
// The camera follows these places and every waypoint of the active orders.
// Repeated compositions hold the map steady during conversations.
const direction:Record<string,Cut[]>={
  'guandu-court':[[7,'Luoyang'],[6,'Luoyang','Ye'],[6,'Luoyang','Ye'],[6.7],[5.9,'Xu','Ye']],
  'guandu-north':[[6.5,'Yijing'],[5.1,'Yijing','Xu'],[5.9,'Ye','Xu'],[6.7,'Ye','Liyang'],[7,'Guandu','Xu']],
  'guandu-east':[[5.9,'Guandu','Xiapi'],[5.9,'Guandu','Ye','Xiapi'],[5.9,'Ye','Xiapi'],[6.2,'Xiapi'],[5.8,'Ye','Guandu']],
  'guandu-m1':[[7.6,'Baima walls'],[8.6,'Liyang','Baima walls'],[8.6,'Liyang','Baima walls'],[7,'Guandu','Liyang','Yanjin ford'],[7.1,'Baima walls']],
  'guandu-m2':[[7.8,'Yanjin ford','Baima walls'],[7.8,'Yanjin ford','Baima walls'],[7.8,'Yanjin ford','Baima walls'],[7.8,'Baima walls'],[8.65,'Baima']],
  'guandu-m2b-yanjin':[[7.45],[8.2,'Southern slope'],[8.2,'Southern slope','Pursuit column'],[7.6,'Southern slope'],[8.6,'South of Yanjin']],
  'guandu-return':[[7.6,'Yangwu','Guandu'],[8.6,'Guandu'],[8.6,'Guandu'],[8.6,'Guandu'],[8.6,'Yangwu','Edge of Liu Bei’s camp']],
  'guandu-m3':[[8.2,'Yangwu','Guandu'],[8.4,'Yangwu','Guandu'],[8.5,'Northern camp','Guandu'],[8.5,'Northern camp','Guandu'],[7,'Xu','Guandu']],
  'guandu-m3b-xuyou':[[8],[7.9,'Wuchao','Northern camp'],[8.3],[8.5,'Guandu'],[7.8,'Guandu','Wuchao']],
  'guandu-m4':[[8.4,'Guandu'],[8.4,'Guandu'],[7.85,'Wuchao'],[8.6,'Wuchao'],[8.3,'North of Wuchao','Guandu']],
  'guandu-m4b-defection':[[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[8.55,'Guandu','Northern camp']],
  'guandu-m5':[[7.6,'Northern camp'],[8,'River road','North of the river'],[8,'Northern camp'],[8,'Northern camp'],[5.8,'Xu','Ye']],
};
export const shots=guandu.moments.flatMap((moment,i)=>plan[i].steps.map(({caption,seconds},j)=>{
  const step=moment.steps![j], scene=guanduScenes[moment.id][j];
  const [base,...sites]=direction[moment.id][j];
  // Bring the battlefield close enough to separate the armies. cameraFrame still fits every route.
  const zoom=i<3?base:Math.min(10,base+1.4);
  const points:Point[]=[...sites.map(k=>places[k]),...scene.routes.flatMap(r=>r.waypoints)];
  if(!points.length)points.push(step.focusCoord!);
  const middle=(axis:0|1)=>{
    const values=points.map(p=>p[axis]);
    return (Math.min(...values)+Math.max(...values))/2;
  };
  const center:Point=[middle(0),middle(1)];
  const intro=j===0?2.25:0;
  const illustration=(moment.id==='guandu-return'&&[2,3].includes(j))||
    (moment.id==='guandu-m3b-xuyou'&&j===3)||(moment.id==='guandu-m5'&&j===3);
  return {moment,step,center,points,zoom,seconds,caption,intro,illustration};
}));
export type Shot=typeof shots[number];
export const shotStart=shots.map((_,i)=>shots.slice(0,i).reduce((n,s)=>n+s.seconds,0));
export const runtime=shots.reduce((n,s)=>n+s.seconds,0);

// The battlefield mix was cut to an earlier shot order. A moved shot plays the stretch made
// for it, which has the same length but starts at a different second of the file.
const battleCut:Record<number,number>={19:142,20:135,21:156,22:164,23:149,35:275,36:253,37:260,38:267};
export const battleStart=(index:number)=>battleCut[index]??shotStart[index];

export function travel(shot:Shot,t:number){
  const delay=shot.intro||.85;
  const p=Math.max(0,Math.min(1,(t-delay)/(shot.seconds-delay-1.15)));
  return p*p*(3-2*p);
}

// Mercator world size is 512 pixels at zoom zero. Reserve space below for subtitles.
export function cameraFrame(shot:Shot,width:number,height:number){
  const y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  const [lon,lat]=shot.center;
  const dx=Math.max(...shot.points.map(p=>Math.abs(p[0]-lon)/360));
  const dy=Math.max(...shot.points.map(p=>Math.abs(y(p[1])-y(lat))));
  const bottom=Math.min(height*.32,width<620?178:160);
  const xRoom=Math.max(60,width/2-Math.min(width*.23,175));
  const yRoom=Math.max(45,(height-bottom)/2-72);
  const zoom=Math.max(3.4,Math.min(shot.zoom,Math.log2(Math.min(xRoom/dx,yRoom/dy)/512)));
  return {center:shot.center,zoom,offset:[0,-bottom/2] as Point};
}

export function locateTime(time:number){
  const t=Math.max(0,Math.min(runtime,time));
  const next=shotStart.findIndex(start=>start>t);
  const index=(next<0?shots.length:next)-1;
  return {index,offset:t-shotStart[index]};
}
