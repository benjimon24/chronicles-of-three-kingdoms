import {plan} from '../data/guanduPlan';
import test from 'node:test';
import assert from 'node:assert/strict';
import {routeMarks} from './battlefield';
import {shots,guandu} from './guanduFilm';
import {translated,contextZh,sourceNotes} from '../data/reader';

const project = ([x,y]:[number,number])=>({x,y});

test('route arrows respect bends, repeated points and space for the unit at the tip',()=>{
  const path:[number,number][]=[[0,0],[22,0],[22,0],[22,130]];
  assert.deepEqual(routeMarks(path,project,false).map(m=>m.point),[[22,0],[22,95]]);
  assert.deepEqual(routeMarks([[0,0],[50,0]],project,true),[]);
  assert.ok(routeMarks([[0,0],[200,0]],project,true).length > routeMarks([[0,0],[200,0]],project,false).length);
});

test('every Guandu step has a Chinese title, caption, context and moment source',()=>{
  assert.equal(plan.length,guandu.moments.length);
  assert.equal(plan.flatMap(m=>m.steps).length,shots.length);
  for (const [i,{moment,step}] of shots.entries()) {
    assert.ok(plan[moment.order-1].sources.length);
    const [title,caption]=translated(moment.id,step.order);
    for (const text of [title,caption,plan[moment.order-1].zh]) {
      assert.match(text,/\p{Script=Han}/u);
    }
  }
});
