import {beatOf,FIRST_BEAT,plan} from '../data/guanduPlan';
import {guanduStoryCast,guanduStoryFigure,guanduStoryGroup} from '../data/guanduStoryCast';
import {guanduStory} from '../data/guanduStoryScenes';
import {CHAPTERS} from '../data/chapters';
import {guanduScenes,places} from '../data/guanduScenes';
import {duels} from '../data/duels';
import {castOf,figureAt} from '../data/filmCast';
import {scenePainting} from '../data/paintings';
import {locateTime as locateIn,makeFilm,middleOf,openWide,type Point,type Shot} from './film';
import {stageShots,storyOpening} from './dossierFilm';
export {cameraFrame,travel} from './film';

export const guandu = CHAPTERS.find(ch => ch.id === 'ch04-guandu')!;

type Place=keyof typeof places;
type Cut=[zoom:number,...anchors:Place[]];
// The camera follows these places and every waypoint of the active orders.
// Repeated compositions hold the map steady during conversations.
const direction:Record<string,Cut[]>={
  'guandu-m1':[[7.6,'Baima walls'],[8.6,'Liyang','Baima walls'],[8.6,'Liyang','Baima walls'],[7,'Guandu','Liyang','Yanjin ford'],[7.1,'Baima walls'],[7.8,'Yanjin ford','Baima walls'],[9.2,'Baima approaches','Baima walls']],
  'guandu-m2':[[9.2,'Baima approaches','Baima walls'],[9.6,'Outside Baima','Baima walls'],[9.8,'Outside Baima','Baima walls']],
  'guandu-m2b-yanjin':[[7.45],[8.2,'Southern slope'],[8.2,'Southern slope','Pursuit column'],[9,'Southern slope'],[9.6,'South of Yanjin','Southern slope']],
  'guandu-return':[[7.6,'Yangwu','Guandu'],[7,'Guandu','Xu'],[8.6,'Xu'],[8.6,'Xu']],
  'guandu-m3':[[8.2,'Yangwu','Guandu'],[8.4,'Yangwu','Guandu'],[9.6,'Northern camp','Guandu'],[9.6,'Northern camp','Guandu'],[7,'Xu','Guandu']],
  'guandu-m3b-xuyou':[[8],[7.9,'Wuchao','Northern camp'],[8.3],[8.5,'Guandu'],[7.8,'Guandu','Wuchao']],
  'guandu-m4':[[8.4,'Guandu'],[8.4,'Guandu'],[7.85,'Wuchao'],[9.6,'Wuchao'],[8.3,'North of Wuchao','Guandu']],
  'guandu-m4b-defection':[[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[8.3,'North of Wuchao','Guandu'],[9.4,'North of Wuchao','Relief column'],[8.55,'Guandu','Northern camp']],
  'guandu-m5':[[7.6,'Northern camp'],[8,'River road','Guandu'],[8,'Northern camp'],[8,'Northern camp']],
};
// One effect for each battle scene, from 15. Number 34 is unused.
const effects=[
  'dust','water','dust','','water',
  'relief','dust','','dust','clash',
  'water','dust','','dust','clash',
  'dust', 'dust', '', '', '',
  '','dust','stones','dust','',
  'dust','dusk','messenger','','dusk',
  'dusk','dusk','raid','clash','smoke',
  '', '', 'siege','fire','surrender',
  'water','dust', 'dust','',
];
const effectSites:Record<number,Point>={
  16:[114.625,35.647],19:[114.22,35.418],25:[114.54,35.562],55:[114.13,35.372],
  48:places.Wuchao,49:places.Wuchao,53:places.Wuchao,52:places['Guandu walls'],
};
// The battle sound is cut to these scene lengths, so the zoom has to fit inside them.
const battleOpening={hold:0,zoom:1.5,longer:false};
const battleShots=new Map(plan.flatMap(({id,steps})=>steps.map(({caption,seconds},j):[number,Shot]=>{
  const beat=beatOf(id,j+1), at=beat-FIRST_BEAT;
  const moment=guandu.moments.find(m=>m.id===id)!;
  const step=moment.steps![j], scene=guanduScenes[id][j];
  const [base,...sites]=direction[id][j];
  // Bring the battlefield close enough to separate the armies. cameraFrame still fits every route.
  const zoom=Math.min(11.2,base+1.4);
  const points:Point[]=[...sites.map(k=>places[k]),...scene.routes.flatMap(r=>r.waypoints)];
  if(!points.length)points.push(step.focusCoord!);
  const center=middleOf(points);
  const art=scenePainting(id+'-'+(j+1));
  const illustration=!!art||(id==='guandu-return'&&[2,3].includes(j))||
    (id==='guandu-m3b-xuyou'&&j===3)||(id==='guandu-m5'&&j===3);
  return [beat,{moment,step,center,points,zoom,seconds,caption,intro:j===0?2.25:0,illustration,art,duel:duels[beat],
    cast:castOf(beat),effect:effects[at],effectAt:effectSites[beat]??step.focusCoord!,rain:beat===41||beat===42}];
})));
/** The numbers of the battle scenes, in order. */
export const beats=[...battleShots.keys()];
/** A battle scene by its number, wherever it falls in the film. */
export const shotAt=(beat:number)=>battleShots.get(beat);

// The drum at Gucheng is the one killing on the ride that gets the panel. The men at the passes are nobody the viewer knows.
const toldShots=stageShots({chapter:guandu,story:guanduStory,cast:guanduStoryCast,group:guanduStoryGroup,
  duelOf:({shot})=>shot.id==='gc-7'?{winner:'Guan Yu',loser:'Cai Yang',verb:'kills',verbZh:'斬',killed:true}:undefined,
  effects:{'ca-4':'clash','ca-6':'dusk','ys-1':'dusk','sp-1':'stones','sp-2':'water','sp-6':'dusk','xy-4':'dusk','gj-3':'dust','gj-6':'clash','gj-7':'dusk','tf-1':'dusk','tf-2':'dusk','wc-4':'dusk','fp-7':'dusk','fp-8':'fire'},effectSites:{'fp-8':[113.534,34.874]}});
const beatOfShot=(s:Shot)=>beatOf(s.moment.id,s.step.order);
export const shots:Shot[]=openWide(
  guandu.moments.flatMap(m=>[...battleShots.values(),...toldShots].filter(s=>s.moment===m)),
  s=>beatOfShot(s)<0?storyOpening:battleOpening);
export type {Shot};
// The stretch of the battlefield mix made for each battle scene, in seconds from its start.
const battleSound=[
  107,114,121,128,142, 135,156,164,149,172, 180,188,195,203,211, 219,226,233,239,246,
  275,253,260,267,282, 290,297,305,314,322, 331,338,345,353,360, 366,374,381,389,397, 405,413,421,428];
/** Where a scene's battlefield sound starts. The scenes around the battle have none. */
export function battleStart(index:number):number|undefined {
  const beat=beatOfShot(shots[index]);
  return beat<0?undefined:battleSound[beat-FIRST_BEAT];
}
function figure(name:string,index:number) {
  const beat=beatOfShot(shots[index]);
  return beat<0?guanduStoryFigure(name,toldShots.findIndex(s=>s.step===shots[index].step)):figureAt(name,beat);
}

export const guanduFilm=makeFilm({
  chapter:guandu,shots,name:{en:'GUANDU',zh:'官渡之戰'},figure,
  end:{years:'207 CE',title:{en:'The north has one master',zh:'北方歸一'},
    text:{en:'Yuan Shao and his sons are dead, and so is Guo Jia. In the south, Liu Biao is old, and Liu Bei is waiting.',zh:'袁紹父子已亡，郭嘉也不在了。南方，劉表年老多病，劉備正在等待時機。'}},
  sound:{score:'/audio/guandu-score.mp3',battle:'/audio/guandu-battle.mp3',battleStart},
});
export const {shotStart,runtime}=guanduFilm;
export const locateTime=(time:number)=>locateIn(guanduFilm,time);
