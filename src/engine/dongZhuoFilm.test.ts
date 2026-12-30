import assert from 'node:assert/strict';
import test from 'node:test';
import {shotIndex} from '../data/dongZhuoScenes';
import {sceneText} from '../data/storyScenes';
import {mapFaction} from '../data/mapPalette';
import {translated} from '../data/reader';
import {cameraFrame,locateTime,travel} from './film';
import {dongZhuoFilm as film} from './dongZhuoFilm';
import {filmOf,filmWithMoment} from './films';
import {guanduFilm} from './guanduFilm';
import {atStoryStep,beforeContact,clashesOnMap,resolveWorldState} from './worldEngine';

const frame=(i:number)=>atStoryStep(resolveWorldState(film.chapter.id,film.shots[i].moment.id),film.shots[i].step.order);
// Scenes are named as in the dossier, so an introduction added before one does not move it.
const at=(moment:string,scene:number)=>shotIndex(moment.replace('dz-','')+'-'+scene);

test('the film plays every scene of all seventeen moments in order',()=>{
  assert.equal(film.chapter.moments.length,17);
  assert.deepEqual(film.shots.map(s=>s.step),film.chapter.moments.flatMap(m=>m.steps));
  assert.equal(film.shots.length,109);
  assert.equal(film.shots.filter(s=>s.intro).length,17);
  film.shots.forEach((s,i)=>assert.deepEqual(locateTime(film,film.shotStart[i]+.5),{index:i,offset:.5},s.step.label));
  assert.equal(film.shotStart.at(-1)!+film.shots.at(-1)!.seconds,film.runtime);
});

test('each moment belongs to one film',()=>{
  assert.equal(filmOf('ch02-dong-zhuo'),film);
  assert.equal(filmWithMoment('dz-ww'),film);
  assert.equal(filmWithMoment('guandu-m2'),guanduFilm);
  assert.equal(filmOf('ch06-yi-province'),undefined);
});

test('every scene draws its own armies, routes and duels',()=>{
  film.shots.forEach((s,i)=>{
    const world=frame(i), ids=world.activeArmies.map(a=>a.id), routes=new Set(world.activeRoutes.map(r=>r.id));
    assert.equal(new Set(ids).size,ids.length,s.step.label);
    assert.ok(ids.includes(s.step.armyId!),s.step.label);
    for(const a of world.activeArmies)if(a.routeId)assert.ok(routes.has(a.routeId),a.routeId);
    const engaged=(world.moment.clashes??[]).flatMap(c=>[c.attackerId!,c.defenderId!]);
    assert.equal(new Set(engaged).size,engaged.length,'one army in two duels: '+s.step.label);
    for(const id of engaged)assert.ok(ids.includes(id),id);
  });
});

test('captions stack only in runs where nothing moves on the map',()=>{
  for(const f of [film,guanduFilm]){
    assert.ok(f.shots.some(s=>s.talk!==undefined));
    f.shots.forEach((s,i)=>{
      if(s.talk===undefined)return;
      assert.ok(!s.step.routeId&&!s.step.clashId&&!s.duel&&!s.introduction,s.step.label);
      const run=f.shots.filter(o=>o.talk===s.talk);
      assert.ok(run.length>1&&run.every(o=>o.moment===s.moment),s.step.label);
      assert.deepEqual(run,f.shots.slice(s.talk,s.talk+run.length));
      assert.ok(i>=s.talk);
    });
  }
});

test('lifting a talking scene keeps its places below the top edge',()=>{
  const w=1280,h=650,y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  for(const s of [...film.shots,...guanduFilm.shots].filter(s=>s.talk!==undefined)){
    const f=cameraFrame(s,w,h),scale=512*2**f.zoom;
    const top=Math.min(...s.points.map(p=>h/2+f.offset[1]-(y(p[1])-y(f.center[1]))*scale));
    assert.ok(top>=60,s.step.label+': '+top.toFixed(0)+' px from the top');
  }
});

test('flags do not cover each other once everyone has arrived',()=>{
  film.shots.forEach((s,i)=>{
    const scale=512*2**cameraFrame(s,1280,650).zoom/360, armies=frame(i).activeArmies;
    armies.forEach((a,j)=>armies.slice(j+1).forEach(b=>{
      const apart=Math.hypot(a.position[0]-b.position[0],(a.position[1]-b.position[1])*1.22)*scale;
      assert.ok(apart>=44,s.step.label+': '+a.id+' and '+b.id+' are '+apart.toFixed(0)+' px apart');
    }));
  });
});

test('the camera keeps every army on screen',()=>{
  for(const s of film.shots){
    const w=860,h=700,f=cameraFrame(s,w,h),scale=512*2**f.zoom;
    const y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
    for(const p of s.points){
      assert.ok(Math.abs(p[0]-f.center[0])/360*scale<=w/2-40,s.step.label);
      assert.ok(Math.abs(y(p[1])-y(f.center[1]))*scale<=(h-160)/2-40,s.step.label);
    }
  }
});

test('the camera moves only when the story goes somewhere',()=>{
  const view=(i:number)=>{const {center,zoom}=cameraFrame(film.shots[i],1280,650);return [...center,zoom].join()};
  for(const [first,last] of [[at('dz-px',1),at('dz-lb',5)],[at('dz-ww',1),at('dz-hl',6)],[at('dz-sl',1),at('dz-sl',5)],[at('dz-kd',1),at('dz-kd',4)]])
    for(let i=first;i<last;i++)assert.equal(view(i),view(i+1),film.shots[i+1].step.label);
  const changes=film.shots.filter((_,i)=>i&&view(i)!==view(i-1)).length;
  assert.ok(changes<=36,changes+' camera moves');
  // Armies wait for a long camera move to finish.
  for(const s of film.shots)if(s.settle)assert.equal(travel(s,s.settle),0,s.step.label);
});

test('Dong Zhuo marches from Hedong to Luoyang by road, without a gap',()=>{
  const route=(i:number)=>frame(i).activeRoutes.find(r=>r.id.endsWith('r-dong-zhuo'))!.waypoints;
  const camp=shotIndex('who-dong-zhuo'), summons=at('dz-hj',2), arrival=at('dz-hj',5);
  const position=(i:number)=>frame(i).activeArmies.find(a=>a.id==='dong:dong-zhuo')!.position;
  assert.deepEqual(film.shots[camp].points,film.shots[summons].points);
  assert.deepEqual(route(summons)[0],position(camp));
  assert.deepEqual(route(arrival)[0],position(summons));
  for(const i of [summons,arrival])assert.ok(route(i).length>=8,'the road has bends');
  for(const name of ['Hedong','Mianchi'])assert.ok(film.shots[camp].places!.some(p=>p.name.en===name),name);
});

test('Guan Yu rides out before he meets Hua Xiong, and Hua Xiong is beaten only after that',()=>{
  const ride=at('dz-ww',4), back=at('dz-ww',5);
  assert.equal(clashesOnMap(frame(ride),false)!.length,0);
  assert.equal(clashesOnMap(frame(ride),true)!.length,1);
  assert.deepEqual(film.shots[ride].duel,{winner:'Guan Yu',loser:'Hua Xiong',verb:'kills',verbZh:'斬',killed:true});
  const huaXiong=(i:number,arrived:boolean)=>beforeContact(frame(i),arrived).find(a=>a.id==='dong:hua-xiong')?.status;
  assert.equal(huaXiong(ride,false),'holding');
  assert.equal(huaXiong(ride,true),'routed');
  // The next shot follows Guan Yu back to camp with the head. Nobody dies in it.
  assert.equal(huaXiong(back,true),undefined);
  assert.equal(film.shots[back].duel,undefined);
});

test('nobody is hidden behind the duel marker',()=>{
  film.shots.forEach((s,i)=>{
    const scale=512*2**cameraFrame(s,1280,650).zoom/360, world=frame(i);
    for(const c of world.moment.clashes??[])for(const a of world.activeArmies){
      if(a.id===c.attackerId||a.id===c.defenderId)continue;
      const apart=Math.hypot(a.position[0]-c.position[0],(a.position[1]-c.position[1])*1.22)*scale;
      assert.ok(apart>=70,s.step.label+': '+a.id+' is '+apart.toFixed(0)+' px from the duel');
    }
  });
});

test('Cao Hong carries Cao Cao across the river while Xu Rong is left on the near bank',()=>{
  // West of the Bian where it crosses their path, or east of it.
  const bank=(n:number,id:string)=>{
    const [x,y]=frame(at('dz-ch',n)).activeArmies.find(a=>a.id.endsWith(id))!.position;
    return Math.sign((x-113.62)*(35.016-34.83)+(y-35.016)*(113.86-113.62));
  };
  assert.equal(bank(3,'cao-cao'),-1);
  assert.equal(bank(4,'cao-cao'),1);
  assert.equal(bank(4,'xu-rong'),-1);
  assert.equal(bank(5,'xu-rong'),1);
});

test('the city burns, not the tombs Lu Bu is robbing',()=>{
  assert.deepEqual(film.shots[at('dz-bl',4)].effectAt,[112.596,34.732]);
  assert.ok(film.shots[at('dz-bl',4)].pinned);
});

test('whoever flees a duel is shown on the side they run to',()=>{
  const x=(m:string,n:number,id:string)=>frame(at(m,n)).activeArmies.find(a=>a.id.endsWith(id))!.position[0];
  for(const n of [2,3])assert.ok(x('dz-hl',n,'gongsun-zan')>x('dz-hl',n,'lu-bu'),'Gongsun Zan runs east, away from Lu Bu');
  assert.ok(x('dz-hl',3,'gongsun-zan')>x('dz-hl',3,'brothers'),'and reaches safety behind the brothers');
  assert.ok(x('dz-sj',4,'sun-jian')>x('dz-sj',4,'hua-xiong'),'Sun Jian escapes east, away from Hua Xiong');
});

test('the brothers chase Lu Bu back to Dong Zhuo, and nobody overtakes him',()=>{
  const armies=frame(at('dz-hl',6)).activeArmies, x=(id:string)=>armies.find(a=>a.id===id)!.position[0];
  assert.ok(x('dong:dong-zhuo')<x('dong:lu-bu'));
  for(const id of ['guan-yu','zhang-fei','brothers'])assert.ok(x('dong:lu-bu')<x(id),id);
});

test('people change sides and titles when the story says so',()=>{
  const lead=(m:string,n:number)=>film.shots[at(m,n)].cast[0];
  assert.notEqual(lead('dz-lb',4).side,'dong');
  assert.equal(lead('dz-lb',5).side,'dong');
  assert.equal(film.figure('Liu Xie',at('dz-ys',3)).side,'lord');
  assert.equal(film.figure('Liu Xie',at('dz-ys',4)).side,'court');
  assert.equal(lead('dz-kd',7).side,'lord');
});

test('Luoyang changes hands only when it is taken',()=>{
  const owner=(m:string,n:number)=>frame(at(m,n)).locationOwners.luoyang!;
  assert.equal(owner('dz-hj',5).ruler?.en,'Han court');
  assert.equal(owner('dz-sl',4).ruler?.en,'Dong Zhuo');
  assert.equal(owner('dz-sl',5).factionId,'contested');
});

test('the lords’ land is yellow, and meets Dong Zhuo’s outside Hulao Pass',()=>{
  const inside=([x,y]:readonly number[],ring:readonly (readonly number[])[])=>ring.slice(1).reduce((r,[bx,by],i)=>{
    const [ax,ay]=ring[i];
    return ay>y!==by>y&&x<(bx-ax)*(y-ay)/(by-ay)+ax?!r:r;
  },false);
  const holder=(m:string,n:number,p:[number,number])=>frame(at(m,n)).territories
    .filter(t=>inside(p,t.coordinates[0])).map(t=>mapFaction(t.factionId,t.id).banner).join();
  const hulao:[number,number]=[113.191,34.852], camp:[number,number]=[113.38,34.862], luoyang:[number,number]=[112.596,34.732];
  assert.equal(holder('dz-lu',8,camp),'');
  for(const p of [camp,[112.75,34.9],[112.53,33],[112.902,33.737],[114.066,35.139],[114.412,36.272]] as [number,number][])
    assert.equal(holder('dz-ld',1,p),'yuan',p.join());
  assert.equal(holder('dz-hl',1,hulao),'dong');
  assert.equal(holder('dz-hl',1,luoyang),'dong');
  // Sun Jian takes Luoyang, and Dong Zhuo's line falls back to Mianchi.
  assert.equal(holder('dz-sl',4,luoyang),'dong');
  assert.equal(holder('dz-sl',5,luoyang),'');
  assert.equal(holder('dz-sl',5,[111.713,34.766]),'dong');
  // The lords have turned on each other by the time Sun Jian attacks Liu Biao.
  assert.equal(holder('dz-js',4,camp),'');
});

test('Chang’an falls to Dong Zhuo’s generals only when they storm it',()=>{
  const ruler=(m:string,n:number)=>frame(at(m,n)).locationOwners.changan!.ruler?.en;
  assert.equal(ruler('dz-kd',7),'Dong Zhuo');
  assert.equal(ruler('dz-wy',3),'Han court');
  assert.equal(ruler('dz-wy',4),'Li Jue & Guo Si');
  assert.match(film.shots[at('dz-wy',10)].caption,/Li Jue cuts him down/);
});

test('every main character is introduced before their first big scene',()=>{
  const introduced=(name:string)=>film.shots.findIndex(s=>s.introduction&&s.cast.some(f=>f.name===name));
  for(const [name,moment,scene] of [
    ['He Jin','dz-hj',1],['Dong Zhuo','dz-hj',2],['Lu Bu','dz-lb',2],['Yuan Shao','dz-ys',2],['Cao Cao','dz-kn',1],
    ['Sun Jian','dz-sj',1],['Guan Yu','dz-ww',2],['Zhang Fei','dz-ww',2],['Liu Bei','dz-ww',2],['Diaochan','dz-dc',2],
  ] as const){
    const i=introduced(name);
    assert.ok(i>=0&&i<at(moment,scene)&&film.shots[i].moment.id===moment,name);
  }
});

test('every scene has a cast, both languages and a source to open',()=>{
  for(const [i,s] of film.shots.entries()){
    assert.ok(s.cast.length>=1&&s.cast.length<=(s.introduction?3:2),s.step.label);
    for(const f of s.cast)assert.match(f.zh+f.roleZh,/^[\p{Script=Han}，]+$/u,f.name);
    const [title,caption]=translated(s.moment.id,s.step.order);
    assert.match(title+caption,/\p{Script=Han}/u);
    assert.ok(sceneText(s.moment.id,s.step.order)!.sources.length,s.step.label);
    assert.ok(s.caption.length<=s.seconds*15,s.step.label);
    assert.ok(i>=0);
  }
});
