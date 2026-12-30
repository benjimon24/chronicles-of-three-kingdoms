import assert from 'node:assert/strict';
import test from 'node:test';
import {shotIndex,sleepingDragonShots} from '../data/sleepingDragonScenes';
import {filmOf,filmWithMoment} from './films';
import {sleepingDragonFilm as film} from './sleepingDragonFilm';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
const owner=(shot:string,place:string)=>frame(shotIndex(shot)).locationOwners[place]?.ruler?.en;
const land=(shot:string)=>frame(shotIndex(shot)).territories.map(t=>t.id).sort();
const side=(shot:string,name:string)=>film.shots[shotIndex(shot)].cast?.find(f=>f.name===name)?.side;

test('the film plays every scene of all twenty-three moments in order',()=>{
  assert.equal(film.chapter.moments.length,23);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,sleepingDragonShots.length);
  assert.equal(filmOf('ch07-sleeping-dragon'),film);
  assert.equal(filmWithMoment('sd-rd'),film);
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

test('Jing Province comes apart as Cao Cao takes it',()=>{
  assert.deepEqual(land('zy-1'),['cao-central-200','jing-liu-biao','north-yuan','wu-jiangdong-200']);
  assert.ok(land('lz-3').includes('yi-liu-zhang'));
  assert.ok(land('pp-4').includes('jing-liu-biao'));
  assert.deepEqual(land('tx-1').filter(id=>/jing|jiangxia/.test(id)),['biao:jiangxia','biao:jing-south','cao-jing-north']);
  assert.deepEqual(land('se-1').filter(id=>/jing|jiangxia/.test(id)),['biao:jiangxia','cao-jing-north','cao-jing-south']);
});

test('towns follow the lord who holds them',()=>{
  assert.equal(owner('zy-1','ye'),'Yuan Shao');
  assert.equal(owner('th-1','ye'),'Cao Cao');
  assert.equal(owner('lc-1','xiangyang'),'Liu Biao');
  assert.equal(owner('lc-2','xiangyang'),'Liu Cong');
  assert.equal(owner('tx-1','xiangyang'),'Cao Cao');
  assert.equal(owner('hf-4','jiangling'),'Liu Cong');
  assert.equal(owner('se-1','jiangling'),'Cao Cao');
  assert.equal(owner('se-1','wuchang'),'Liu Qi');
});

test('officers of Jing change color when they join Cao Cao',()=>{
  assert.equal(side('lc-1','Cai Mao'),'biao');
  assert.equal(side('tx-2','Wen Ping'),'biao');
  assert.equal(side('cb-3','Wen Ping'),'wei');
});

test('no flag is pushed far from where its people really are',()=>{
  sleepingDragonShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    assert.ok(km<35,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});
