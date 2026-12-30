import assert from 'node:assert/strict';
import test from 'node:test';
import {outlineAt} from './spread';

const square:[number,number][][]=[[[0,0],[4,0],[4,4],[0,4],[0,0]]];
const width=(r?:[number,number][][])=>r?Math.max(...r[0].map(p=>p[0]))-Math.min(...r[0].map(p=>p[0])):0;

test('land that spreads grows from its starting point to its full outline',()=>{
  const at=(t:number)=>outlineAt(square,{kind:'spreads',at:[1,1],from:.2,to:.8},t);
  assert.equal(at(.2),undefined);
  assert.equal(at(.8),square);
  const sizes=[0,.3,.5,.7,1].map(t=>width(at(t)));
  assert.deepEqual(sizes,[...sizes].sort((a,b)=>a-b));
  assert.ok(sizes[2]>1&&sizes[2]<3);
});

test('land that falls shrinks to its last stand and is then gone',()=>{
  const at=(t:number)=>outlineAt(square,{kind:'falls',at:[3,3],from:.4,to:1},t);
  assert.equal(at(.4),square);
  assert.equal(at(1),undefined);
  const late=at(.95)![0];
  assert.ok(late.every(([x,y])=>Math.hypot(x-3,y-3)<.5));
});

test('land that does not change keeps its outline',()=>assert.equal(outlineAt(square,undefined,.5),square));
