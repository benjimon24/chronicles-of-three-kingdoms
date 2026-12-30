import assert from 'node:assert/strict';
import test from 'node:test';
import {sidesOnMap} from '../components/MapKey';
import {translated} from '../data/reader';
import {sceneText} from '../data/storyScenes';
import {shotIndex} from '../data/yellowTurbanScenes';
import {mapFaction} from '../data/mapPalette';
import {yellowTurbanShots} from '../data/yellowTurbanScenes';
import {outlineAt} from '../geo/spread';
import {cameraFrame,locateTime} from './film';
import {filmOf,filmWithMoment} from './films';
import {atStoryStep,clashesOnMap,resolveWorldState} from './worldEngine';
import {yellowTurbanFilm as film} from './yellowTurbanFilm';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
const scene=(id:string)=>frame(shotIndex(id));

test('the film plays every scene of all twelve moments in order',()=>{
  assert.equal(film.chapter.moments.length,12);
  assert.equal(film.shots.length,90);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  film.shots.forEach((s,i)=>assert.deepEqual(locateTime(film,film.shotStart[i]+.5),{index:i,offset:.5},s.step.label));
  assert.equal(filmOf('ch01-yellow-turbans'),film);
  // Chapter 2 also has moments that start with dz-, so this one needs its own prefix.
  assert.equal(filmWithMoment('yt-dz'),film);
});

test('every scene draws its own armies, routes and duels',()=>{
  film.shots.forEach((s,i)=>{
    const world=frame(i), ids=world.activeArmies.map(a=>a.id), routes=new Set(world.activeRoutes.map(r=>r.id));
    assert.equal(new Set(ids).size,ids.length,s.step.label);
    assert.ok(ids.includes(s.step.armyId!),s.step.label);
    for(const a of world.activeArmies){
      assert.ok(a.commanderLabel.en&&a.commanderLabel.zh,s.step.label+': '+a.id+' has no name');
      if(a.routeId)assert.ok(routes.has(a.routeId),a.routeId);
    }
    for(const c of world.moment.clashes??[])for(const id of [c.attackerId!,c.defenderId!])assert.ok(ids.includes(id),id);
  });
});

test('flags and duel markers do not cover each other',()=>{
  film.shots.forEach((s,i)=>{
    const scale=512*2**cameraFrame(s,1280,650).zoom/360, world=frame(i), armies=world.activeArmies;
    const apart=(a:[number,number],b:[number,number])=>Math.hypot(a[0]-b[0],(a[1]-b[1])*1.22)*scale;
    armies.forEach((a,j)=>armies.slice(j+1).forEach(b=>
      assert.ok(apart(a.position,b.position)>=44,`${s.step.label}: ${a.id} and ${b.id} are ${apart(a.position,b.position).toFixed(0)} px apart`)));
    for(const c of world.moment.clashes??[])for(const a of armies){
      if(a.id===c.attackerId||a.id===c.defenderId)continue;
      assert.ok(apart(a.position,c.position)>=70,`${s.step.label}: ${a.id} is ${apart(a.position,c.position).toFixed(0)} px from the duel`);
    }
  });
});

test('the camera keeps every army on screen',()=>{
  const w=860,h=700,y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  for(const s of film.shots){
    const f=cameraFrame(s,w,h),scale=512*2**f.zoom;
    for(const p of s.points){
      assert.ok(Math.abs(p[0]-f.center[0])/360*scale<=w/2-40,s.step.label);
      assert.ok(Math.abs(y(p[1])-y(f.center[1]))*scale<=(h-160)/2-40,s.step.label);
    }
  }
});

test('rebels carry the turban color, on flags, roads and land',()=>{
  const world=scene('ri-1'), color=mapFaction('han','zhang-jue').color;
  for(const id of [...world.activeArmies.map(a=>a.id),...world.activeRoutes.map(r=>r.id)].filter(id=>id.startsWith('turban:')))
    assert.equal(mapFaction('contested',id).color,color,id);
  assert.ok(world.activeRoutes.length>=2&&world.activeRoutes.every(r=>r.id.startsWith('turban:')));
  for(const zone of scene('ri-3').territories)assert.equal(mapFaction(zone.factionId,zone.id).color,color,zone.id);
  assert.equal(film.figure('Zhang Jue',0).side,'turban');
});

// What is left on the map once the scene has played out.
const left=(id:string)=>{
  const zones=scene(id).territories.filter(t=>outlineAt(t.coordinates,t.change,1));
  const names=(following:boolean)=>zones.filter(t=>!!t.influence===following).map(t=>t.id.replace('turban:','')).sort();
  return {risen:names(false),following:names(true)};
};

test('Zhang Jue’s following spreads from his home to the eight provinces the records name',()=>{
  assert.deepEqual(left('zj-3').following,[]);
  assert.deepEqual(left('zj-4').following,['ji']);
  assert.deepEqual(left('zj-5').following,['ji','jing','qing','xu','yan','yang','you','yu']);
  assert.equal(left('ri-6').following.length,8);
  assert.deepEqual(left('who-liu-bei').following,[]);
});

test('the rising spreads region by region, and each region falls only where its rebels are beaten',()=>{
  const all=['dong-commandery','guangyang','nanyang','north','runan','yingchuan'];
  assert.deepEqual(left('ri-2').risen,[]);
  assert.deepEqual(left('ri-3').risen,['north','yingchuan']);
  assert.deepEqual(left('ri-answer').risen,all);
  assert.deepEqual(left('cs-5').risen,all);
  assert.deepEqual(left('cs-6').risen,['dong-commandery','guangyang','nanyang','north']);
  assert.deepEqual(left('gz-1').risen,['guangyang','nanyang','north']);
  assert.deepEqual(left('gz-5').risen,['nanyang']);
  assert.deepEqual(left('wn-6').risen,[]);
  assert.equal(scene('gz-4').locationOwners.julu!.ruler?.en,'Yellow Turbans');
  assert.equal(scene('gz-5').locationOwners.julu!.ruler?.en,'Han court');
});

test('rebel camps lie on rebel land, and the cities the court holds do not',()=>{
  const inside=([x,y]:[number,number],ring:[number,number][])=>ring.slice(1).reduce((hit,[bx,by],i)=>{
    const [ax,ay]=ring[i];
    return (ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax?!hit:hit;
  },false);
  const land=scene('ri-answer').territories.filter(t=>!t.influence).map(t=>t.coordinates[0]);
  const places:[string,[number,number],boolean][]=[
    ['Julu',[115.04,37.22],true],['Guangzong',[115.433,36.966],true],['Xiaquyang',[115.03,38.03],true],['Yangdi',[113.467,34.162],true],
    ['Xihua',[114.352,33.682],true],['Cangting',[115.75,36.12],true],['Wan',[112.535,33.002],true],['Ji',[116.39,39.9],true],
    ['Luoyang',[112.596,34.732],false],['Ye',[114.412,36.272],false],['Zhuo',[115.968,39.487],false],
  ];
  for(const [name,point,rebel] of places)assert.equal(land.some(ring=>inside(point,ring)),rebel,name);
});

test('no rebel army stands in Qing province, where the records name no rising in 184',()=>{
  for(const id of ['ri-3','ri-answer'])assert.ok(!scene(id).activeArmies.some(a=>a.id.includes('qing')),id);
});

test('no flag is pushed far from where its people really are',()=>{
  yellowTurbanShots.forEach(({shot},i)=>shot.map.forces.forEach((force,j)=>{
    const [x,y]=frame(i).activeArmies[j].position, [a,b]=force.end.coordinates;
    const km=Math.hypot((x-a)*91,(y-b)*111);
    // Two flags at one city stand on either side of it. Anything more is a wrong place.
    assert.ok(km<70,`${shot.id}: ${force.id} is ${km.toFixed(0)} km from ${force.end.place}`);
  }));
});

test('people stay on the map from one scene to the next until they are beaten or leave',()=>{
  // Killed, sent away, or only passing through.
  const gone=new Set(['ma-yuanyi','tang-zhou','feng-xu','xu-feng','zhang-bao','zhang-liang','deng-mao','zuo-feng']);
  yellowTurbanShots.forEach(({shot,momentId},i)=>{
    const before=yellowTurbanShots[i-1];
    // The last section stays inside the palace, where people come and go.
    if(!before||before.momentId!==momentId||shot.id.startsWith('su-')||film.shots[i-1].center.join()!==film.shots[i].center.join())return;
    const here=new Set(shot.map.forces.flatMap(f=>f.commanders)), killed=new Set((before.shot.kills??[]).map(k=>k.victim));
    for(const f of before.shot.map.forces)if(f.kind!=='garrison')for(const who of f.commanders)
      if(!gone.has(who)&&!killed.has(who))assert.ok(here.has(who),`${shot.id} drops ${who}`);
  });
});

test('scenes where land changes are not buried under stacked panels',()=>{
  for(const id of ['zj-4','zj-5','ri-3','ri-answer','wn-6'])assert.equal(film.shots[shotIndex(id)].talk,undefined,id);
});

test('one emperor is on the map at a time, and the key names him',()=>{
  const emperor=(id:string)=>scene(id).activeArmies.find(a=>a.id==='court')?.commanderLabel.en;
  assert.equal(emperor('zj-1'),'Emperor Ling');
  assert.equal(emperor('su-1'),'Emperor Ling');
  assert.equal(emperor('su-2'),undefined);
  assert.equal(emperor('su-3'),'Liu Bian');
  assert.ok(sidesOnMap(scene('zj-2'),false).some(s=>s.en==='The emperor'));
  assert.ok(sidesOnMap(scene('ri-3'),false).every(s=>s.en&&s.zh));
});

test('Zhang Fei and Guan Yu ride out before they strike',()=>{
  for(const id of ['pg-5','pg-6']){
    assert.equal(clashesOnMap(scene(id),false)!.length,0,id);
    assert.equal(clashesOnMap(scene(id),true)!.length,1,id);
  }
  assert.deepEqual(film.shots[shotIndex('pg-6')].duel,{winner:'Guan Yu',loser:'Cheng Yuanzhi',verb:'kills',verbZh:'斬',killed:true});
});

test('Changshe burns at night, and the fire stays on the rebel camp',()=>{
  assert.equal(film.shots[shotIndex('cs-3')].effect,'dusk');
  const fire=film.shots[shotIndex('cs-4')];
  assert.ok(fire.effect==='fire'&&fire.pinned);
});

test('every main character is introduced before their first big scene',()=>{
  const introduced=(name:string)=>film.shots.findIndex(s=>s.introduction&&s.cast.some(f=>f.name===name));
  for(const [name,first] of [
    ['Zhang Jue','zj-3'],['Liu Bei','pg-1'],['Zhang Fei','pg-2'],['Guan Yu','pg-2'],['Huangfu Song','cs-1'],['Cao Cao','cs-5'],
    ['Lu Zhi','lz-1'],['Dong Zhuo','dz-1'],['Sun Jian','wn-2'],['He Jin','su-2'],
  ]){
    const i=introduced(name);
    assert.ok(i>=0&&i<shotIndex(first)&&film.shots[i].moment===film.shots[shotIndex(first)].moment,name);
  }
});

test('every scene has a cast, both languages and a source to open',()=>{
  for(const s of film.shots){
    assert.ok(s.cast.length>=1&&s.cast.length<=2,s.step.label);
    for(const f of s.cast)assert.match(f.zh+f.roleZh,/^[\p{Script=Han}，]+$/u,f.name);
    const [title,caption]=translated(s.moment.id,s.step.order);
    assert.match(title+caption,/\p{Script=Han}/u);
    assert.ok(sceneText(s.moment.id,s.step.order)!.sources.length,s.step.label);
    assert.ok(s.caption.length<=s.seconds*15,s.step.label);
  }
});
