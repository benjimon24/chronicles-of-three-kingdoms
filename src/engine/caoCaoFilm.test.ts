import assert from 'node:assert/strict';
import test from 'node:test';
import {caoCaoShots,shotIndex} from '../data/caoCaoScenes';
import {caoCaoFilm as film} from './caoCaoFilm';
import {filmOf,filmWithMoment} from './films';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
const owner=(shot:string,place:string)=>frame(shotIndex(shot)).locationOwners[place]?.ruler?.en;
const land=(shot:string)=>frame(shotIndex(shot)).territories.map(t=>t.id).sort();

test('the film plays every scene of all fifteen moments in order',()=>{
  assert.equal(film.chapter.moments.length,15);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,125);
  assert.equal(filmOf('ch03-cao-cao-revenge'),film);
  assert.equal(filmWithMoment('cc-pb'),film);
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

test('Yan goes from one commandery to a province, to three towns and back',()=>{
  assert.deepEqual(land('ar-2'),['cao-dong-192','tao:xu']);
  assert.deepEqual(land('ar-3'),['cao-yan','tao:xu']);
  assert.deepEqual(land('lb-3'),['cao-yan','lu:yan','tao:xu']);
  assert.deepEqual(land('dt-6'),['cao-yan','liu-bei-xu','lu:yan']);
  assert.deepEqual(land('dt-7'),['cao-yan','liu-bei-xu']);
});

test('towns follow the lord who holds the province',()=>{
  assert.equal(owner('xz-4','chenliu'),'Cao Cao');
  assert.equal(owner('lb-3','chenliu'),'Lu Bu');
  assert.equal(owner('tq-3','xiaopei'),'Tao Qian');
  assert.equal(owner('tq-4','xiaopei'),'Liu Bei');
});

test('no flag is pushed far from where its people really are',()=>{
  caoCaoShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    assert.ok(km<35,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});
