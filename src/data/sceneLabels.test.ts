import test from 'node:test';
import assert from 'node:assert/strict';
import {MAP_LOCATIONS} from './locations';
import {isNamed,namedPlaces} from './sceneLabels';
import {beats,shotAt} from '../engine/guanduFilm';
import {atStoryStep,resolveWorldState} from '../engine/worldEngine';

const frame=(n:number)=>atStoryStep(resolveWorldState('ch04-guandu',shotAt(n)!.moment.id),shotAt(n)!.step.order);
test('every place a caption mentions is named on the map, and no shot names more than three',()=>{
  const known=new Set([...MAP_LOCATIONS.map(l=>l.id),'yellow-river','siege-works']);
  const words:[RegExp,string][]=[[/\bLuoyang\b/,'luoyang'],[/\bYe\b/,'ye'],[/(?<!Jia )\bXu\b(?! (Province|You|Huang))/,'xuchang'],[/\bYijing\b/,'yijing'],
    [/\bLiyang\b/,'liyang'],[/\bBaima\b(?! carts)/,'baima'],[/\bYanjin\b/,'yanjin'],[/\bYangwu\b/,'yangwu'],[/\bGuandu\b/,'guandu'],[/\bWuchao\b/,'wuchao']];
  beats.forEach(n=>{
    const shot=shotAt(n)!;
    const named=namedPlaces(n)!;
    for(const id of named)assert.ok(known.has(id),id);
    for(const [word,id] of words)if(word.test(shot.caption))assert.ok(named.has(id),`${n}: ${id} · ${shot.caption}`);
    assert.ok([...named].filter(id=>MAP_LOCATIONS.some(l=>l.id===id)).length<=3);
  });
  assert.equal(namedPlaces(-1),undefined);
});
test('bystanders go unnamed, but every shot names someone',()=>{
  for(const n of beats)assert.ok(frame(n).activeArmies.some(a=>isNamed(a,n)),String(n));
  const names=(n:number)=>frame(n).activeArmies.filter(a=>isNamed(a,n)).map(a=>a.commanderLabel.en);
  for(const n of [26,27,28])for(const who of ['Wen Chou & Liu Bei','Cao Cao','Baima carts'])assert.ok(names(n).some(name=>name.startsWith(who)),n+' '+who);
  assert.ok(!names(24).some(name=>name.includes('Yuan Shao')),'Yuan Shao is far from the duel');
  assert.ok(!names(47).includes('Cao Hong'),'Cao Hong stays behind');
});
