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
/** `n` is the number of a battle scene. */
export function guanduBorders(zones:TerritoryZone[],n:number):TerritoryZone[]{
  const area=front(n);
  return zones.flatMap((z):TerritoryZone[]=>z.id!=='guandu-contested'?[z]:
    area?[{...z,coordinates:[area],note:'Active fighting and contested approaches.'}]:[]);
}
