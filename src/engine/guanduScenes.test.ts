import {refineBorders} from '../geo/refineBorders';
import test from 'node:test';
import assert from 'node:assert/strict';
import { beforeContact, clashesOnMap, getClashedUnitIds, atStoryStep, resolveWorldState } from './worldEngine';
import {guandu,shots} from './guanduFilm';
import { movementProgress, places } from '../data/guanduScenes';
import { interpolatePointAlongArc, sliceArcByProgress } from '../geo/geometry';
import { YELLOW_RIVER_HAN_COURSE_GEOJSON } from '../data/geo/chinaBaseGeo';
import { siteSizes,siteScale } from '../components/iconStandards';
import { MAP_LOCATIONS } from '../data/locations';

function frame(index:number) {
  const {moment,step}=shots[index];
  return atStoryStep(resolveWorldState(guandu.id,moment.id),step.order);
}
test('every shot can be selected directly, with only its own routes, forces and engagements',()=>{
  for(const [i,{step}] of shots.entries()){
    const w=frame(i);
    const units=new Map(w.activeArmies.map(a=>[a.id,a]));
    assert.equal(units.size,w.activeArmies.length);
    assert.ok(units.has(step.armyId!),step.label);
    if(i>=15)assert.deepEqual(new Set(w.activeArmies.map(a=>a.factionId)),new Set(['han','wei']));
    assert.equal(w.activeRoutes[0]?.id,step.routeId);
    const expected = new Set([step.clashId].filter(Boolean));
    if (i>=16 && i<=20) expected.add('clash-baima-siege');
    if (i===52 || i===53) expected.add('clash-guandu-walls');
    assert.deepEqual(new Set(w.moment.clashes?.map(c=>c.id)),expected);
    for(const c of w.moment.clashes??[]){

      const a=units.get(c.attackerId!)!,d=units.get(c.defenderId!)!;
      assert.ok(a && d,step.label);
      assert.notEqual(a.factionId,d.factionId);
      assert.notEqual(a.commanderLabel.en,d.commanderLabel.en);
    }
    for(const a of units.values()) {
      assert.ok(a.post);
      if(a.routeId) assert.ok(w.activeRoutes.some(r=>r.id===a.routeId));
    }
    for(const r of w.activeRoutes) {
      const moving=w.activeArmies.filter(a=>a.routeId===r.id);
      assert.equal(moving.length,1);
      assert.equal(moving[0].factionId,r.factionId);
      assert.deepEqual(moving[0].position,r.waypoints.at(-1));
      for(const p of [.05,.25,.5,.8,1]){
        const t=movementProgress(r.id,p);
        const point=interpolatePointAlongArc(r.waypoints,t).point;
        assert.deepEqual(point,sliceArcByProgress(r.waypoints,t).at(-1));
      }
    }
  }
});
test('advance force and main army cross separately, feint stays south, retreat goes north',()=>{
  const river=YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates;
  function north([x,y]:number[]){
    const i=river.findIndex(p=>p[0]>x);
    const [x0,y0]=river[i-1],[x1,y1]=river[i];
    return y>y0+(x-x0)*(y1-y0)/(x1-x0);
  }
  const crossings:string[]=[];
  for(const i of shots.keys()) if(i>=15)for(const route of frame(i).activeRoutes){
    const banks=Array.from({length:101},(_,n)=>north(interpolatePointAlongArc(route.waypoints,n/100).point));
    for(let k=1;k<banks.length;k++)if(banks[k]!==banks[k-1])crossings.push(route.id);
  }
  assert.deepEqual(crossings,['yan-liang-crossing','yuan-pursuit','gm2b-cross','gm3-grain','yuan-collapse-retreat']);
  assert.ok(movementProgress('gm2b-evacuation',.2)>movementProgress('yuan-pursuit',.2));
  for(let i=15;i<25;i++)assert.ok(north(frame(i).activeArmies.find(a=>a.commanderId==='yuan-shao')!.position));
});
test('routes run directly unless they skirt enemy lines, and armies meet beside the mapped towns',()=>{
  const km=(a:number[],b:number[])=>Math.hypot((a[0]-b[0])*91,(a[1]-b[1])*111);
  // These go around enemy lines, or follow a road around mountains.
  const skirting=['gm3b-defection','wuchao-night-raid','raid-return','court-xu','cao-xu','liu-flight','liu-ye','gm3-grain','yuan-collapse-retreat'];
  for(const i of shots.keys())for(const {id,waypoints:w} of frame(i).activeRoutes){
    const length=w.slice(1).reduce((sum,p,k)=>sum+km(w[k],p),0);
    assert.ok(length/km(w[0],w.at(-1)!)<(id==='liu-flight'?1.4:skirting.includes(id)?1.35:1.1),id);
  }
  for(const [id,post] of [['liyang','Liyang'],['baima','Baima walls'],['yangwu','Yangwu'],['guandu','Guandu'],['wuchao','Wuchao']] as const)
    assert.deepEqual(MAP_LOCATIONS.find(l=>l.id===id)!.coordinates,places[post]);
});
test('the river and Wuchao agree with the Han county seats and the annals',()=>{
  const river=YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates;
  const bank=([x,y]:number[])=>{
    const i=river.findIndex(p=>p[0]>x),[x0,y0]=river[i-1],[x1,y1]=river[i];
    return y>y0+(x-x0)*(y1-y0)/(x1-x0)?'north':'south';
  };
  // CHGIS county seats in 200 CE.
  for(const [seat,side] of [
    [[113.788,35.039],'south'],[[113.963,35.052],'south'],[[114.066,35.139],'south'],[[114.351,35.247],'south'],[places['Baima walls'],'south'],
    [[113.782,35.186],'north'],[[113.969,35.382],'north'],[[114.194,35.606],'north'],[places.Liyang,'north'],
  ] as [number[],string][])assert.equal(bank(seat),side,seat.join());
  const [x,y]=places.Wuchao,[cx,cy]=places['Northern camp'];
  const km=Math.hypot((x-cx)*91,(y-cy)*111);
  assert.ok(km>15&&km<19&&y>cy,'forty li north of the camp');
  assert.ok(x>114.066&&y<35.139,'southeast of Suanzao');
});
test('no premature losses, side changes or returning commanders when seeking back',()=>{
  const find=(i:number,name:string)=>frame(i).activeArmies.find(a=>a.commanderLabel.en===name);
  assert.equal(find(24,'Yan Liang')?.status,'routed');
  assert.equal(find(20,'Yan Liang')?.status,'besieging');
  assert.equal(find(29,'Wen Chou')?.status,'routed');
  assert.equal(find(28,'Wen Chou & Liu Bei')?.status,'marching');
  assert.equal(find(37,'Chunyu Qiong'),undefined);
  assert.equal(find(42,'Xu You')?.factionId,'han');
  assert.equal(find(43,'Xu You')?.factionId,'wei');
  assert.equal(frame(52).activeRoutes.length,2);
  assert.equal(find(53,'Chunyu Qiong')?.status,'routed');
  assert.equal(find(52,'Chunyu Qiong')?.status,'stationed');
  assert.equal(find(54,'Zhang He & Gao Lan')?.factionId,'wei');
  assert.equal(find(53,'Zhang He & Gao Lan')?.factionId,'han');
  assert.equal(find(55,'Chunyu Qiong'),undefined);
  assert.equal(find(58,'Yuan Shao & Yuan Tan')?.post,'Liyang','八百騎至黎陽 (後漢書 卷七十四)');
});
test('every place is drawn at one size and only capitals are larger',()=>{
  assert.equal(siteScale(4),.64);
  assert.equal(siteScale(7),1);
  for(const [k,size] of Object.entries(siteSizes))if(k==='capital')assert.ok(size>siteSizes.city);else assert.equal(size,siteSizes.city);
});


test('Baima merges only at contact, then switches to the relief battle',()=>{
  const participants=(index:number,arrived=true)=>{
    const world=frame(index);
    const clashes=clashesOnMap(world,arrived);
    return world.activeArmies.filter(a=>getClashedUnitIds(clashes).has(a.id))
      .map(a=>a.commanderLabel.en).sort();
  };
  assert.deepEqual(participants(15),[]);
  assert.deepEqual(participants(16,false),[]);
  for (let i=16;i<=20;i++) assert.deepEqual(participants(i),['Liu Yan','Yan Liang']);
  for (let i=21;i<=23;i++) assert.deepEqual(participants(i),[],'Yan Liang has turned to meet Cao Cao');
  assert.deepEqual(participants(24),['Guan Yu','Yan Liang']);
  assert.deepEqual(participants(25),[]);
  assert.deepEqual(participants(52,false),['Cao Cao','Chunyu Qiong']);
  assert.deepEqual(participants(53),['Cao Cao','Cao Hong','Chunyu Qiong','Zhang He & Gao Lan']);
  assert.deepEqual(participants(54),[]);
});

test('campaign control and the disputed front follow the fighting in both directions',()=>{
  for(let n=59;n>=0;n--){
    const w=frame(n);
    const borders=refineBorders(w.territories);
    for(const rings of borders.values())for(const ring of rings)assert.deepEqual(ring.at(-1),ring[0]);
    assert.equal(borders.has('liu-xu'),n>=10&&n<13);
    assert.equal(borders.has('guandu-contested'),n>=16&&n<55);
    assert.equal(Math.max(...borders.get('north-yuan')![0].map(p=>p[1]))>39,n>=5);
    assert.equal(w.locationOwners.wuchao?.factionId,n<40?'wei':n<53?'han':'wei');
    assert.equal(w.moment.keyLocationIds.includes('wuchao'),n>=40);
  }
  assert.deepEqual(frame(59).territories.find(t=>t.id==='north-yuan'),frame(15).territories.find(t=>t.id==='north-yuan'));
});
test('the east changes hands before the advance on Baima',()=>{
  assert.equal(frame(12).locationOwners.xiapi?.factionId,'shu');
  assert.equal(frame(13).locationOwners.xiapi?.factionId,'wei');
  assert.equal(frame(12).characterStates['guan-yu'].factionId,'shu');
  assert.equal(frame(14).characterStates['guan-yu'].factionId,'wei');
  assert.equal(frame(14).characterStates['liu-bei'].factionId,'han');
  assert.equal(frame(34).characterStates['guan-yu'].factionId,'han');
  // Everyone falls back with their army before Guan Yu leaves. No route is drawn for him, since no source gives one.
  assert.deepEqual(frame(30).activeRoutes.map(r=>r.id),['cao-line-guandu','gm3-yangwu','guan-home','liu-yangwu']);
  for(let n=31;n<=34;n++)assert.equal(frame(n).activeRoutes.length,0);
  const post=(n:number,name:string)=>frame(n).activeArmies.find(a=>a.commanderLabel.en===name)?.post;
  for(let n=31;n<=34;n++)assert.deepEqual([post(n,'Cao Cao'),post(n,'Yuan Shao')],['Guandu','Yangwu']);
  assert.equal(post(31,'Guan Yu'),'Guan Yu’s quarters');
  assert.equal(post(34,'Guan Yu'),'Edge of Liu Bei’s camp');
  assert.equal(post(34,'Liu Bei'),'Liu Bei’s camp');
  assert.equal(post(59,'Yuan Shao & Yuan Tan'),'Ye');
});

test('no commander is shown as beaten before the attack lands',()=>{
  for(const [n,name] of [[24,'Yan Liang'],[29,'Wen Chou'],[53,'Chunyu Qiong']] as const){
    const status=(arrived:boolean)=>beforeContact(frame(n),arrived).find(a=>a.commanderLabel.en===name)?.status;
    assert.equal(status(false),'holding');
    assert.equal(status(true),'routed');
  }
  assert.ok(beforeContact(frame(55),false).some(a=>a.status==='routed'),'fugitives stay routed');
});
test('nobody jumps between Guandu scenes without a route',()=>{
  const km=(a:number[],b:number[])=>Math.hypot((a[0]-b[0])*91,(a[1]-b[1])*111);
  // Guan Yu's ride back to Liu Bei has no recorded route. Years pass before Yuan Shao is shown at Yijing.
  const unseen=['Guan Yu 34','Yuan Shao 5'];
  // These two go wherever Cao Cao goes, and are named only when they speak.
  const advisers=['Xun You','Jia Xu'];
  const seen=new Map<string,number[]>();
  for(const i of shots.keys())for(const a of frame(i).activeArmies)for(const name of a.commanderLabel.en.split(/, | & /)){
    const start=frame(i).activeRoutes.find(r=>r.id===a.routeId)?.waypoints[0]??a.position,last=seen.get(name);
    if(last&&!advisers.includes(name)&&!unseen.includes(name+' '+i))assert.ok(km(last,start)<=12,`${name} jumps ${km(last,start).toFixed()} km before scene ${i}`);
    seen.set(name,a.position);
  }
});
test('Luoyang is not Cao Cao’s until he takes in the emperor',()=>{
  for(let n=0;n<5;n++)assert.equal(frame(n).territories.some(t=>t.id==='court-luoyang'),n<3);
});
