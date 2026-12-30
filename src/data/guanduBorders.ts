import type {TerritoryZone} from '../types/atlas';
type Ring=TerritoryZone['coordinates'][number];

// A campaign front overlays civil control. A raid does not annex a province.
function front(n:number):Ring|undefined {
  if(n<16 || n>=55)return;
  if(n<25)return [[114.5,35.5],[114.6,35.61],[114.72,35.67],[114.81,35.55],[114.72,35.46],[114.58,35.4],[114.5,35.5]];
  if(n<30)return [[114.12,35.34],[114.34,35.44],[114.48,35.51],[114.61,35.61],[114.76,35.53],[114.45,35.31],[114.2,35.16],[114.12,35.34]];
  if(n<36)return [[113.92,35.18],[114.2,35.38],[114.45,35.48],[114.27,35.04],[114.05,34.93],[113.92,35.18]];
  if(n<40)return [[113.92,35.18],[114.18,35.36],[114.17,34.8],[114.06,34.68],[113.93,34.83],[113.92,35.18]];
  return [[113.92,35.18],[114.18,35.36],[114.32,35.42],[114.29,35.0],[114.1,34.68],[113.96,34.71],[113.92,35.18]];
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
    if(n<5){
      const base:Ring=[...ring.slice(0,west+1),[116,33.4],...ring.slice(south)];
      const early={...z,subFaction:{en:'Cao Cao',zh:'曹操'},note:'Cao Cao’s base before the conquest of Xu Province.'};
      if(n>=3)return [{...early,coordinates:[base]}];
      // Luoyang belongs to no warlord until Cao Cao takes in the emperor.
      const a=base.findIndex(([x])=>x===113.09);
      const c=base.findIndex(([x,y])=>x===113.72&&y===32.42);
      return [{...early,coordinates:[[...base.slice(a,c+1),base[a]]]},
        {id:'court-luoyang',subFaction:{en:'Imperial court',zh:'漢廷'},name:{en:'Luoyang and the court',zh:'洛陽'},certainty:'uncertain',factionId:'han',
          note:'The emperor has returned to Luoyang. No warlord firmly controls the area.',coordinates:[[...base.slice(0,a+1),...base.slice(c)]]}];
    }
    if(n<10||n>=13)return [z];
    const notch:Ring=[[116.56,34.6],[117.16,33.92],[118.4,33.94],[119.4,35.4]];
    return [{...z,coordinates:[[...ring.slice(0,west+1),...notch,...ring.slice(west+3)]]},
      {id:'liu-xu',subFaction:{en:'Liu Bei',zh:'劉備'},name:{en:'Liu Bei',zh:'劉備'},certainty:'uncertain',factionId:'shu',note:'Liu Bei’s foothold in Xu Province.',coordinates:[[ring[west],...notch,ring[west+1],ring[west]]]}];
  });
}
