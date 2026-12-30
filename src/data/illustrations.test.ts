import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAPTERS } from './chapters';
import { beatOf } from './guanduPlan';
import { resolveWorldState } from '../engine/worldEngine';

test('all nine battle sections of Guandu resolve distinct panoramic illustrations with descriptions', () => {
  const chapter = CHAPTERS.find(ch => ch.id === 'ch04-guandu')!;
  const images = new Set<string>();
  const battle = chapter.moments.filter(m => beatOf(m.id) >= 0);
  assert.equal(battle.length, 9);
  for (const moment of battle) {
    const art = resolveWorldState(chapter.id, moment.id, false).moment.illustration;
    assert.ok(art, moment.id); assert.ok(art.alt.trim());
    assert.ok(art.src.startsWith('/assets/guandu/' + moment.id));
    const png = readFileSync('public' + art.src);
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.ok(png.readUInt32BE(16) / png.readUInt32BE(20) >= 2.5);
    images.add(createHash('sha256').update(png).digest('hex'));
  }
  assert.equal(images.size, 9);
});

