import {shots} from '../engine/guanduFilm';
import {castOf} from './filmCast';
import type {ArmyUnit} from '../types/atlas';

// Every icon stays on the map. Only these places are named, because the shot's words or action involve them.
const places=[
  'luoyang','ye luoyang','ye','luoyang xuchang','xuchang ye',
  'yijing','ye xuchang','ye yellow-river','ye xuchang','guandu xuchang',
  'xiaopei xiapi','xuchang','xiaopei ye','xiaopei ye','ye xiapi',
  'ye liyang','liyang baima yellow-river','baima','yanjin baima','yanjin yellow-river',
  'baima yanjin','baima','baima','baima','baima',
  'liyang baima yanjin yellow-river','yanjin','yanjin','yanjin','yanjin',
  'guandu yangwu','guandu','guandu','guandu','yangwu',
  'yangwu guandu','guandu','guandu','guandu siege-works','guandu xuchang',
  'wuchao','wuchao','guandu','guandu','guandu wuchao',
  'guandu','guandu','guandu wuchao','wuchao','guandu wuchao',
  'guandu wuchao','guandu wuchao','guandu wuchao','wuchao','guandu',
  'guandu yellow-river','yellow-river','guandu','guandu','xuchang ye',
].map(s=>new Set(s.split(' ')));
export const namedPlaces=(beat:number):ReadonlySet<string>|undefined=>places[beat];

// Forces the caption leaves out but the viewer still has to follow: the enemy at hand, or the prize.
const alsoNamed:Record<number,string[]>={
  12:['Liu Bei'],13:['Guan Yu'],21:['Guan Yu','Zhang Liao'],
  26:['Cao Cao','Baima carts'],27:['Wen Chou','Yuan Shao','Baima carts'],28:['Yuan Shao','Baima carts'],29:['Liu Bei','Baima carts'],
  44:['Chunyu Qiong'],47:['Chunyu Qiong'],53:['Relief cavalry'],
};
/** Name a force when it is on the move, or when the shot shows, mentions or turns on its commander. */
export function isNamed(unit:Pick<ArmyUnit,'id'|'routeId'|'commanderLabel'>,beat:number):boolean {
  const shot=shots[beat];
  if(!shot||unit.routeId)return true;
  if(unit.id==='court'&&/emperor/i.test(shot.caption))return true;
  const cast=[...castOf(beat).map(f=>f.name),...alsoNamed[beat]??[]];
  return unit.commanderLabel.en.split(/, | & /).some(name=>cast.includes(name)||shot.caption.includes(name));
}
