import {shotAt} from '../engine/guanduFilm';
import {FIRST_BEAT} from './guanduPlan';
import {castOf} from './filmCast';
import type {ArmyUnit} from '../types/atlas';

// Every icon stays on the map. Only these places are named, because the shot's words or action involve them.
const places=[
  'ye liyang','liyang baima yellow-river','baima','yanjin baima','yanjin yellow-river',
  'baima yanjin','baima','baima','baima','baima',
  'liyang baima yanjin yellow-river','yanjin','yanjin','yanjin','yanjin',
  'guandu yangwu','guandu xuchang','xuchang','xuchang','',
  'yangwu guandu','guandu','guandu','guandu siege-works','guandu xuchang',
  'wuchao','wuchao','guandu','guandu','guandu wuchao',
  'guandu','guandu','guandu wuchao','wuchao','guandu wuchao',
  'guandu wuchao','guandu wuchao','guandu wuchao','wuchao','guandu',
  'guandu yellow-river','yellow-river guandu','guandu','guandu',
].map(s=>new Set(s.split(' ')));
export const namedPlaces=(beat:number):ReadonlySet<string>|undefined=>places[beat-FIRST_BEAT];

// Forces the caption leaves out but the viewer still has to follow: the enemy at hand, or the prize.
const alsoNamed:Record<number,string[]>={
  21:['Guan Yu','Zhang Liao'],
  26:['Cao Cao','Baima carts'],27:['Wen Chou','Yuan Shao','Baima carts'],28:['Yuan Shao','Baima carts'],29:['Liu Bei','Baima carts'],
  44:['Chunyu Qiong'],47:['Chunyu Qiong'],53:['Relief cavalry'],
};
/** Name a force when it is on the move, or when the shot shows, mentions or turns on its commander. */
export function isNamed(unit:Pick<ArmyUnit,'id'|'routeId'|'commanderLabel'>,beat:number):boolean {
  const shot=shotAt(beat);
  if(!shot||unit.routeId)return true;
  if(unit.id==='court'&&/emperor/i.test(shot.caption))return true;
  const cast=[...castOf(beat).map(f=>f.name),...alsoNamed[beat]??[]];
  return unit.commanderLabel.en.split(/, | & /).some(name=>cast.includes(name)||shot.caption.includes(name));
}
