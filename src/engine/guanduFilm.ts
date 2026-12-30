import {plan} from '../data/guanduPlan';
import {CHAPTERS} from '../data/chapters';
import {guanduScenes,places} from '../data/guanduScenes';
import {duels} from '../data/duels';
import {castOf,figureAt} from '../data/filmCast';
import {scenePainting} from '../data/paintings';
import {locateTime as locateIn,makeFilm,middleOf,openWide,type Point,type Shot} from './film';
export {cameraFrame,travel} from './film';

export const guandu = CHAPTERS.find(ch => ch.id === 'ch04-guandu')!;

type Place=keyof typeof places;
type Cut=[zoom:number,...anchors:Place[]];
// The camera follows these places and every waypoint of the active orders.
// Repeated compositions hold the map steady during conversations.
const direction:Record<string,Cut[]>={
  'guandu-court':[[7,'Luoyang'],[6,'Luoyang','Ye'],[6,'Luoyang','Ye'],[6.7],[5.9,'Xu','Ye']],
  'guandu-north':[[6.5,'Yijing'],[5.1,'Yijing','Xu'],[5.9,'Ye','Xu'],[6.7,'Ye','Liyang'],[7,'Guandu','Xu']],
  'guandu-east':[[5.9,'Guandu','Xiapi'],[5.9,'Guandu','Ye','Xiapi'],[5.9,'Ye','Xiapi'],[6.2,'Xiapi'],[5.8,'Ye','Guandu']],
  'guandu-m1':[[7.6,'Baima walls'],[8.6,'Liyang','Baima walls'],[8.6,'Liyang','Baima walls'],[7,'Guandu','Liyang','Yanjin ford'],[7.1,'Baima walls']],
  'guandu-m2':[[7.8,'Yanjin ford','Baima walls'],[9.2,'Baima approaches','Baima walls'],[9.2,'Baima approaches','Baima walls'],[9.6,'Outside Baima','Baima walls'],[9.8,'Outside Baima','Baima walls']],
  'guandu-m2b-yanjin':[[7.45],[8.2,'Southern slope'],[8.2,'Southern slope','Pursuit column'],[9,'Southern slope'],[9.6,'South of Yanjin','Southern slope']],
  'guandu-return':[[7.6,'Yangwu','Guandu'],[8.6,'Guandu'],[8.6,'Guandu'],[8.6,'Guandu'],[8.6,'Yangwu','Edge of Liu Bei’s camp']],
  'guandu-m3':[[8.2,'Yangwu','Guandu'],[8.4,'Yangwu','Guandu'],[9.6,'Northern camp','Guandu'],[9.6,'Northern camp','Guandu'],[7,'Xu','Guandu']],
  'guandu-m3b-xuyou':[[8],[7.9,'Wuchao','Northern camp'],[8.3],[8.5,'Guandu'],[7.8,'Guandu','Wuchao']],
  'guandu-m4':[[8.4,'Guandu'],[8.4,'Guandu'],[7.85,'Wuchao'],[9.6,'Wuchao'],[8.3,'North of Wuchao','Guandu']],
  'guandu-m4b-defection':[[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[9.4,'North of Wuchao','Relief column'],[8.55,'Guandu','Northern camp']],
  'guandu-m5':[[7.6,'Northern camp'],[8,'River road','North of the river'],[8,'Northern camp'],[8,'Northern camp'],[5.8,'Xu','Ye']],
};
// One effect for each shot, in film order.
const effects=[
  '', '', '', 'dust', '',
  'smoke', '', '', '', '',
  'dust', '', 'dust', 'rout', 'dust',
  'dust','water','dust','','water',
  'relief','dust','','dust','clash',
  'water','dust','','dust','clash',
  'dust', '', '', '', '',
  '','dust','stones','dust','',
  'dust','dusk','messenger','','dusk',
  'dusk','dusk','raid','clash','smoke',
  '', '', 'siege','fire','surrender',
  'water','', 'dust','','',
];
const effectSites:Record<number,Point>={
  16:[114.625,35.647],19:[114.22,35.418],25:[114.54,35.562],55:[114.13,35.372],
  48:places.Wuchao,49:places.Wuchao,53:places.Wuchao,52:places['Guandu walls'],
};
// The battle sound is cut to these scene lengths, so the zoom has to fit inside them.
export const shots:Shot[]=openWide(guandu.moments.flatMap((moment,i)=>plan[i].steps.map(({caption,seconds},j)=>{
  const step=moment.steps![j], scene=guanduScenes[moment.id][j];
  const [base,...sites]=direction[moment.id][j];
  // Bring the battlefield close enough to separate the armies. cameraFrame still fits every route.
  const zoom=i<3?base:Math.min(11.2,base+1.4);
  const points:Point[]=[...sites.map(k=>places[k]),...scene.routes.flatMap(r=>r.waypoints)];
  if(!points.length)points.push(step.focusCoord!);
  const center=middleOf(points);
  const index=i*5+j;
  const intro=j===0?2.25:0;
  const art=scenePainting(moment.id+'-'+(j+1));
  const illustration=!!art||(moment.id==='guandu-return'&&[2,3].includes(j))||
    (moment.id==='guandu-m3b-xuyou'&&j===3)||(moment.id==='guandu-m5'&&j===3);
  return {moment,step,center,points,zoom,seconds,caption,intro,illustration,art,duel:duels[index],
    cast:castOf(index),effect:effects[index],effectAt:effectSites[index]??step.focusCoord!,rain:index===41||index===42};
})),{hold:0,zoom:1.5,longer:false});
export type {Shot};
// The battlefield mix was cut to an earlier shot order. A moved shot plays the stretch made
// for it, which has the same length but starts at a different second of the file.
const battleCut:Record<number,number>={19:142,20:135,21:156,22:164,23:149,35:275,36:253,37:260,38:267};
export const battleStart=(index:number)=>battleCut[index]??guanduFilm.shotStart[index];

export const guanduFilm=makeFilm({
  chapter:guandu,shots,name:{en:'GUANDU',zh:'官渡之戰'},figure:figureAt,
  end:{years:'200 CE',title:{en:'The siege is broken',zh:'北軍敗退'},
    text:{en:'Yuan Shao still holds the north. The struggle for his lands will outlive him.',zh:'袁紹仍據河北，爭奪北方的戰事尚未結束。'}},
  sound:{score:'/audio/guandu-score.mp3',battle:'/audio/guandu-battle.mp3',battleStart},
});
export const {shotStart,runtime}=guanduFilm;
export const locateTime=(time:number)=>locateIn(guanduFilm,time);
