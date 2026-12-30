import test from 'node:test';
import assert from 'node:assert/strict';
import {duelFrame,duels,isSliced,DUEL_SECONDS} from './duels';
import {films} from '../engine/films';

const seconds=8,start=seconds-DUEL_SECONDS;
const frames=(sliced:boolean)=>Array.from({length:301},(_,i)=>duelFrame(start+i/100,seconds,sliced));

test('the blade falls on a portrait in full view, and the X waits until the slice is over',()=>{
  const all=frames(true);
  for(const f of all){
    if(f.blade>0&&f.blade<1)assert.ok(f.loser>.95,'the portrait is there to be cut');
    if(f.strike>0)assert.ok(f.blade===1&&f.split===1,'no cross during the slice');
    if(f.cross>0)assert.equal(f.strike,1,'one stroke, then the other');
  }
  const held=all.filter(f=>f.cross===1&&f.loser>.99).length/100;
  assert.ok(held>=.7,'the finished X holds for '+held+' s');
});

test('without a slice the portrait stays whole',()=>{
  assert.ok(frames(false).every(f=>f.blade===0&&f.split===0));
});

test('only people cut down in a fight are sliced, and Dong Zhuo',()=>{
  assert.ok(isSliced(duels[24]!),'Guan Yu slices Yan Liang');
  assert.ok(!isSliced(duels[5]!),'Gongsun Zan is beaten, not killed');
  const sliced=films.flatMap(f=>f.shots).flatMap(s=>s.duel&&isSliced(s.duel)?[s.duel.loser]:[]);
  assert.deepEqual(sliced,['Zu Mao','Hua Xiong','Xu Rong','Dong Zhuo','Yan Liang','Wen Chou','Chunyu Qiong']);
});
