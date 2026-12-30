import type {TerritoryZone} from '../types/atlas';
type Ring=TerritoryZone['coordinates'][number];

// A campaign front overlays civil control. A raid does not annex a province.
function front(n:number):Ring|undefined {
  if(n<16 || n>=55)return;
  if(n<25)return [[114.42,35.51],[114.51,35.6],[114.65,35.66],[114.68,35.49],[114.5,35.42],[114.42,35.51]];
  if(n<35)return [[114.12,35.17],[114.44,35.48],[114.61,35.55],[114.45,35.19],[114.2,35.01],[114.12,35.17]];
  if(n===35)return [[113.89,35.01],[114.22,35.19],[114.45,35.27],[114.27,35.04],[114,34.95],[113.89,35.01]];
  if(n<40)return [[113.88,35.02],[114.18,35.15],[114.16,34.8],[114.06,34.68],[113.93,34.83],[113.88,35.02]];
  return [[113.88,35.02],[114.18,35.17],[114.45,35.36],[114.39,35.03],[114.1,34.68],[113.96,34.71],[113.88,35.02]];
}
export function guanduBorders(zones:TerritoryZone[],n:number):TerritoryZone[]{
  const area=front(n);
  return zones.flatMap((z):TerritoryZone[]=>{
    const ring=z.coordinates[0];
    if(z.id==='guandu-contested')return area?[{...z,coordinates:[area],note:'Active fighting and contested approaches.'}]:[];
    if(n<5 && z.id==='north-yuan')return [{...z,name:{en:'Yuan Shao',zh:'袁紹'},note:'Before the defeat of Gongsun Zan.',coordinates:[[...ring.slice(0,2),[111.2,38.05],[114.4,38.2],[117.9,38.05],...ring.slice(9)]]}];
    if(z.id!=='cao-central-200')return [z];
    const west=ring.findIndex(([x])=>x===116.2);
    const south=ring.findIndex(([x])=>x===115.6);
    if(n<5)return [{...z,subFaction:{en:'Cao Cao',zh:'曹操'},coordinates:[[...ring.slice(0,west+1),[116,33.4],...ring.slice(south)]],note:'Cao Cao’s base before the conquest of Xu Province.'}];
    if(n<10||n>=13)return [z];
    const notch:Ring=[[116.56,34.6],[117.16,33.92],[118.4,33.94],[119.4,35.4]];
    return [{...z,coordinates:[[...ring.slice(0,west+1),...notch,...ring.slice(west+3)]]},
      {id:'liu-xu',subFaction:{en:'Liu Bei',zh:'劉備'},name:{en:'Liu Bei',zh:'劉備'},certainty:'uncertain',factionId:'shu',note:'Liu Bei’s foothold in Xu Province.',coordinates:[[ring[west],...notch,ring[west+1],ring[west]]]}];
  });
}
