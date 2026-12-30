import { arrangeMap } from './arrangeMap';
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAP_LOCATIONS } from '../data/locations';
import { sitePixels } from './locationIcons';
import { renderArmyCounterSvg } from './armyIcons';

test('Guandu landmarks use enlarged site symbols and armies use a soldier emblem', () => {
  assert.equal(MAP_LOCATIONS.find(loc => loc.id === 'wuchao')?.category, 'depot');
  assert.equal(MAP_LOCATIONS.find(loc => loc.id === 'guandu')?.category, 'camp');
  for (const kind of ['camp','depot','pass'] as const) assert.ok(sitePixels(kind) > sitePixels('city'));
  for (const kind of ['pass','crossing'] as const) assert.ok(sitePixels(kind) > sitePixels('camp'));
  const args = ['#F0C326','#FFE581','stationed',1,false] as const;
  assert.equal(renderArmyCounterSvg('command', ...args), renderArmyCounterSvg('infantry', ...args));
  assert.notEqual(renderArmyCounterSvg('command', ...args), renderArmyCounterSvg('supply', ...args));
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
