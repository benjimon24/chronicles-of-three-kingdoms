import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import test from 'node:test';
import {films} from '../engine/films';
import {pictureOf,scenePaintings,sectionPaintings,srcOf} from './paintings';
import {stories,storyScenes} from './storyScenes';
import type {Shot} from '../engine/film';

const storyIds=new Map(stories.flatMap(s=>s.shots).map(({shot,momentId,order})=>[momentId+'-'+order,momentId.split('-')[0]+'-'+shot.id] as const));

/** Scene ID as `paintings.ts` writes it. */
const sceneId=(shot:Shot)=>{
  const place=shot.moment.id+'-'+shot.step.order;
  return storyIds.get(place)??place;
};

test('every picture belongs to a real section and has a brief',()=>{
  for(const id of Object.keys(sectionPaintings))assert.ok(id in storyScenes,'no section '+id);
  const brief=(file:string)=>readFileSync(`docs/${file}.md`,'utf8');
  const waiting=new Set([...Object.keys(sectionPaintings),...Object.keys(scenePaintings)].map(id=>'public'+srcOf(id)));
  for(const file of ['illustrations','illustrations-quiet-scenes','illustrations-cao-cao-assassination'])
    for(const [,path] of brief(file).matchAll(/`(public\/assets\/(?:yellow-turbans|dong-zhuo|cao-cao-revenge|emperor-and-tigers|fall-of-lu-bu|sleeping-dragon)\/[\w-]+\.png)`/g))
      assert.ok(waiting.has(path),`${file}.md asks for ${path}, which the app never shows`);
  const sections=brief('illustrations'),scenes=sections+brief('illustrations-quiet-scenes');
  for(const id of Object.keys(sectionPaintings))assert.ok(sections.includes('public'+srcOf(id)),id+' has no brief');
  for(const id of Object.keys(scenePaintings))assert.ok(scenes.includes('public'+srcOf(id)),id+' has no brief');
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

test('a picture never hides its caption',()=>{
  // Captions of a conversation are drawn on the map, under any picture that fills the screen.
  for(const s of films.flatMap(f=>f.shots))if(s.illustration)assert.equal(s.talk,undefined,s.moment.id+': '+s.step.label);
});
