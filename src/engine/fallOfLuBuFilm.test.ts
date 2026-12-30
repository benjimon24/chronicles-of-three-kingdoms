import assert from 'node:assert/strict';
import test from 'node:test';
import {fallOfLuBuShots,shotIndex} from '../data/fallOfLuBuScenes';
import {fallOfLuBuFilm as film} from './fallOfLuBuFilm';
import {filmOf,filmWithMoment} from './films';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
const owner=(shot:string,place:string)=>frame(shotIndex(shot)).locationOwners[place]?.ruler?.en;
const land=(shot:string)=>frame(shotIndex(shot)).territories.map(t=>t.id).sort();

test('the film plays every scene of all twenty-two moments in order',()=>{
  assert.equal(film.chapter.moments.length,22);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,fallOfLuBuShots.length);
  assert.equal(filmOf('ch05-fall-of-lu-bu'),film);
  assert.equal(filmWithMoment('lb-wg'),film);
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
  const always=['cao-yan','jing-liu-biao','north-yuan'];
  assert.deepEqual(land('fl-7'),[...always,'cao-xu-west','gongsun-yijing','huai:huainan','lu:xu','sun-east','zhang-xiu-nanyang'].sort());
  assert.deepEqual(land('fl-8'),[...always,'gongsun-yijing','huai:huainan','cao-xu','sun-east','zhang-xiu-nanyang'].sort());
  assert.deepEqual(land('gz-5'),[...always,'huai:huainan','cao-xu','sun-east','zhang-xiu-nanyang'].sort());
  assert.deepEqual(land('cz-4'),[...always,'liu-bei-xu','sun-east','zhang-xiu-nanyang'].sort());
  assert.deepEqual(land('pd-6'),[...always,'cao-nanyang','liu-bei-xu','wu-jiangdong-200'].sort());
  assert.deepEqual(land('tc-3'),[...always,'cao-nanyang','cao-xu','wu-jiangdong-200'].sort());
});

test('towns follow the lord who holds them',()=>{
  assert.equal(owner('ey-3','xiaopei'),'Liu Bei');
  assert.equal(owner('xp-3','xiaopei'),'Lu Bu');
  assert.equal(owner('cd-6','xiaopei'),'Cao Cao');
  assert.equal(owner('fl-7','xiapi'),'Lu Bu');
  assert.equal(owner('fl-8','xiapi'),'Cao Cao');
  assert.equal(owner('cz-4','xiapi'),'Liu Bei');
  assert.equal(owner('tc-3','xiapi'),'Cao Cao');
  assert.equal(owner('sc-8','jianye'),'Sun Ce');
  assert.equal(owner('sc-9','jianye'),'Sun Quan');
});

test('people wear their lord’s colors, and Zhang Liao changes his when he joins Cao Cao',()=>{
  const side=(shot:string,name:string)=>film.shots[shotIndex(shot)].cast?.find(f=>f.name===name)?.side;
  assert.equal(side('zl-3','Zhang Liao')??side('zl-2','Zhang Liao'),'lu');
  assert.equal(side('zl-4','Zhang Liao'),'wei');
  assert.equal(side('tc-4','Zhang Liao'),'wei');
});

test('no flag is pushed far from where its people really are',()=>{
  fallOfLuBuShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    assert.ok(km<35,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});
