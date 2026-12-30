import assert from 'node:assert/strict';
import test from 'node:test';
import { mapFaction } from './mapPalette';
import { getLocationLegendSvg, PICTORIAL_LOCATION_CATEGORIES } from '../components/locationIcons';

test('warlord colors stay consistent without changing family filters', () => {
  for (const [zone, army, route, color] of [
    ['dz-west', 'dz1-lu-bu', 'dz-entry', '#803AAF'],
    ['north-yuan', 'gm1-yan-liang', 'yuan-south-advance', '#F0C326'],
  ]) {
    for (const id of [zone, army, route]) {
      const style = mapFaction('han', id);
      assert.equal(style.color, color);
      assert.equal(style.family, 'han');
    }
  }
  assert.equal(mapFaction('wei', 'gm1-cao').color, mapFaction('wei', 'cao-central-200').color);
});

test('each site has a distinct map key glyph', () => {
  assert.equal(new Set(PICTORIAL_LOCATION_CATEGORIES.map(getLocationLegendSvg)).size, 8);
});
