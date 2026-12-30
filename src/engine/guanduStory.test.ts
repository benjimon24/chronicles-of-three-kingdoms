import assert from 'node:assert/strict';
import test from 'node:test';
import {guanduStory,shotIndex} from '../data/guanduStoryScenes';
import {guandu,shots} from './guanduFilm';
import {atStoryStep,resolveWorldState} from './worldEngine';

const told=guanduStory.shots;
/** The film's own scene for a dossier shot such as 'fp-4'. */
const sceneOf=(id:string)=>{
  const {momentId,order}=told[shotIndex(id)];
  return shots.find(s=>s.moment.id===momentId&&s.step.order===order)!;
};
const frame=(id:string)=>{
  const s=sceneOf(id);
  return atStoryStep(resolveWorldState(guandu.id,s.moment.id),s.step.order);
};

test('the film plays every scene of the opening, Guan Yu’s ride and the end of the Yuans',()=>{
  const ids=new Set(told.map(t=>t.momentId));
  assert.deepEqual(shots.filter(s=>ids.has(s.moment.id)).map(s=>s.moment.id+'-'+s.step.order),told.map(t=>t.momentId+'-'+t.order));
});

test('every scene draws its own armies, routes and fights',()=>{
  for(const {shot} of told){
    const world=frame(shot.id), ids=world.activeArmies.map(a=>a.id), routes=new Set(world.activeRoutes.map(r=>r.id));
    assert.equal(new Set(ids).size,ids.length,shot.id);
    assert.ok(ids.includes(sceneOf(shot.id).step.armyId!),shot.id);
    for(const a of world.activeArmies)if(a.routeId)assert.ok(routes.has(a.routeId),a.routeId);
    for(const c of world.moment.clashes??[])assert.ok(ids.includes(c.attackerId!)&&ids.includes(c.defenderId!),shot.id);
  }
});

test('Guan Yu kills all six generals on the way, one pass after another',()=>{
  const killed=told.filter(t=>t.momentId==='guandu-fp').flatMap(t=>t.shot.kills??[]);
  assert.ok(killed.every(k=>k.killer==='guan-yu'));
  assert.deepEqual(killed.map(k=>k.victim),['kong-xiu','meng-tan','han-fu-luoyang','bian-xi','wang-zhi','qin-qi']);
});

test('Guan Yu wears Cao Cao’s color until he rides away',()=>{
  const side=(id:string)=>frame(id).activeArmies.find(a=>a.commanderId==='guan-yu')?.factionId;
  assert.deepEqual([side('gf-1'),side('br-3'),side('gc-7')],['wei','shu','shu']);
});

test('only the drum at Gucheng gets the victory panel',()=>{
  assert.deepEqual(told.filter(t=>sceneOf(t.shot.id).duel).map(t=>t.shot.id),['gc-7']);
});

test('no flag is pushed far from where its people really are',()=>{
  for(const {shot} of told)shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(shot.id).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    // One view holds both Runan and Yuan Shao's camp, 200 km away.
    assert.ok(km<(shot.id==='re-2'?50:35),`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  });
});

test('Cheng Yu’s plan comes true twice, and Liu Bei sees through it before Guan Yu leaves',()=>{
  const at=(id:string)=>shots.indexOf(sceneOf(id)), duel=(loser:string)=>shots.findIndex(s=>s.duel?.loser===loser);
  const order=[at('bm-3'),at('bm-5'),duel('Yan Liang'),at('bl-3'),at('bl-4'),duel('Wen Chou'),at('wc-2'),at('wc-3'),at('wc-4'),at('br-1')];
  assert.deepEqual(order,[...order].sort((a,b)=>a-b));
});

test('land follows the battle: Yangwu is Yuan Shao’s only while his army camps there',()=>{
  const owner=(id:string,place:string)=>frame(id).locationOwners[place]?.ruler?.en;
  assert.deepEqual(['wc-4','re-2','tf-5'].map(id=>owner(id,'yangwu')),['Cao Cao','Yuan Shao','Cao Cao']);
  assert.equal(owner('tf-5','ye'),'Yuan Shao');
});

test('Cao Cao takes the north piece by piece: Liyang, then Ye, then everything',()=>{
  const owner=(id:string,place:string)=>frame(id).locationOwners[place]?.ruler?.en;
  assert.deepEqual(['ys-3','ys-4'].map(id=>owner(id,'liyang')),['Yuan Shang','Cao Cao']);
  assert.deepEqual(['sp-4','sp-5'].map(id=>owner(id,'ye')),['Yuan Shang','Cao Cao']);
  const yuans=(id:string)=>frame(id).territories.some(z=>z.id==='north-yuan');
  assert.deepEqual(['ca-1','gj-1','gj-2'].map(yuans),[true,true,false]);
});

test('Yuan Shao and all his sons are seen alive until the shot that ends them',()=>{
  const last=(id:string)=>told.filter(t=>t.shot.map.forces.some(f=>f.commanders.includes(id))).at(-1)!.shot.id;
  assert.deepEqual(['yuan-shao','yuan-tan','yuan-shang','yuan-xi','shen-pei','xu-you'].map(last),['ys-1','gj-1','gj-8','gj-8','sp-6','xy-5']);
});
