import assert from 'node:assert/strict';
import test from 'node:test';
import {guandu, runtime, shots, shotStart, locateTime, travel, cameraFrame} from './guanduFilm';
import {resolveWorldState} from './worldEngine';
import {places} from '../data/guanduScenes';
import {castOf} from '../data/filmCast';
import {spokenText,speechRate} from './narration';

test('Guandu film covers all 60 beats exactly once, in narrative order', () => {
  assert.equal(shots.length,60);
  assert.deepEqual(shots.map(s=>s.step), guandu.moments.flatMap(m=>m.steps));
  assert.equal(new Set(shots.map(s=>s.caption)).size,60);
  assert.equal(runtime,445);
  let t = 0;
  shots.forEach((s,i) => {
    assert.equal(shotStart[i],t);
    assert.ok(s.seconds >= 4 && s.seconds <= 9);
    t += s.seconds;
  });
});

test('shot targets are in bounds and the highlighted route is present', () => {
  for (const s of shots) {
    const world = resolveWorldState(guandu.id,s.moment.id,false);
    assert.ok(s.zoom >= 3.4 && s.zoom <= 11.2);
    assert.ok(s.center[0] > 110 && s.center[0] < 119 && s.center[1] > 32 && s.center[1] < 40);
    if (s.step.routeId) assert.ok(world.activeRoutes.some(r=>r.id === s.step.routeId), s.step.routeId);
    assert.equal(world.moment.steps?.length,5);
  }
});

test('the story distinguishes the two sides at Baima and the later reunion',()=>{
  const atBaima=resolveWorldState(guandu.id,'guandu-m2',false);
  const atGuandu=resolveWorldState(guandu.id,'guandu-m3',false);
  assert.equal(atBaima.characterStates['guan-yu'].factionId,'wei');
  assert.equal(atBaima.characterStates['liu-bei'].factionId,'han');
  assert.equal(atGuandu.characterStates['guan-yu'].factionId,atGuandu.characterStates['liu-bei'].factionId);
  assert.match(atGuandu.characterStates['guan-yu'].subFactionLabel!,/Liu Bei/);
  assert.match(shots[26].caption,/Liu Bei/);
  assert.match(shots[34].caption,/Guan Yu.*Liu Bei/);
});

test('timed story keeps editorial map notes out of the script',()=>{
  for(const shot of shots){
    assert.doesNotMatch(shot.caption+' '+shot.step.text,/approximate|schematic|route shown|map shows|reconstruction/i);
    assert.ok(shot.caption.length<=shot.seconds*15,shot.step.label);
  }
});

test('each moment opens once, and travel leaves time to see the destination',()=>{
  assert.equal(shots.filter(s=>s.intro).length,12);
  for(const [i,s] of shots.entries()){
    assert.equal(!!s.intro,s.step.order===1);
    assert.deepEqual(locateTime(shotStart[i]),{index:i,offset:0});
    assert.deepEqual(locateTime(shotStart[i]+1.5),{index:i,offset:1.5});
    if(s.step.routeId){
      assert.ok(!s.illustration);
      assert.equal(travel(s,s.intro),0);
      assert.equal(travel(s,s.seconds-1),1);
      assert.ok(travel(s,s.seconds*.55)>0 && travel(s,s.seconds*.55)<1);
    }
  }
  assert.equal(locateTime(runtime).index,shots.length-1);
});
test('cinema frames fit active routes and both battlefronts above subtitles',()=>{
  assert.ok(shots[52].points.some(p=>p[1]>=places.Wuchao[1]));
  assert.ok(shots[52].points.some(p=>p[1]===34.72));
  for(const [w,h] of [[1280,600],[390,655],[780,300]]){
    for(const s of shots){
      const {zoom,center,offset}=cameraFrame(s,w,h);
      const scale=512*2**zoom/360;
      for(const p of s.points){
        const dy=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI;
        assert.ok(Math.abs(p[0]-center[0])*scale<=w/2-40,s.step.label);
        assert.ok(Math.abs(dy(p[1])-dy(center[1]))*scale<=h/2+offset[1]-35,s.step.label);
      }
    }
  }
});

test('each shot shows one or two people, and the leading one is named in its caption',()=>{
  for(const [i,shot] of shots.entries()){
    const cast=castOf(i);
    assert.ok(cast.length===1||cast.length===2);
    assert.ok(shot.caption.includes(cast[0].name),shot.step.label+': '+cast[0].name);
    for(const f of cast)for(const text of [f.role,f.zh,f.roleZh])assert.ok(text,f.name);
  }
});
test('captions name their subject before using a pronoun, and narration keeps up with the film',()=>{
  const names=new RegExp(shots.flatMap((_,i)=>castOf(i).map(f=>f.name)).join('|'));
  for(const shot of shots){
    const name=shot.caption.search(names);
    const pronoun=shot.caption.search(/\b(he|him|his)\b/i);
    assert.ok(pronoun<0||name>=0&&name<pronoun,shot.caption);
    assert.ok(speechRate(shot.caption,false,shot.seconds)<1.35,shot.caption);
    assert.doesNotMatch(spokenText(shot.caption),/\b(Cao|Xu|Xun|Guan|Zhang|Qiong)\b/);
  }
});
