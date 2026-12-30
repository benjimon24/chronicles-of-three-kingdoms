import {test} from 'node:test';
import assert from 'node:assert/strict';
import {films} from '../engine/films';

const shots=films.flatMap(f=>f.shots);
const names=(label:RegExp)=>shots.find(s=>label.test(s.caption))?.group?.map(f=>f.name);

test('the three brothers all appear when they swear their oath',()=>{
  const brothers=['Liu Bei','Guan Yu','Zhang Fei'];
  assert.deepEqual(names(/three offer a black ox/),brothers);
  assert.deepEqual(names(/swear as brothers: “We could not/),brothers);
  assert.deepEqual(names(/circle Lu Bu like a spinning lantern/),brothers);
});

test('a group has no one twice and always leaves the scene its lead',()=>{
  const groups=shots.filter(s=>s.group);
  assert.ok(groups.length>20);
  for(const {group,cast,step} of groups){
    const all=group!.map(f=>f.name);
    assert.equal(new Set(all).size,all.length,step.label);
    assert.ok(all.length>=2&&all.length<=4,step.label);
    assert.ok(cast.some(f=>all.includes(f.name)),step.label+': the group has nobody from the pair');
  }
});
