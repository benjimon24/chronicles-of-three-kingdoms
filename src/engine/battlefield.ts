import type { ArmyUnit, CampaignRoute } from '../types/atlas';
import { getRouteTipArrow } from '../geo/geometry';

const orders: Record<ArmyUnit['status'], string> = {
  marching:'March', holding:'Defend', besieging:'Siege', raiding:'Attack',
  retreating:'Retreat', routed:'Routed', stationed:'Guard', sailing:'Sail',
};

export function orderLabel(unit: ArmyUnit, route?: CampaignRoute) {
  if (unit.id === 'court') return 'Court';
  if (unit.id === 'gm-tian-feng') return 'Jailed';
  if (unit.status === 'routed') return 'Routed';
  if (route?.kind === 'retreat') return 'Retreat';
  if (route?.id === 'gm4b-surrender') return 'Surrender';
  if (route?.id === 'gm3b-defection') return 'Defect';
  if (route?.kind === 'raid') return 'Attack';
  return orders[unit.status];
}

export const clashResult: Record<string,string> = {
  'clash-baima-siege':'Liu Yan holds Baima',
  'clash-baima':'Guan Yu kills Yan Liang · Siege lifted',
  'clash-yanjin':'Guan Yu kills Wen Chou · Cavalry flees',
  'clash-guandu-field':'Yuan Shao beats Cao Cao',
  'clash-guandu-trench':'Stalemate at Guandu',
  'clash-guandu-walls':'Guandu under attack',
  'clash-guandu-assault':'Cao Hong repels the assault',
  'clash-wuchao':'Wuchao depot burns',
};

// Sample by screen distance so short waypoints do not bunch the arrows.
type Point = [number, number];
export function routeMarks(path: Point[], project:(p:Point)=>{x:number;y:number}, retreat:boolean) {
  const points = path.map(project);
  const lengths = points.map((p,i)=> i ? Math.hypot(p.x-points[i-1].x,p.y-points[i-1].y) : 0);
  const total = lengths.reduce((sum,n)=>sum+n,0);
  const marks = [];
  const step = retreat ? 62 : 95;
  let next = 22;
  let start = 0;
  for (let i=1;i<path.length;i++) {
    const end = start + lengths[i];
    while (next < end && next < total-32) {
      const t = (next-start)/lengths[i];
      const a = path[i-1], b = path[i];
      const point:Point = [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
      marks.push({point,bearing:getRouteTipArrow([a,b])!.bearing});
      next += step;
    }
    start = end;
  }
  return marks;
}
