import assert from 'node:assert/strict';
import test from 'node:test';
import {emperorTigersShots,shotIndex} from '../data/emperorTigersScenes';
import {emperorTigersFilm as film} from './emperorTigersFilm';
import {filmOf,filmWithMoment} from './films';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
const owner=(shot:string,place:string)=>frame(shotIndex(shot)).locationOwners[place]?.ruler?.en;
const land=(shot:string)=>frame(shotIndex(shot)).territories.map(t=>t.id).sort();

test('the film plays every scene of all eighteen moments in order',()=>{
  assert.equal(film.chapter.moments.length,18);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,emperorTigersShots.length);
  assert.equal(filmOf('ch04-emperor-and-tigers'),film);
  assert.equal(filmWithMoment('et-ha'),film);
});

test('every scene draws its own armies, routes and fights',()=>{
  film.shots.forEach((s,i)=>{
    const world=frame(i), ids=world.activeArmies.map(a=>a.id), routes=new Set(world.activeRoutes.map(r=>r.id));
    assert.equal(new Set(ids).size,ids.length,s.step.label);
    assert.ok(ids.includes(s.step.armyId!),s.step.label);
    for(const a of world.activeArmies)if(a.routeId)assert.ok(routes.has(a.routeId),a.routeId);
    for(const c of world.moment.clashes??[])assert.ok(ids.includes(c.attackerId!)&&ids.includes(c.defenderId!),s.step.label);
    if(world.activeArmies.some(a=>a.routeId&&world.moment.clashes?.some(c=>[c.attackerId,c.defenderId].includes(a.id))))
      assert.ok(clashesOnMap(world,false)!.length<world.moment.clashes!.length,'fights before the armies meet: '+s.step.label);
  });
});

test('land changes hands in the scene that wins it',()=>{
  const always=['cao-yan','dong:guanzhong','huai:huainan'];
  assert.deepEqual(land('dr-5'),[...always,'liu-bei-xu'].sort());
  assert.deepEqual(land('dr-6'),[...always,'lu:xu'].sort());
  // The story goes back a year here, to when Liu Bei still held Xu.
  assert.deepEqual(land('sc-1'),[...always,'liu-bei-xu','liu-yao-danyang'].sort());
  assert.deepEqual(land('lc-1'),[...always,'liu-bei-xu','sun-east'].sort());
  assert.deepEqual(land('se-1'),[...always,'lu:xu','sun-east'].sort());
});

test('towns follow the lord who holds them',()=>{
  assert.equal(owner('tt-1','xiapi'),'Liu Bei');
  assert.equal(owner('dr-6','xiapi'),'Lu Bu');
  assert.equal(owner('lm-5','xiaopei'),'Liu Bei');
  assert.equal(owner('br-6','xiaopei'),'Lu Bu');
  assert.equal(owner('sh-1','xiaopei'),'Liu Bei');
  assert.equal(owner('rc-3','luoyang'),'Emperor Xian');
});

test('no flag is pushed far from where its people really are',()=>{
  emperorTigersShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    assert.ok(km<35,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});
