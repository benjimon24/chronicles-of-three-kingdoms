import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import test from 'node:test';
import {films} from '../engine/films';
import {scenePaintings,sectionPaintings,srcOf} from './paintings';
import {storyScenes} from './storyScenes';

test('every section has a place waiting for its picture',()=>{
  assert.deepEqual(Object.keys(sectionPaintings).sort(),Object.keys(storyScenes).sort());
  const brief=readFileSync('docs/illustrations.md','utf8');
  for(const id of [...Object.keys(sectionPaintings),...Object.keys(scenePaintings)])
    assert.ok(brief.includes('public'+srcOf(id)),id+' has no brief');
});

test('a picture marked ready exists, is a wide PNG and is shown',()=>{
  for(const [id,{alt,ready}] of [...Object.entries(sectionPaintings),...Object.entries(scenePaintings)]){
    assert.ok(alt.trim(),id);
    const file='public'+srcOf(id);
    assert.equal(existsSync(file),ready,ready?file+' is missing':file+' exists: set ready to true');
    if(!ready)continue;
    const png=readFileSync(file);
    assert.equal(png.toString('ascii',1,4),'PNG',id);
    assert.ok(png.readUInt32BE(16)/png.readUInt32BE(20)>=2.5,id+' must be about 3:1');
    const shown=films.flatMap(f=>f.shots).some(s=>[s.moment.illustration?.src,s.art?.src].includes(srcOf(id)));
    assert.ok(shown,id+' is never shown');
    for(const s of films.flatMap(f=>f.shots))if(s.art)assert.equal(s.talk,undefined,s.step.label+': the picture would hide the caption');
  }
});
