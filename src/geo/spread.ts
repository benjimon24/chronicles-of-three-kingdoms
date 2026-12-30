import type {TerritoryZone} from '../types/atlas';

/**
 * The outline of a zone partway through a scene. Land that spreads grows out of its starting point,
 * and land that falls draws back to where its last defenders stand. Nothing is returned once no land is left.
 */
export function outlineAt(rings:TerritoryZone['coordinates'],change:TerritoryZone['change'],ratio:number):TerritoryZone['coordinates']|undefined {
  if(!change)return rings;
  // The scene clock already eases in and out.
  const done=Math.max(0,Math.min(1,(ratio-change.from)/(change.to-change.from))), size=change.kind==='spreads'?done:1-done;
  if(size<=0)return;
  if(size>=1)return rings;
  const [x,y]=change.at;
  return rings.map(ring=>ring.map(([a,b])=>[x+(a-x)*size,y+(b-y)*size]));
}
