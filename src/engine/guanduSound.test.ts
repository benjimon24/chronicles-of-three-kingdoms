import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {beatOf} from '../data/guanduPlan';
import {battleStart,shots} from './guanduFilm';

// Read the frame count stored by LAME.
const secondsOf=(channel:string)=>{
  const bytes=readFileSync('public/audio/guandu-'+channel+'.mp3');
  const xing=Math.max(bytes.indexOf('Xing'),bytes.indexOf('Info'));
  assert.ok(xing>0 && xing<2048,channel);
  return bytes.readUInt32BE(xing+8)*1152/48000;
};
test('every battle scene has its own stretch of the battlefield mix, and the scenes around it have none',()=>{
  const length=secondsOf('battle'), used=new Set<number>();
  for(const [i,shot] of shots.entries()){
    const start=battleStart(i);
    if(beatOf(shot.moment.id)<0){assert.equal(start,undefined);continue}
    assert.ok(start!==undefined&&start+shot.seconds<=length+1.1,shot.step.label);
    assert.ok(!used.has(start),shot.step.label);
    used.add(start);
  }
});
