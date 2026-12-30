import { FACTIONS } from './factions';
import type { FactionId } from '../types/atlas';

// Keep allegiance and historical filters independent of the banner carried on the map.
export const banners = {
  dong: { color: '#803AAF', borderColor: '#DCA7FF' },
  yuan: { color: '#F0C326', borderColor: '#FFE581' },
  turban: { color: '#D99716', borderColor: '#FFCF58' },
  biao: { color: '#358780', borderColor: '#97DED0' },
  zhang: { color: '#AC6546', borderColor: '#F7C69F' },
};
type Banner = keyof typeof banners;
const ids: Record<string, Banner> = {
  'dz-west': 'dong', 'dong-zhuo': 'dong', 'dz-entry': 'dong',
  'north-yuan': 'yuan', 'yuan-shao': 'yuan', 'yuan-south-advance': 'yuan',
  'yuan-pursuit': 'yuan', 'yan-liang-crossing': 'yuan',
  'yuan-collapse-retreat': 'yuan', 'coalition-advance': 'yuan',
  'yellow-turban-hotspots': 'turban', 'zhang-jue': 'turban',
  'jing-liu-biao': 'biao', 'liu-biao': 'biao',
  'yi-liu-zhang': 'zhang', 'liu-zhang': 'zhang',
};

export function mapFaction(faction: FactionId, id: string, commander?: string) {
  const base = FACTIONS[faction] ?? FACTIONS.han;
  const banner = ids[id] ?? ids[commander ?? ''] ??
    (faction === 'han' && id.startsWith('gm') ? 'yuan' :
     faction === 'han' && id.startsWith('dz') ? 'dong' : undefined);
  return banner ? { ...base, ...banners[banner], banner } : { ...base, banner: undefined };
}
