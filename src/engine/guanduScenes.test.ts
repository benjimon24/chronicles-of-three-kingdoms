import {refineBorders} from '../geo/refineBorders';
import test from 'node:test';
import assert from 'node:assert/strict';
import { clashesOnMap, getClashedUnitIds, atStoryStep, resolveWorldState } from './worldEngine';
import {guandu,shots} from './guanduFilm';
import { movementProgress } from '../data/guanduScenes';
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
    if (i>=16 && i<=23) expected.add('clash-baima-siege');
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
  assert.deepEqual(crossings,['yan-liang-crossing','yuan-pursuit','yuan-collapse-retreat']);
  assert.ok(movementProgress('gm2b-evacuation',.2)>movementProgress('yuan-pursuit',.2));
  for(let i=15;i<25;i++)assert.ok(north(frame(i).activeArmies.find(a=>a.commanderId==='yuan-shao')!.position));
});
test('no premature losses, side changes or returning commanders when seeking back',()=>{
  const find=(i:number,name:string)=>frame(i).activeArmies.find(a=>a.commanderLabel.en===name);
  assert.equal(find(24,'Yan Liang')?.status,'routed');
  assert.equal(find(21,'Yan Liang')?.status,'besieging');
  assert.equal(find(29,'Wen Chou')?.status,'routed');
  assert.equal(find(28,'Wen Chou & Liu Bei')?.status,'holding');
  assert.equal(find(37,'Chunyu Qiong'),undefined);
  assert.equal(find(42,'Xu You')?.factionId,'han');
  assert.equal(find(43,'Xu You')?.factionId,'wei');
  assert.equal(frame(52).activeRoutes.length,2);
  assert.equal(find(53,'Chunyu Qiong')?.status,'routed');
  assert.equal(find(52,'Chunyu Qiong')?.status,'stationed');
  assert.equal(find(54,'Zhang He & Gao Lan')?.factionId,'wei');
  assert.equal(find(53,'Zhang He & Gao Lan')?.factionId,'han');
  assert.equal(find(55,'Chunyu Qiong'),undefined);
  assert.equal(find(59,'Yuan Shao & Yuan Tan')?.post,'North of the river');
});
test('forts use the largest landmark size at every zoom',()=>{
  assert.ok(MAP_LOCATIONS.some(l=>l.category==='fort'));
  assert.equal(siteScale(4),.64);
  assert.equal(siteScale(7),1);
  for(const [k,size] of Object.entries(siteSizes))if(k!=='fort')assert.ok(size<siteSizes.fort);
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
  for (let i=16;i<=23;i++) assert.deepEqual(participants(i),['Liu Yan','Yan Liang']);
  assert.deepEqual(participants(21,false),['Liu Yan','Yan Liang']);
  assert.deepEqual(participants(24),['Guan Yu & Zhang Liao','Yan Liang']);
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
    assert.equal(w.locationOwners.wuchao?.factionId,n<40?undefined:n<53?'han':'wei');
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
  for(let n=30;n<=34;n++)assert.equal(frame(n).activeRoutes.length,0);
});
