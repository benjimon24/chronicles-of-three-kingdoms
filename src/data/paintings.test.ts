import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import test from 'node:test';
import {films} from '../engine/films';
import {pictureOf,scenePaintings,sectionPainting,sectionPaintings,srcOf,titleFromScene} from './paintings';
import {stories} from './storyScenes';
import {files} from '../../docs/pictures/build';
import {people,type Person,type PersonId} from '../../docs/pictures/cast';
import {fixes} from '../../docs/pictures/fixes';
import {scenes} from '../../docs/pictures/scenes';
import type {Shot} from '../engine/film';

const storyIds=new Map(stories.flatMap(s=>s.shots).map(({shot,momentId,order})=>[momentId+'-'+order,momentId.split('-')[0]+'-'+shot.id] as const));

/** Scene ID as `paintings.ts` writes it. */
const sceneId=(shot:Shot)=>{
  const place=shot.moment.id+'-'+shot.step.order;
  return storyIds.get(place)??place;
};

test('every picture has a prompt, and the prompts are up to date',()=>{
  assert.deepEqual(Object.keys(scenes).sort(),[...Object.keys(sectionPaintings),...Object.keys(scenePaintings)].sort());
  for(const [path,text] of Object.entries(files()))
    assert.equal(readFileSync(path,'utf8').replaceAll('\r\n','\n'),text,path+' is out of date: run npx tsx docs/pictures/build.ts');
});

test('every section has one picture for its title card',()=>{
  const sections=[...new Set(films.flatMap(f=>f.shots).map(s=>s.moment.id))];
  assert.deepEqual([...Object.keys(sectionPaintings),...Object.keys(titleFromScene)].sort(),sections.sort());
  for(const id of Object.keys(titleFromScene))assert.ok(sectionPainting(id),id);
});

test('every fix is for a picture that is in the app, and an old strip stays on the list until it is replaced',()=>{
  for(const [id,{wrong}] of Object.entries(fixes)){
    assert.ok((sectionPaintings[id]??scenePaintings[id])?.ready,id+' is not painted yet');
    assert.ok(wrong.length,id);
  }
  for(const [id,{ready}] of Object.entries(sectionPaintings)){
    if(!ready)continue;
    const png=readFileSync('public'+srcOf(id));
    if(png.readUInt32BE(16)/png.readUInt32BE(20)>2)assert.ok(id in fixes,id+' is a strip');
  }
});

test('everyone painted more than once has a face to copy, and their weapon is described',()=>{
  for(const [id,person] of Object.entries(people) as [PersonId,Person][]){
    const seen=Object.values(scenes).filter(s=>s.people.some(p=>p.who===id));
    assert.ok(seen.length,id+' is in no picture');
    if(seen.length>1&&id!=='young-sun-quan'&&id!=='lu-lingqi')assert.ok(person.card||person.face,id+' needs a card or a portrait');
    if(person.face)assert.ok(existsSync(person.face),person.face+' is missing');
  }
  for(const [id,s] of Object.entries(scenes))for(const w of s.weapons??[])
    if(w!=='bow')assert.ok(s.people.some(p=>(people[p.who] as Person).weapon===w),`${id}: nobody there owns ${w}`);
});

test('every scene picture belongs to quiet neighboring scenes of one section',()=>{
  const listed=[...Object.values(sectionPaintings).flatMap(p=>p.scenes??[]),...Object.entries(scenePaintings).flatMap(([id,p])=>p.scenes??[id])];
  assert.equal(new Set(listed).size,listed.length,'a scene has two pictures');
  // The scene's ID, its section and its place in the film.
  const scenes=new Map(films.flatMap(film=>film.shots.map((shot,at)=>[sceneId(shot),{shot,at,section:shot.moment.id}] as const)));
  const groups=[...Object.entries(sectionPaintings).filter(([,p])=>p.scenes),...Object.entries(scenePaintings)];
  for(const [id,p] of groups){
    const run=(p.scenes??[id]).map(scene=>{
      const found=scenes.get(scene);
      assert.ok(found,`${id}: no scene ${scene}`);
      assert.ok(!found.shot.duel,`${scene}: a picture would hide the duel`);
      assert.ok(!found.shot.introduction,`${scene}: the introduction cards already fill the screen`);
      assert.equal(pictureOf.get(scene),id);
      return found;
    });
    run.forEach((r,i)=>{if(i){assert.equal(r.section,run[0].section,id);assert.equal(r.at,run[i-1].at+1,`${id}: scenes must follow each other`);}});
  }
});

test('a picture marked ready exists, has a natural shape and is shown',()=>{
  for(const [id,{alt,ready}] of [...Object.entries(sectionPaintings),...Object.entries(scenePaintings)]){
    assert.ok(alt.trim(),id);
    const file='public'+srcOf(id);
    assert.equal(existsSync(file),ready,ready?file+' is missing':file+' exists: set ready to true');
    if(!ready)continue;
    const png=readFileSync(file);
    assert.equal(png.toString('ascii',1,4),'PNG',id);
    const [width,height]=[png.readUInt32BE(16),png.readUInt32BE(20)];
    assert.ok(width>=1200,id+' is too small');
    assert.ok(width===3*height||width/height>1.45&&width/height<1.85,id+' must be landscape 16:9 or 3:2, as generated. Do not resize it');
    const shown=films.flatMap(f=>f.shots).some(s=>[s.moment.illustration?.src,s.art?.src].includes(srcOf(id)));
    assert.ok(shown,id+' is never shown');
    for(const s of films.flatMap(f=>f.shots))if(s.art)assert.equal(s.talk,undefined,s.step.label+': the picture would hide the caption');
  }
});

test('a picture never hides its caption',()=>{
  // Captions of a conversation are drawn on the map, under any picture that fills the screen.
  for(const s of films.flatMap(f=>f.shots))if(s.illustration)assert.equal(s.talk,undefined,s.moment.id+': '+s.step.label);
});
