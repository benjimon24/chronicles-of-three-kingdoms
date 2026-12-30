import {plan} from './guanduPlan';
import {story, type StoryBeat} from './guanduStory';
import {roleZh,routeZh} from './fieldZh';
import type { BattleClash, ArmyUnit, ArmyUnitStatus, CampaignRoute, MomentStep } from '../types/atlas';

// Reconstructed map anchors, not claims about the precise sites of the ferries or camps.
// Wuchao lay forty li north of Yuan Shao's camp (三國志 卷一) and southeast of Suanzao (水經注 卷七).
// Liyang, Baima and Yangwu follow the Han county seats in CHGIS (hvd_82316, hvd_82320, hvd_82525).
type Point = [number, number];
export const places = {
  Luoyang:[112.596,34.732], Xu:[113.85,34.03], Yijing:[115.5,39.1], Xiaopei:[116.94,34.72], Xiapi:[117.95,34.34], Qing:[118.1,36.55],
  Ye: [114.43,36.32], Liyang: [114.60,35.685], Baima: [114.66,35.575],
  'Relief column at Baima':[114.60,35.44], 'Baima walls': [114.71,35.535], 'Baima approaches': [114.56,35.41],
  'North bank': [114.20,35.47], 'Yanjin ford': [114.22,35.355],
  'South of Yanjin': [114.25,35.295], 'Southern slope': [114.21,35.235],
  'Pursuit column': [114.39,35.41], 'Road from Baima': [114.32,35.345],
  'Carts on the road': [114.262,35.268], 'Close to the carts': [114.295,35.325],
  Guandu: [114.08,34.72], Yangwu: [114.10,34.98], 'Northern camp': [114.04,34.91],
  'Siege lines': [114.05,34.81], 'Guandu walls': [114.06,34.76],
  'Supply road': [114.28,35.36], Wuchao: [114.14,35.04], 'North of Wuchao': [114.14,35.09],
  'Outside Wuchao': [114.19,35.02], 'Relief column': [114.085,35.02],
  'Yan Liang’s lines':[114.622,35.49], 'Outside Baima':[114.64,35.54], 'Vanguard camp':[114.27,35.33], 'Yangwu headquarters':[114.13,34.965],
  'Guan Yu’s quarters':[114.14,34.69], 'Liu Bei’s camp':[114.18,34.96], 'Edge of Liu Bei’s camp':[114.25,34.945],
  'River road': [114.09,35.22], 'North of the river': [114.22,35.52],
} satisfies Record<string,Point>;
type Place = keyof typeof places;
type Side = 'shu' | 'han' | 'wei';
type Unit = ArmyUnit & { post: Place };
function unit(id:string, factionId:Side, en:string, zh:string, role:string, kind:ArmyUnit['kind'], commanderId?:string, strengthLabel?:string) {
  return (post:Place, status:ArmyUnitStatus, summary:string):Unit => ({
    id, factionId, commanderLabel:{en,zh}, name:{en:role,zh:roleZh[role]??zh}, kind, commanderId, strengthLabel,
    position:places[post], post, status, summary, evidence:'reconstructed',
  });
}
const yuan = unit('gm1-yuan-main','han','Yuan Shao','袁紹','Northern main army','infantry','yuan-shao');
const cao = unit('gm1-cao-main','wei','Cao Cao','曹操','Relief army','infantry','cao-cao');
const liu = unit('gm1-liu-yan-garrison','wei','Liu Yan','劉延','Baima garrison','garrison');
const yan = unit('gm1-yan-liang','han','Yan Liang','顏良','Advance force','infantry');
const reserves = unit('gm2-reserves','han','Western detachment','西援軍','River guard','infantry');
const leaders = unit('gm2-guan-yu-charge','wei','Guan Yu & Zhang Liao','關羽、張遼','Relief vanguard','cavalry','guan-yu');
const guanYu = unit('gm2-guan-yu-charge','wei','Guan Yu','關羽','Lone charge','cavalry','guan-yu');
const zhangLiao = unit('gm2-zhang-liao','wei','Zhang Liao','張遼','Relief vanguard','cavalry','zhang-liao');
const slayer = unit('gm2b-guan-yu','wei','Guan Yu','關羽','Counterattack force','cavalry','guan-yu');
const wen = unit('gm2b-wen-chou','han','Wen Chou & Liu Bei','文醜、劉備','Pursuing cavalry','cavalry',undefined,'5,000–6,000 riders');
const escort = unit('gm2b-zhang-xu-ambush','wei','Xu Huang','徐晃','Counterattack force','cavalry');
const carts = unit('gm2b-carts','wei','Baima carts','白馬輜重','Baggage train','supply');
const guard = unit('gm3-wuchao-depot','han','Chunyu Qiong','淳于瓊','Grain escort','infantry',undefined,'Over 10,000 across five commands');
const xu = unit('gm3b-xu-you','han','Xu You','許攸','Adviser','infantry');
const raid = unit('gm4-cao-raid','wei','Cao Cao','曹操','Wuchao raiding party','infantry','cao-cao','5,000 infantry and cavalry');
const hong = unit('gm4-cao-hong','wei','Cao Hong','曹洪','Guandu garrison','garrison');
const zhang = unit('gm4-zhang-he','han','Zhang He & Gao Lan','張郃、高覽','Assault force','infantry');
const relief = unit('gm4-relief','han','Relief cavalry','援騎','Wuchao relief force','cavalry');
const fugitives = unit('gm5-fugitives','han','Scattered troops','潰兵','Northern remnants','infantry');
const flight = unit('gm5-yuan-retreat','han','Yuan Shao & Yuan Tan','袁紹、袁譚','Mounted escort','cavalry','yuan-shao','Small escort');
const main = yuan('Liyang','holding','The main army waits north of the river while the advance force attacks Baima.');
const garrison = liu('Baima walls','holding','Liu Yan holds the town against the advance force.');
const siege = yan('Baima','besieging','Yan Liang, Guo Tu and Chunyu Qiong press the siege on the south bank.');
const base = cao('Guandu','holding','Cao Cao prepares to relieve Liu Yan.');
const feint = cao('Yanjin ford','marching','The column threatens a crossing but stays on the south bank.');
const west = reserves('North bank','marching','Yuan Shao detaches troops to guard against a crossing at Yanjin.');
const bank = cao('Southern slope','holding','Cao Cao waits south of Yanjin with fewer than six hundred horsemen.');
const train = carts('Carts on the road','marching','The carts from Baima travel west with Cao Cao, ahead of the pursuit.');
const pursuit = yuan('Pursuit column','marching','The main army follows the advance horsemen on the south bank.');
const riders = {...escort('Southern slope','holding','Guan Yu and Xu Huang wait with the riders for Cao Cao’s signal.'),commanderId:'guan-yu',commanderLabel:{en:'Guan Yu & Xu Huang',zh:'關羽、徐晃'}};
const trenches = unit('gm3-cao-guandu','wei','Cao Cao','曹操','Guandu defenders','infantry','cao-cao')('Guandu','holding','Cao Cao holds the road to Xuchang. His grain supply is dwindling.');
const pursuer = {...unit('gm2b-liu-bei','han','Liu Bei','劉備','Pursuing cavalry','cavalry','liu-bei')('Road from Baima','holding','Liu Bei’s riders come up behind Wen Chou.')};
const camp = yuan('Northern camp','besieging','Yuan Shao has advanced beyond Yangwu and established camps facing Guandu.');
const stores = guard('Wuchao','stationed','Chunyu Qiong and four other officers guard the grain convoy north of the siege lines.');
const defenders = hong('Guandu','holding','Cao Hong commands the camp in Cao Cao’s absence.');
const attack = zhang('Guandu walls','besieging','The assault on Guandu is meant to force Cao Cao to abandon his raid.');
const raiders = raid('Outside Wuchao','raiding','The raiders approach the convoy after a night march around Yuan Shao’s lines.');
const reinforcements = relief('Relief column','marching','Yuan Shao sends cavalry toward Wuchao while his main effort falls on Guandu.');
const victors = raid('Wuchao','holding','The grain convoy has been destroyed. The raiders control the site.');
const surrender = {...zhang('Guandu','stationed','Zhang He and Gao Lan surrender to Cao Cao’s side.'), factionId:'wei' as const};
const escape = flight('North of the river','retreating','Yuan Shao escapes north with a mounted escort.');

interface Move {
  unit: Unit;
  route: CampaignRoute;
}
function move(unit:Unit, id:string, label:string, from:Place, via:Point[]=[], kind:CampaignRoute['kind']='march'):Move {
  return {unit:{...unit,routeId:id,routeProgress:1}, route:{
    id, label:{en:label,zh:routeZh[label]??label}, factionId:unit.factionId, kind,
    waypoints:[places[from], ...via, unit.position], followWaypoints:true,
    summary:unit.summary,
  }};
}
// Engagements continue across steps even when the camera follows another column.
// Match named combatants, never screen-space overlap caused by zooming out.
export const baimaSiege:BattleClash = {
  id:'clash-baima-siege', position:places.Baima,
  label:{en:'Siege of Baima',zh:'白馬之圍'},
  attackerId:siege.id, defenderId:garrison.id,
  attackerLabel:'Yan Liang’s advance force', defenderLabel:'Liu Yan’s garrison',
  outcome:'Liu Yan holds Baima',
  summary:'Yan Liang attacks Baima while Liu Yan defends the town and awaits relief.',
  evidence:'documented',
};
export const guanduAttack:BattleClash = {
  id:'clash-guandu-walls', position:[114.06,34.78],
  label:{en:'Assault on Guandu',zh:'攻官渡'},
  attackerId:attack.id, defenderId:defenders.id,
  attackerLabel:'Zhang He & Gao Lan', defenderLabel:'Cao Hong',
  outcome:'Guandu is under attack',
  summary:'Zhang He and Gao Lan attack Cao Hong’s camp while Cao Cao raids Wuchao.',
  evidence:'documented',
};

function scene({label,text}:StoryBeat, focus:Point, cast:(Unit|Move)[], clashId?:string) {
  const armies = cast.map(item => 'unit' in item ? item.unit : item);
  const routes = cast.flatMap(item => 'route' in item ? [item.route] : []);
  const ongoing = [baimaSiege,guanduAttack].filter(c =>
    armies.some(a=>a.id===c.attackerId && (a.status==='besieging' || a.routeId) && a.factionId==='han') &&
    armies.some(a=>a.id===c.defenderId && a.factionId==='wei')
  );
  return {label,text,focus,armies,routes,clashId,ongoing};
}
export const eastRoad:Point[] = [[114.35,35.385],[114.48,35.42]];
const friends = {...xu('Guandu','stationed','Xu You advises Cao Cao to attack the convoy.'), factionId:'wei' as const};
const broken = fugitives('River road','routed','Soldiers scatter north, leaving equipment behind.');
const abandoned = yuan('Northern camp','holding','The grain has been lost and the attack on Guandu has failed.');
const occupied = unit('gm5-cao-camp','wei','Cao Cao','曹操','Victorious army','infantry','cao-cao')('Northern camp','holding','Cao Cao’s men take possession of supplies, records and correspondence in the abandoned camp.');

// Each cast is a complete snapshot. Only moving formations get arrows, and an
// ongoing engagement can remain visible alongside the featured action. No prior playback needed.
const original:Record<string,ReturnType<typeof scene>[]> = {
  'guandu-m1': [
    scene(story['guandu-m1'][0],[114.47,36.02],[
      move({...main,status:'marching',summary:'Yuan Shao marches from Ye to the north bank at Liyang.'},'yuan-south-advance','Ye to Liyang','Ye'),garrison,base]),
    scene(story['guandu-m1'][1],[114.65,35.62],[
      move({...siege,status:'marching',summary:'The advance force crosses ahead of the main army to attack Liu Yan.'},'yan-liang-crossing','Advance on Baima','Liyang'),main,garrison,base]),
    scene(story['guandu-m1'][2],[114.66,35.60],[garrison,siege,main,base],baimaSiege.id),
    scene(story['guandu-m1'][3],places.Guandu,[base,garrison,siege,main]),
  ],
  'guandu-m2': [
    scene(story['guandu-m2'][0],[114.15,34.96],[
      move(feint,'gm2-feint','Feint at Yanjin','Guandu'),main,garrison,siege]),
    scene(story['guandu-m2'][1],[114.36,35.5],[
      move(west,'gm2-west','Guard the western crossing','Liyang'),main,{...feint,status:'holding'},garrison,siege]),
    scene(story['guandu-m2'][2],[114.42,35.42],[
      move(leaders('Relief column at Baima','marching','Guan Yu and Zhang Liao lead the relief force.'),'guan-yu-baima','Relief of Baima','Yanjin ford',eastRoad),
      move(cao('Baima approaches','marching','Cao Cao follows the vanguard east.'),'gm2-follow','Follow the relief force','Yanjin ford',eastRoad), main,{...west,status:'holding'},garrison,siege]),
    scene(story['guandu-m2'][3],places.Baima,[
      move(leaders('Baima','raiding','The relief force breaks through to Liu Yan.'),'guan-charge','Charge at Baima','Relief column at Baima',[],'raid'),
      {...siege,id:'gm2-yan-liang-routed',status:'routed',summary:'Yan Liang is killed and the siege breaks.'},
      main,garrison,cao('Baima approaches','holding','Cao Cao prepares to evacuate the town.')],'clash-baima'),
  ],
  'guandu-m2b-yanjin': [
    scene(story['guandu-m2b-yanjin'][0],[114.40,35.45],[
      move(pursuit,'yuan-pursuit','Cross the Yellow River','Liyang'),
      move({...bank,status:'marching',summary:'Cao Cao escorts the people of Baima west along the south bank.'},'gm2b-evacuation','Evacuate Baima','Baima',[...eastRoad].reverse())]),
    scene(story['guandu-m2b-yanjin'][1],[114.30,35.33],[
      move(wen('Road from Baima','marching','Wen Chou and Liu Bei lead the pursuit.'),'gm2b-chase','Cavalry pursuit','Pursuit column'),
      move(train,'gm2b-baggage','Baggage from Baima','Baima',[...eastRoad].reverse()),bank,pursuit,riders]),
    scene(story['guandu-m2b-yanjin'][2],[114.26,35.30],[
      move(wen('South of Yanjin','raiding','Part of the cavalry breaks away to seize the carts.'),'gm2b-loot','Turn toward the baggage','Road from Baima'),
      bank,{...train,status:'stationed',summary:'Cao Cao leaves the carts out on the road below the slope.'},pursuit,riders]),
    scene(story['guandu-m2b-yanjin'][3],places['South of Yanjin'],[
      move(slayer('South of Yanjin','raiding','Guan Yu leads the charge and kills Wen Chou.'),'gm2b-counter','Counterattack','Southern slope',[],'raid'),
      escort('Southern slope','raiding','Xu Huang participates in Cao Cao’s counterattack.'),
      {...wen('South of Yanjin','routed','Guan Yu cuts Wen Chou down and the pursuit collapses.'),commanderLabel:{en:'Wen Chou',zh:'文醜'}},pursuit,
      cao('Southern slope','holding','Cao Cao orders the charge from the slope.'),pursuer],'clash-yanjin'),
  ],
  'guandu-m3': [
    scene(story['guandu-m3'][0],[114.18,34.96],[
      move({...trenches,status:'marching',summary:'Cao Cao returns to Guandu after Yanjin.'},'cao-line-guandu','Withdrawal to Guandu','Southern slope',[],'retreat'),
      move(yuan('Yangwu','marching','Yuan Shao takes up a position at Yangwu.'),'gm3-yangwu','Advance to Yangwu','Pursuit column')]),
    scene(story['guandu-m3'][1],[114.04,34.88],[
      move(camp,'gm3-lines','Advance the siege lines','Yangwu'),trenches]),
    scene(story['guandu-m3'][2],places['Siege lines'],[camp,trenches],'clash-guandu-trench'),
    scene(story['guandu-m3'][3],[114.21,35.145],[
      move({...stores,status:'marching',summary:'Chunyu Qiong and four other officers escort the convoy to Wuchao.'},'gm3-grain','Convoy to Wuchao','Supply road'),camp,trenches]),
  ],
  'guandu-m3b-xuyou': [
    scene(story['guandu-m3b-xuyou'][0],places['Northern camp'],[
      xu('Northern camp','stationed','Xu You serves Yuan Shao and knows where the grain convoy has stopped.'),camp,trenches,stores]),
    scene(story['guandu-m3b-xuyou'][1],[114.11,34.82],[
      move(xu('Guandu','marching','Xu You leaves the northern camp to seek an audience with Cao Cao.'),'gm3b-defection','Xu You crosses the lines','Northern camp',[[114.16,34.82]]),camp,trenches,stores]),
    scene(story['guandu-m3b-xuyou'][2],places.Guandu,[friends,trenches,camp,stores]),
    scene(story['guandu-m3b-xuyou'][3],places.Wuchao,[stores,friends,trenches,camp]),
  ],
  'guandu-m4': [
    scene(story['guandu-m4'][0],places.Guandu,[
      defenders,raid('Guandu','stationed','The raiding party assembles at Guandu.'),camp,stores]),
    scene(story['guandu-m4'][1],[114.16,34.88],[
      move(raiders,'wuchao-night-raid','Night march to Wuchao','Guandu',[[114.18,34.78],[114.22,34.92]],'raid'),defenders,camp,stores]),
    scene(story['guandu-m4'][2],[114.16,34.90],[
      move(attack,'gm4-assault','Assault on Guandu','Northern camp',[],'raid'),
      move(reinforcements,'gm4-relief-road','Ride toward Wuchao','Northern camp'),defenders,camp,stores,raiders]),
    scene(story['guandu-m4'][3],places.Wuchao,[
      victors,guard('Wuchao','routed','The escort is defeated and the convoy burns.'),reinforcements,attack,defenders,camp],'clash-wuchao'),
  ],
  'guandu-m4b-defection': [
    scene(story['guandu-m4b-defection'][0],places['Guandu walls'],[
      attack,defenders,camp,victors],'clash-guandu-assault'),
    scene(story['guandu-m4b-defection'][1],places['Northern camp'],[
      abandoned,{...attack,status:'holding',summary:'The attack has stalled outside the camp.'},defenders,victors]),
    scene(story['guandu-m4b-defection'][2],[114.07,34.74],[
      move(surrender,'gm4b-surrender','Enter Cao Hong’s camp','Guandu walls'),defenders,abandoned,victors]),
    scene(story['guandu-m4b-defection'][3],[114.15,34.90],[
      abandoned,defenders,surrender,victors]),
  ],
  'guandu-m5': [
    scene(story['guandu-m5'][0],[114.11,35.03],[
      move(broken,'gm5-rout','Flight toward the river','Northern camp',[],'retreat'),
      flight('Northern camp','routed','Yuan Shao gathers a mounted escort as his lines dissolve.'),defenders,surrender,victors]),
    scene(story['guandu-m5'][1],[114.18,35.30],[
      move(escape,'yuan-collapse-retreat','Escape across the Yellow River','Northern camp',[places['River road'],[114.13,35.34]],'retreat'),
      broken,defenders,surrender,victors]),
    scene(story['guandu-m5'][2],places['Northern camp'],[
      move({...occupied,status:'marching'},'gm5-capture','Take the northern camp','Guandu'),escape,defenders]),
    scene(story['guandu-m5'][3],places['Northern camp'],[occupied,escape,defenders]),
  ],
};

const old = Object.values(original).flat();
function held(i:number) {
  return {...old[i],routes:[],clashId:undefined,armies:old[i].armies.map((a):Unit=>({...a,routeId:undefined,routeProgress:undefined,status:a.status==='marching'?'holding':a.status}))};
}
function frame(center:Point,...cast:(Unit|Move)[]) {
  return scene(story['guandu-m1'][0],center,cast);
}
const commander=unit('gm1-cao-main','wei','Cao Cao','曹操','Central army','infantry','cao-cao');
const ye=yuan('Ye','holding','Yuan Shao commands from Ye.');
const court=unit('court','han','Emperor Xian','漢獻帝','Imperial court','infantry');
const atXu=commander('Xu','holding','Cao Cao protects the court at Xu.');
const fort=commander('Guandu','holding','Guandu guards the approach to Xu.');
const luo=court('Luoyang','stationed','The court has returned to Luoyang.');
const council=frame(places.Ye,ye,luo);
const bei=unit('gm-liu','shu','Liu Bei','劉備','Xu Province army','infantry','liu-bei');
const guan=unit('gm-guan','shu','Guan Yu','關羽','Xiapi defenders','infantry','guan-yu');
const east=bei('Xiaopei','holding','Liu Bei challenges Cao Cao in Xu Province.');
const xiapi=guan('Xiapi','holding','Guan Yu holds Xiapi for Liu Bei.');
const cavalry=unit('gm-aid','han','Yuan cavalry','袁軍騎兵','Eastern reinforcements','cavalry')('Xiaopei','marching','Yuan Shao sends cavalry to aid Liu Bei.');
const eastFocus:Point=[115.95,35.15];
const yangwu=yuan('Yangwu','holding','Yuan Shao takes up a position at Yangwu.');
const resting={...trenches,summary:'Cao Cao returns to Guandu after Yanjin.'};
// The sources give no route for Guan Yu's return, so he appears only at each end of it.
const honoured={...guan('Guan Yu’s quarters','stationed','Cao Cao rewards Guan Yu after Baima.'),factionId:'wei' as const};
const confidant=zhangLiao('Guan Yu’s quarters','stationed','Guan Yu once told Zhang Liao that he would go back to Liu Bei.');
const liuCamp={...bei('Liu Bei’s camp','stationed','Liu Bei serves with Yuan Shao’s army.'),factionId:'han' as const};
const returned={...guan('Edge of Liu Bei’s camp','stationed','Guan Yu has returned to Liu Bei.'),factionId:'han' as const};
const fighting=raid('Wuchao','raiding','Cao Cao drives the escort back inside the depot.');
function depot(center:Point,force:Unit|Move=fighting){
  return {...frame(center,force,stores,camp,defenders),clashId:'depot-fight'};
}
const ju=unit('gm-ju-shou','han','Ju Shou','沮授','Adviser','infantry')('River road','routed','Ju Shou is left behind as Yuan Shao flees.');
const adviser=unit('gm-ju-shou','han','Ju Shou','沮授','Adviser','infantry')('Yangwu headquarters','stationed','Ju Shou urges Yuan Shao to wait until Cao Cao runs out of food.');
// The next shot finds Cao Cao back behind his walls.
const beaten=move({...trenches,position:places['Siege lines'],post:'Siege lines',status:'raiding',summary:'Cao Cao comes out to fight Yuan Shao and loses.'},'gm3-sortie','Battle outside Guandu','Guandu',[],'raid');
const jailed=unit('gm-tian-feng','han','Tian Feng','田豐','Adviser','infantry')('Ye','stationed','Yuan Shao has Tian Feng put in chains.');
const besieged=[{...west,status:'holding' as const},main,garrison];
// Yan Liang came out to meet the relief (三國志 卷一), so the siege stops before Guan Yu's charge.
const turned=yan('Outside Baima','holding','Yan Liang breaks off the siege to face Cao Cao.');
const vanguard=(guan:string)=>[guanYu('Relief column at Baima','holding',guan),zhangLiao('Relief column at Baima','holding','Zhang Liao leads the vanguard with Guan Yu.')];
const follow=cao('Baima approaches','holding','Cao Cao follows close behind the vanguard.');
const turning={...frame(places['Outside Baima'],move({...turned,status:'marching'},'yan-turn','Turn to face Cao Cao','Baima'),
  ...vanguard('Guan Yu leads the vanguard with Zhang Liao.'),follow,...besieged),ongoing:[]};
const sizing=frame(places['Outside Baima'],...vanguard('Guan Yu picks out Yan Liang.'),follow,turned,...besieged);
const breakthrough=frame(places['Yan Liang’s lines'],
  move(guanYu('Yan Liang’s lines','raiding','Guan Yu rides alone into Yan Liang’s army.'),'guan-breakthrough','Lone charge','Relief column at Baima',[],'raid'),
  zhangLiao('Relief column at Baima','holding','Zhang Liao holds the vanguard while Guan Yu rides ahead.'),cao('Baima approaches','holding','Cao Cao watches Guan Yu’s charge.'),turned,...besieged);
const kill={...frame(places['Outside Baima'],
  move(guanYu('Outside Baima','raiding','Guan Yu kills Yan Liang and takes his head.'),'guan-charge','Charge at Baima','Yan Liang’s lines',[],'raid'),
  ...old[7].armies.slice(1).map(a=>a.status==='routed'?{...a,position:places['Outside Baima'],post:'Outside Baima' as const}:a),zhangLiao('Relief column at Baima','holding','Zhang Liao holds the vanguard while Guan Yu rides ahead.')),clashId:'clash-baima'};
// The men Yuan Shao sent west to answer the feint stay opposite Yanjin during the pursuit.
const watched=(s:ReturnType<typeof scene>)=>({...s,armies:[...s.armies,{...west,status:'holding' as const,summary:'The troops Yuan Shao sent west still watch the ferry at Yanjin.'}]});
// The baggage was already on the road when Cao Cao halted (三國志 卷一: 是時白馬輜重就道), so it leaves Baima
// with him and stays ahead of the pursuit. He then lets it stand in the open as bait.
const convoy=move(train,'gm2b-baggage','Baggage from Baima','Baima',[...eastRoad].reverse());
const bait:Unit={...train,status:'stationed',summary:'Cao Cao leaves the carts out on the road below the slope.'};
const chasers='Wen Chou and Liu Bei close in on the carts.';
const evacuation=watched({...old[8],routes:[...old[8].routes,convoy.route],armies:[...old[8].armies,convoy.unit]});
const baited=(s:ReturnType<typeof scene>)=>watched({...s,armies:s.armies.map(a=>a.id===train.id?bait:a)});
const closing=watched(frame([114.26,35.28],move(wen('Close to the carts','marching',chasers),'gm2b-close','Close in on the carts','Road from Baima'),
  bait,...held(9).armies.filter(a=>a.id!==train.id&&a.id!==old[9].armies[0].id)));
const looting=move(wen('South of Yanjin','raiding','Part of the cavalry breaks away to seize the carts.'),'gm2b-loot','Turn toward the baggage','Close to the carts');
const ambush=watched({...old[11],routes:[...old[11].routes,looting.route],armies:[...old[11].armies.map((a):Unit=>
  a.id===looting.unit.id?{...a,routeId:looting.route.id,routeProgress:1}:
  a.id===pursuer.id?{...a,position:places['Close to the carts'],post:'Close to the carts'}:a),bait]});
const emperor=court('Xu','stationed','The emperor resides at Xu.');
const frames=[
  frame(places.Luoyang,luo,ye),council,council,
  frame([113.15,34.32],move(court('Xu','marching','The court moves to Xu under Cao Cao’s protection.'),'court-xu','Move to Xu','Luoyang'),atXu,ye),
  frame([114.1,35.2],atXu,ye,court('Xu','stationed','The emperor resides at Xu.')),
  frame(places.Yijing,yuan('Yijing','holding','Yuan Shao has defeated Gongsun Zan at Yijing.'),atXu),
  frame([114.5,36.7],ye,atXu,emperor),frame([114.3,35.55],ye,atXu),frame(places.Ye,ye,atXu),
  frame([114,34.45],fort,ye),
  frame(eastFocus,move(cavalry,'yuan-aid','Aid Liu Bei','Ye'),east,xiapi,fort,ye),
  frame(eastFocus,fort,ye,east,xiapi,{...cavalry,status:'stationed'},emperor),
  {...frame(eastFocus,move(commander('Xiaopei','marching','Cao Cao moves east against Liu Bei.'),'east-attack','Eastern expedition','Guandu'),east,xiapi,ye,{...cavalry,status:'stationed'}),clashId:'xiaopei'},
  frame(eastFocus,move(commander('Xiapi','marching','Cao Cao takes Xiapi.'),'take-xiapi','Advance to Xiapi','Xiaopei'),ye,move(bei('Qing','retreating','Liu Bei escapes into Qing Province.'),'liu-flight','Flight to Qing','Xiaopei',[],'retreat')),
  frame(eastFocus,move({...bei('Ye','stationed','Yuan Shao welcomes Liu Bei.'),factionId:'han'},'liu-ye','Join Yuan Shao','Qing'),ye,move({...fort,status:'marching'},'cao-west','Return west','Xiapi'),{...guan('Xiapi','stationed','Guan Yu is taken into Cao Cao’s service.'),factionId:'wei'}),
  {...old[0],armies:[...old[0].armies,jailed]},old[1],old[2],old[3],
  {...old[4],routes:[...old[4].routes,...old[5].routes],armies:[...old[4].armies,old[5].armies[0]],focus:[114.38,35.43] as Point},
  old[6],turning,sizing,breakthrough,kill,
  evacuation,baited({...old[9],routes:old[9].routes.slice(0,1)}),baited(held(9)),closing,ambush,
  old[12],frame(places.Guandu,honoured,confidant,resting,yangwu),frame(places.Guandu,resting,yangwu),frame(places.Guandu,resting,yangwu),
  frame(places['Liu Bei’s camp'],returned,liuCamp,yangwu,resting),
  frame(places.Yangwu,adviser,yangwu,resting),{...frame([114.04,34.88],move(camp,'gm3-lines','Advance the siege lines','Yangwu'),beaten),clashId:'clash-guandu-field'},
  {...held(13),focus:places['Siege lines']},old[14],{...held(14),focus:[114,34.43] as Point},
  ...old.slice(15,20),
  {...held(19),focus:places.Guandu},old[20],old[21],depot(places.Wuchao,move(fighting,'press-depot','Storm the depot','Outside Wuchao',[],'raid')),depot([114.16,34.91]),
  depot(places['Northern camp']),depot([114.09,34.87]),
  {...old[22],armies:old[22].armies.map(a=>a.id===raiders.id?fighting:a),clashId:'depot-fight'},{...old[23],focus:[114.17,34.94] as Point},old[26],
  {...old[29],routes:[...old[29].routes,...old[28].routes],armies:old[29].armies.map(a=>a.id===broken.id?old[28].armies[0]:a)},
  {...held(29),armies:[ju,...held(29).armies.filter(a=>a.id!==broken.id)],focus:places['River road']},{...old[30],routes:old[30].routes.map(r=>({...r,waypoints:[places.Wuchao,places['Northern camp']]}))},old[31],
  {...old[31],armies:[...old[31].armies.map(a=>a.id===escape.id?flight('Ye','stationed','Yuan Shao is back at Ye and still holds the north.'):a),emperor],focus:[114.2,35.25] as Point},
];
export const guanduScenes:Record<string,ReturnType<typeof scene>[]> = Object.fromEntries(plan.map((m,i)=>[m.id,m.steps.map((s,j)=>({
  ...frames[i*5+j],label:s.label,text:s.caption
}))]));

export function guanduSteps(id:string): MomentStep[] {
  return guanduScenes[id].map(({label,text,focus,armies,routes,clashId},i) => ({
    order:i+1, label, text, focusCoord:focus, armyId:armies[0].id, routeId:routes[0]?.id, clashId,
  }));
}

// The chapter index includes every participant and route, even when a step hides it.
export const guanduRoutes = Object.entries(guanduScenes).flatMap(([id,scenes]) =>
  scenes.flatMap(s => s.routes.map(route => ({...route,activeMomentIds:[id],highlightMomentIds:[id]}))));
export const guanduForces = Object.fromEntries(Object.entries(guanduScenes).map(([id,scenes]) => [
  id, Array.from(new Map(scenes.flatMap(s=>s.armies.map(a=>[a.id,a] as const)).reverse()).values()),
]));


// Let the evacuation get underway before the pursuers cross the river.
export function movementProgress(id:string, progress:number) {
  if(id==='gm2b-loot')return Math.min(1,progress/.55);
  if(id==='gm2b-counter')return Math.max(.001,(progress-.45)/.55);
  // Yuan Shao arrives first, then Cao Cao comes out to meet him.
  if (id === 'gm3-lines') return Math.min(1,progress/.6);
  if (id === 'gm3-sortie') return Math.max(.001,(progress-.4)/.6);
  if (id === 'gm2-follow') return Math.max(.001,(progress-.18)/.82);
  if (id === 'yuan-pursuit') return Math.max(.001,(progress-.25)/.75);
  if (id === 'gm2b-evacuation') return Math.min(1,progress/.8);
  return progress;
}
