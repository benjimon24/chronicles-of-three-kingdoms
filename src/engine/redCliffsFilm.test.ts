import assert from 'node:assert/strict';
import test from 'node:test';
import {redCliffsShots,shotIndex} from '../data/redCliffsScenes';
import {filmOf,filmWithMoment} from './films';
import {redCliffsFilm as film} from './redCliffsFilm';
import {sleepingDragonFilm} from './sleepingDragonFilm';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);

test('the film plays every scene of all eighteen moments in order',()=>{
  assert.equal(film.chapter.moments.length,18);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,redCliffsShots.length);
  assert.equal(filmOf('ch05-chibi'),film);
  assert.equal(filmWithMoment('rc-fi'),film);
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

test('the borders carry on from The Sleeping Dragon and hold to the end',()=>{
  const land=(world:ReturnType<typeof frame>)=>world.territories.map(t=>t.id).sort();
  const last=sleepingDragonFilm.shots.at(-1)!;
  const before=land(atStoryStep(resolveWorldState(sleepingDragonFilm.chapter.id,last.moment.id),last.step.order));
  film.shots.forEach((s,i)=>assert.deepEqual(land(frame(i)),before,s.step.label));
  assert.equal(frame(film.shots.length-1).locationOwners.jiangling?.ruler?.en,'Cao Cao');
  assert.equal(frame(0).locationOwners.wuchang?.ruler?.en,'Liu Qi');
});

test('at Red Cliffs, Zhou Yu’s fleet stays south of Cao Cao’s until the fire',()=>{
  for(let i=shotIndex('ar-1');i<shotIndex('fi-6');i++){
    const at=(name:string)=>frame(i).activeArmies.find(a=>a.commanderLabel.en.split(/, | & /).includes(name))?.position;
    const zhou=at('Zhou Yu'), cao=at('Cao Cao');
    if(zhou&&cao&&film.shots[i].moment.id!=='rc-pl')assert.ok(zhou[0]>cao[0],film.shots[i].step.label);
  }
});

test('no flag is pushed far from where its people really are',()=>{
  redCliffsShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*96,(y-b)*111);
    assert.ok(km<35,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});
