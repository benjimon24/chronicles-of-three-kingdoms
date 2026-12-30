import test from 'node:test';
import assert from 'node:assert/strict';
import {countySeats,groundBounds,guanduTerrain,inside,marshes} from './geo/guanduTerrain';
import {places} from './guanduScenes';
import {duelFrame,duels,DUEL_SECONDS} from './duels';
import {castOf} from './filmCast';
import {cameraFrame,shots,travel} from '../engine/guanduFilm';
import {duelEnd} from '../engine/film';
import {atStoryStep,resolveWorldState} from '../engine/worldEngine';
import {sidesOnMap} from '../components/MapKey';
import {orderLabel} from '../engine/battlefield';

const frame=(n:number)=>atStoryStep(resolveWorldState('ch04-guandu',shots[n].moment.id),shots[n].step.order);
const km=(a:readonly number[],b:readonly number[])=>Math.hypot((a[0]-b[0])*91,(a[1]-b[1])*111);

test('the marshes lie where the Water Classic puts them',()=>{
  const [wuchao,putian]=marshes;
  const suanzao=countySeats.find(s=>s.zh==='酸棗')!.at;
  assert.ok(wuchao.ring.every(([x,y])=>x>suanzao[0]&&y<suanzao[1]),'southeast of Suanzao');
  assert.ok(Math.min(...wuchao.ring.map(p=>km(p,places.Wuchao)))<4,'beside the depot');
  assert.ok(putian.ring.every(([x])=>x<places.Guandu[0]),'west of Guandu');
  assert.ok(Math.min(...putian.ring.map(p=>km(p,places.Guandu)))<5,'reaching east to Guandu');
  const xs=putian.ring.map(p=>p[0]),ys=putian.ring.map(p=>p[1]);
  const wide=(Math.max(...xs)-Math.min(...xs))*91,tall=(Math.max(...ys)-Math.min(...ys))*111;
  assert.ok(wide>14&&wide<20&&tall>7&&tall<13,'about forty by twenty li');
  for(const p of [places.Wuchao,places.Guandu,places['Outside Wuchao'],places['Northern camp']])
    assert.ok(!marshes.some(m=>inside(p,m.ring)),'no army stands in a marsh');
});
test('siege works appear only while they stand, and nothing is scattered for decoration',()=>{
  const at=(kind:string,beat:number)=>guanduTerrain.features.filter(f=>f.properties.kind===kind&&f.properties.from<=beat&&beat<f.properties.to).length;
  for(const [kind,first,last] of [['rampart',37,54],['tunnel',38,54],['trench',38,55]] as const){
    assert.equal(at(kind,first-1),0);assert.ok(at(kind,first)&&at(kind,last));assert.equal(at(kind,last+1),0);
  }
  assert.equal(at('dune',34),0);assert.equal(at('dune',35),1);
  assert.ok(guanduTerrain.features.every(f=>f.geometry.type!=='Point'),'no point symbols');
});
test('the painted ground covers every close view',()=>{
  const [[west,north],,[east,south]]=groundBounds;
  shots.forEach((s,i)=>{
    const f=cameraFrame(s,1280,650);
    if(s.illustration||f.zoom<9)return;
    const [x,y]=f.center as [number,number],w=1280*360/(512*2**f.zoom)/2,h=w*650/1280*.82;
    assert.ok(x-w>west&&x+w<east&&y-h>south&&y+h<north,i+' '+s.step.label);
  });
});
test('each victory panel names people in the shot and follows the blow',()=>{
  for(const [key,duel] of Object.entries(duels)){
    const shot=shots[+key],world=frame(+key);
    assert.equal(shot.duel,duel);
    assert.ok(shot.caption.includes(duel!.winner)&&shot.caption.includes(duel!.loser),shot.caption);
    assert.ok(castOf(+key).some(f=>f.name===duel!.winner||f.name===duel!.loser));
    const end=duelEnd(shot),contact=end-DUEL_SECONDS;
    assert.equal(duelFrame(contact-.05,end).winner,0,'nothing before contact');
    if(duel!.first)assert.equal(travel(shot,end),0,'nobody leaves before the blow');
    else if(shot.step.routeId)assert.equal(travel(shot,contact),1);
    assert.ok(duelFrame(contact+1.5,end).loser>.99);
    assert.ok(duelFrame(end,end).winner<.01,'gone before the next shot');
    const loser=world.activeArmies.find(a=>a.commanderLabel.en===duel!.loser);
    if(duel!.killed)assert.equal(loser?.status,'routed');
  }
});
test('Guan Yu’s promise is told after both duels, just before he leaves',()=>{
  const told=shots.findIndex(s=>/go back to Liu Bei/.test(s.caption));
  assert.equal(told,31);
  for(let n=20;n<=29;n++)assert.doesNotMatch(shots[n].caption,/repay|promise|go back/);
});
test('the map key gives every side its own color, and the emperor is not an army',()=>{
  for(const n of shots.keys()){
    const sides=sidesOnMap(frame(n),true);
    assert.equal(new Set(sides.map(s=>s.color)).size,sides.length);
    assert.ok(sides.every(s=>s.en&&s.zh));
  }
  assert.deepEqual(sidesOnMap(frame(3),false).map(s=>s.en),['Emperor Xian','Yuan Shao','Cao Cao']);
  assert.deepEqual(sidesOnMap(frame(10),false).map(s=>s.en),['Emperor Xian','Yuan Shao','Cao Cao','Liu Bei']);
  for(const n of [0,3,6,11,59]){
    const emperor=frame(n).activeArmies.find(a=>a.id==='court')!;
    assert.equal(orderLabel(emperor),'Court');
  }
});
test('the Baima carts leave with Cao Cao and never pass through the pursuit',()=>{
  const at=(n:number,id:string)=>frame(n).activeArmies.find(a=>a.id===id);
  assert.ok(at(25,'gm2b-carts')?.routeId,'they set out in the same shot as Cao Cao');
  for(let n=26;n<=29;n++){
    const carts=at(n,'gm2b-carts')!;
    assert.equal(carts.routeId,undefined);
    assert.deepEqual(carts.position,at(25,'gm2b-carts')!.position);
    assert.ok(km(carts.position,places['Southern slope'])<km(at(n,'gm1-yuan-main')!.position,places['Southern slope']),'closer to Cao Cao than Yuan Shao is');
  }
  assert.ok(km(at(28,'gm2b-wen-chou')!.position,at(28,'gm2b-carts')!.position)<km(at(27,'gm2b-wen-chou')!.position,at(27,'gm2b-carts')!.position),'Wen Chou closes in');
});
test('the troops sent to answer the feint stay opposite Yanjin during the pursuit',()=>{
  for(let n=25;n<=29;n++)assert.equal(frame(n).activeArmies.find(a=>a.id==='gm2-reserves')?.post,'North bank');
});
