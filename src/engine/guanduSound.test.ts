import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runtime,shots,shotStart} from './guanduFilm';

// Read the frame count stored by LAME. Allow one frame of padding at each end.
test('all Guandu audio channels run for the full film without looping',()=>{
  for(const channel of ['score','battle','narration']){
    const bytes=readFileSync('public/audio/guandu-'+channel+'.mp3');
    const xing=Math.max(bytes.indexOf('Xing'),bytes.indexOf('Info'));
    assert.ok(xing>0 && xing<2048,channel);
    const seconds=bytes.readUInt32BE(xing+8)*1152/48000;
    assert.ok(Math.abs(seconds-runtime)<.06,channel+' '+seconds);
    for(const [i,shot] of shots.entries())assert.ok(shotStart[i]+shot.seconds<=seconds);
  }
});

