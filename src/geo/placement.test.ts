import test from 'node:test';
import assert from 'node:assert/strict';
import { placeLabel, overlaps, type Box } from './placement';
import { refineBorders } from './refineBorders';
import { POLY_COALITION_EAST_189, POLY_DONG_ZHUO_189, POLY_NORTH_YUAN, POLY_CAO_CENTRAL_200 } from '../data/historicalTerritories';
import { YELLOW_RIVER_HAN_COURSE_GEOJSON } from '../data/geo/chinaBaseGeo';
import { buildCurvedArc } from './geometry';

test('zooming a dense army group preserves label separation and viewport bounds', () => {
  for (const width of [320, 519, 960]) for (let scale = 0; scale <= 100; scale += 2) {
    const boxes: Box[] = [{x:width/2,y:32,w:width,h:64}];
    const units: Box[] = [];
    for (let i = 0; i < 8; i++) {
      const pos = {x:width/2 + (i%3-1)*scale, y:220 + (i%4-2)*scale*.5,
        w:scale < 40 ? 40 : 64, h:38};
      assert.ok(pos);
      boxes.push(pos);
      units.push(pos);
    }
    for (const unit of units) {
      const text = placeLabel(unit, {w:105,h:22}, boxes,width,500,{x:0,y:20});
      if (text) boxes.push(text);
    }
    boxes.slice(1+units.length).forEach((box,i) => {
      assert.ok(box.x >= box.w/2 && box.x <= width-box.w/2);
      assert.ok(box.y >= box.h/2 && box.y <= 500-box.h/2);
      assert.ok(!boxes.slice(0,i+1+units.length).some(other => overlaps(box,other)));
    });
  }
});

test('a label with no safe slot is suppressed', () => {
  const full = {x:50,y:50,w:100,h:100};
  assert.equal(placeLabel(full, {w:60,h:12}, [full],100,100,{x:0,y:10}), undefined);
});

test('Guandu banks follow identical river samples in opposite directions', () => {
  const zones = [POLY_NORTH_YUAN, POLY_CAO_CENTRAL_200];
  const original = JSON.stringify(zones);
  const borders = refineBorders(zones);
  const river = buildCurvedArc(YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates,0,12);
  for (const zone of zones) {
    const ring = borders.get(zone.id)![0];
    assert.deepEqual(ring[0], ring.at(-1));
    const section = river.slice(1,109);
    if (zone === POLY_NORTH_YUAN) section.reverse();
    const start = ring.findIndex(p => p.join() === section[0].join());
    assert.ok(start >= 0);
    assert.deepEqual(ring.slice(start,start+section.length),section);
  }
  assert.equal(JSON.stringify(zones), original);
});

test('realms on opposite banks share the whole curve of the river between them', () => {
  const borders = refineBorders([POLY_DONG_ZHUO_189, POLY_COALITION_EAST_189]);
  const stretch = (id: string) => borders.get(id)![0]
    .filter(([x, y]) => x >= 111.897 && x <= 113.21 && y > 34.75 && y < 35.1).map(p => p.join()).sort();
  const south = new Set(stretch('dz-west')), north = new Set(stretch('coalition-east'));
  assert.ok(south.size > 24);
  assert.deepEqual([...north], [...south]);
});
