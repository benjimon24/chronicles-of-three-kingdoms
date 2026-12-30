import { FACTIONS } from './factions';
import type { FactionId } from '../types/atlas';

// Keep allegiance and historical filters independent of the banner carried on the map.
export const banners = {
  dong: { color: '#803AAF', borderColor: '#DCA7FF' },
  yuan: { color: '#F0C326', borderColor: '#FFE581' },
  // The rebels hold land only as disputed ground, which is drawn faintly, so theirs is stronger, and bright against the tan plain.
  turban: { color: '#D99716', borderColor: '#FFCF58', fillOpacity: 1.15, landColor: '#F5B700' },
  biao: { color: '#358780', borderColor: '#97DED0' },
  // The emperor belongs to no warlord, so his ivory matches none of them.
  court: { color: '#F6EBD3', borderColor: '#FFFFFF' },
  zhang: { color: '#AC6546', borderColor: '#F7C69F' },
  // Lu Bu on his own, after Dong Zhuo.
  lu: { color: '#B8326E', borderColor: '#F79AC0' },
  tao: { color: '#7F7A25', borderColor: '#DAD37C' },
  // Yuan Shu, south of the Huai River.
  huai: { color: '#19A3B8', borderColor: '#9CEAF5' },
};
type Banner = keyof typeof banners;
const ids: Record<string, Banner> = {
  'dz-west': 'dong', 'dong-zhuo': 'dong', 'dz-entry': 'dong',
  'north-yuan': 'yuan', 'yuan-shao': 'yuan', 'yuan-south-advance': 'yuan',
  'yuan-pursuit': 'yuan', 'yan-liang-crossing': 'yuan',
  'yuan-collapse-retreat': 'yuan', 'coalition-advance': 'yuan', 'coalition-east': 'yuan',
  'court': 'court', 'court-xu': 'court', 'court-luoyang': 'court',
  'yellow-turbans': 'turban', 'zhang-jue': 'turban',
  'jing-liu-biao': 'biao', 'liu-biao': 'biao', 'liu-cong': 'biao', 'liu-qi': 'biao',
  'yi-liu-zhang': 'zhang', 'liu-zhang': 'zhang',
};

export function mapFaction(faction: FactionId, id: string, commander?: string) {
  const base = FACTIONS[faction] ?? FACTIONS.han;
  // An ID such as 'dong:hua-xiong' names the camp, for people who changed sides during a chapter.
  const camp = id.split(':')[0];
  const banner = (id.includes(':') && camp in banners ? camp as Banner : undefined) ?? ids[id] ?? ids[commander ?? ''] ??
    (faction === 'han' && id.startsWith('gm') ? 'yuan' :
     faction === 'han' && id.startsWith('dz') ? 'dong' : undefined);
  return banner ? { ...base, ...banners[banner], banner } : { ...base, banner: undefined };
}
