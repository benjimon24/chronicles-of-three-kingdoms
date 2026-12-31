import { arrangeMap } from './arrangeMap';
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAP_LOCATIONS } from '../data/locations';
import { companyOf, leaderOf, renderArmyIcon } from './armyIcons';

test('Guandu landmarks keep their symbols',()=>{
  assert.equal(MAP_LOCATIONS.find(loc => loc.id === 'wuchao')?.category, 'depot');
  assert.equal(MAP_LOCATIONS.find(loc => loc.id === 'guandu')?.category, 'camp');
});

test('an army shows its leader’s face, his name seal, or an emblem when it has no named leader',()=>{
  const icon=(en:string,zh:string)=>renderArmyIcon({leader:leaderOf({en,zh}),kind:'infantry',color:'#2361B2',borderColor:'#60A5FA',status:'marching'});
  assert.match(icon('Cao Cao','曹操'),/army-portrait.*cao-cao\.png/);
  assert.equal(icon('Liu Bei, Guan Yu & Zhang Fei','劉備、關羽、張飛'),icon('Liu Bei','劉備'));
  assert.match(icon('Taishi Ci','太史慈'),/army-portrait.*taishi-ci/);
  assert.match(icon('Unpainted Officer','某將'),/army-seal.*某將/);
  for(const [en,zh] of [['Yellow Turbans','黃巾軍'],['Cheng Yu’s riders','程昱騎兵'],['Relief cavalry','援騎'],['The people of Xu','徐州百姓'],['Wei Retreat','曹軍殘部']])
    assert.match(icon(en,zh),/army-banner/,en);
  // A retreating army's frame turns dark, so a yellow banner's dark lettering has to turn light.
  const yellow=(status:'marching'|'retreating')=>renderArmyIcon({leader:{en:'Gongsun Zan',zh:'公孫瓚'},kind:'cavalry',color:'#F0C326',borderColor:'#FFE581',status}).match(/--ink:([^;"]+)/)![1];
  assert.notEqual(yellow('retreating'),yellow('marching'));
  const mixed=renderArmyIcon({company:[{en:'Cao Cao',zh:'曹操'},{en:'Unpainted Officer',zh:'某將'}],
    kind:'navy',color:'#2361B2',borderColor:'#60A5FA',status:'sailing'});
  assert.match(mixed,/army-portrait.*cao-cao\.png.*army-seal.*某將/);
  assert.doesNotMatch(mixed,/army-banner/);
  assert.deepEqual(leaderOf({en:'Cao Ren (Wei)',zh:'曹仁'}),{en:'Cao Ren',zh:'曹仁'});
  assert.deepEqual(leaderOf({en:'Lu Bu †',zh:'呂布'}),{en:'Lu Bu',zh:'呂布'});
});

test('leaders who travel together share one frame, three faces at most',()=>{
  const names=(en:string,zh:string)=>companyOf({en,zh}).map(p=>p.zh);
  assert.deepEqual(names('Liu Bei, Guan Yu & Zhang Fei','劉備、關羽、張飛'),['劉備','關羽','張飛']);
  assert.deepEqual(names('Lu Bu, Chen Gong, Gao Shun & Zhang Liao','呂布、陳宮、高順、張遼'),['呂布','陳宮','高順']);
  assert.deepEqual(names('Taishi Ci & Taishi Ci’s mother','太史慈、太史慈之母'),['太史慈']);
  const icon=(en:string,zh:string)=>renderArmyIcon({leader:leaderOf({en,zh}),company:companyOf({en,zh}),kind:'infantry',color:'#2361B2',borderColor:'#60A5FA',status:'marching'});
  const three=icon('Liu Bei, Guan Yu & Zhang Fei','劉備、關羽、張飛');
  assert.match(three,/data-faces="3"/);
  assert.equal(three.match(/army-portrait|army-seal/g)!.length,3);
  assert.doesNotMatch(icon('Liu Bei','劉備'),/data-faces/);
});

test('a location never pushes an army off its coordinate and its name clears the troop marker',()=>{
  const root={clientWidth:500,clientHeight:400,getBoundingClientRect:()=>({left:0,top:0})};
  const map={getContainer:()=>({...root,dataset:{}}),getZoom:()=>8,project:()=>({x:250,y:200})};
  const makeMarker=(site:boolean)=>{
    const el={style:{translate:'',visibility:''},dataset:site?{site:'baima',symbolSize:'48'}:{},
      offsetWidth:site?98:52,offsetHeight:site?20:36,querySelector:()=>null};
    return {getElement:()=>el,getLngLat:()=>[114.54,35.58]};
  };
  const army=makeMarker(false),site=makeMarker(true);
  arrangeMap(...([map,[army],[site]] as unknown as Parameters<typeof arrangeMap>));
  assert.equal(army.getElement().style.translate,'');
  assert.equal(site.getElement().style.visibility,'');
  assert.notEqual(site.getElement().style.translate,'0px 0px');
});

test('zoom holds a site name below its icon when space opens above it', () => {
  const root = {clientWidth:500, clientHeight:400, dataset:{}, getBoundingClientRect:()=>({left:0,top:0})};
  let y = 30, zooming = false;
  const map = {getContainer:()=>root, getZoom:()=>8, isZooming:()=>zooming, project:()=>({x:250,y})};
  const site = () => {
    const el = {style:{translate:'',visibility:''},dataset:{site:'baima',symbolSize:'48'},
      offsetWidth:98,offsetHeight:20,querySelector:()=>null};
    return {getElement:()=>el,getLngLat:()=>[114.54,35.58]};
  };
  const layout = (marker:ReturnType<typeof site>) => {
    arrangeMap(...([map,[],[marker]] as unknown as Parameters<typeof arrangeMap>));
    return marker.getElement().style;
  };
  const marker = site();
  const start = layout(marker).translate;
  assert.ok(parseFloat(start.split(' ')[1]) > 0);
  zooming = true;
  y = 200;
  assert.equal(layout(marker).translate,start);
  y = 380;
  assert.equal(layout(marker).visibility,'hidden');
  zooming = false;
  y = 200;
  assert.equal(layout(site()).translate,start);
});

test('overlapping allies share a counter without leaving their route or absorbing opponents', () => {
  const root = {clientWidth:500,clientHeight:400,dataset:{},getBoundingClientRect:()=>({left:0,top:0})};
  const map = {getContainer:()=>root,getZoom:()=>8,project:(p:unknown)=>p};
  const make = (commander:string,side:string) => {
    const dataset:Record<string,string>={commander,armyId:commander,side};
    const point={x:250,y:154};
    const el={dataset,style:{translate:'',visibility:''},offsetWidth:48,offsetHeight:32,querySelector:()=>null};
    return {getElement:()=>el,getLngLat:()=>point};
  };
  const [a,b,c]=[make('A','wei'),make('B','wei'),make('C','han')];
  const layout=()=>arrangeMap(...([map,[a,b,c],[]] as unknown as Parameters<typeof arrangeMap>));
  layout();
  assert.equal(a.getElement().dataset.stackCount,'2');
  assert.equal(a.getElement().dataset.stackNames,'A · B');
  assert.equal(b.getElement().dataset.stacked,'yes');
  assert.equal(c.getElement().dataset.stacked,undefined);
  for(let x=251;x<=320;x++){
    b.getLngLat().x=x;
    layout();
    for(const unit of [a,b,c]) assert.equal(unit.getElement().style.translate,'');
  }
  assert.equal(a.getElement().dataset.stackCount,undefined);
  assert.equal(b.getElement().dataset.stacked,undefined);
});
test('a stack has one visible roster and restores separate labels on departure', () => {
  const root={clientWidth:600,clientHeight:400,dataset:{},getBoundingClientRect:()=>({left:0,top:0})};
  const map={getContainer:()=>root,getZoom:()=>8,project:(p:unknown)=>p};
  const make=(commander:string)=>{
    const roster={
      ownerDocument:{createElement:()=>({dataset:{}})},
      buttons:[] as {textContent:string;dataset:{member:string}}[],
      replaceChildren(...buttons:typeof this.buttons){this.buttons=buttons;}
    };
    const label={style:{visibility:'',translate:''},offsetWidth:140,offsetHeight:22,querySelector:()=>roster};
    const point={x:300,y:200};
    const el={dataset:{commander,armyId:commander,side:'han'},offsetWidth:48,offsetHeight:32,
      style:{visibility:''},querySelector:(s:string)=>s==='[data-map-label]'?label:null};
    return {getElement:()=>el,getLngLat:()=>point,label,roster};
  };
  const a=make('Xu You'), b=make('Yuan Shao');
  const layout=()=>arrangeMap(...([map,[a,b],[]] as unknown as Parameters<typeof arrangeMap>));
  layout();
  assert.deepEqual(a.roster.buttons.map(b=>b.dataset.member),['Xu You','Yuan Shao']);
  assert.deepEqual(a.roster.buttons.map(b=>b.textContent),['Xu You','Yuan Shao']);
  assert.equal(a.label.style.visibility,'');
  assert.equal(b.label.style.visibility,'hidden');
  b.getLngLat().x=490;
  layout();
  assert.equal(b.label.style.visibility,'');
  assert.ok(!('stackCount' in a.getElement().dataset));
});
