import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {battleStart,runtime,shots,shotStart} from './guanduFilm';

// Read the frame count stored by LAME. Allow one frame of padding at each end.
test('all Guandu audio channels run for the full film without looping',()=>{
  for(const channel of ['score','battle']){
    const bytes=readFileSync('public/audio/guandu-'+channel+'.mp3');
    const xing=Math.max(bytes.indexOf('Xing'),bytes.indexOf('Info'));
    assert.ok(xing>0 && xing<2048,channel);
    const seconds=bytes.readUInt32BE(xing+8)*1152/48000;
    assert.ok(Math.abs(seconds-runtime)<.06,channel+' '+seconds);
    for(const [i,shot] of shots.entries())assert.ok(shotStart[i]+shot.seconds<=seconds);
  }
});

test('reordered shots use every second of the battlefield mix once',()=>{
  const parts=shots.map((s,i)=>[battleStart(i),s.seconds]).sort((a,b)=>a[0]-b[0]);
  let t=0;
  for(const [start,seconds] of parts){assert.equal(start,t);t+=seconds}
  assert.equal(t,runtime);
});
