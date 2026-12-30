import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  YELLOW_RIVER_HAN_COURSE_GEOJSON,
  splitModernYellowRiver,
  type RawRiverCollection,
} from '../data/geo/chinaBaseGeo';
import {
  resolveWorldState,
  resolveCharacterAffiliationAtYear,
  filterDossierByMoment,
  getClashedUnitIds,
  stepChronicle,
  yearToPercent,
} from './worldEngine';
import { CHARACTERS_BY_ID } from '../data/characters';
import { CHAPTERS } from '../data/chapters';
import {
  buildCurvedArc,
  sliceArcByProgress,
  computeBearingDeg,
  getRouteTipArrow,
  computeBounds,
  smoothPolygonRing,
  interpolatePointAlongArc,
} from '../geo/geometry';
import {
  formatCompactStrength,
  getArmyIconSvg,
  getArmyUnitTier,
  renderArmyCounterSvg,
  renderMiniClashCounterSvg,
} from '../components/armyIcons';

test('default Guandu state resolves 200 CE territory & highlighted routes', () => {
  const state = resolveWorldState('ch04-guandu', 'guandu-m4');
  assert.equal(state.chapter.number, 4);
  assert.equal(state.year, 200);
  assert.ok(state.activeRoutes.some((r) => r.id === 'wuchao-night-raid'));
  assert.ok(state.highlightedRouteIds.has('wuchao-night-raid'));
  assert.equal(state.locationOwners['ye']?.factionId, 'han');
  assert.equal(state.locationOwners['xuchang']?.factionId, 'wei');
});

test('dynamic affiliations reflect Guan Yu temporarily serving Cao Cao in 200 CE', () => {
  const guanYu = CHARACTERS_BY_ID['guan-yu'];
  const at200 = resolveCharacterAffiliationAtYear(guanYu, 200);
  assert.equal(at200.factionId, 'wei');
  assert.equal(at200.status, 'active');

  const at215 = resolveCharacterAffiliationAtYear(guanYu, 215);
  assert.equal(at215.factionId, 'shu');
  assert.equal(at215.status, 'active');

  const at225 = resolveCharacterAffiliationAtYear(guanYu, 225);
  assert.equal(at225.status, 'deceased');
});

test('spoiler-safe discovery hides future milestones unless full biography is enabled', () => {
  const caoCao = CHARACTERS_BY_ID['cao-cao'];
  const masked = filterDossierByMoment(caoCao, 200, false);
  assert.ok(masked.hiddenMilestonesCount >= 2);
  assert.ok(masked.visibleMilestones.every((m) => m.year <= 200));

  const full = filterDossierByMoment(caoCao, 200, true);
  assert.equal(full.hiddenMilestonesCount, 0);
  assert.equal(full.visibleMilestones.length, caoCao.milestones.length);
});

test('stepping forward from Guandu moment 5 transitions cleanly to Red Cliffs', () => {
  const next = stepChronicle('ch04-guandu', 'guandu-m5', 1);
  assert.equal(next.chapterId, 'ch05-chibi');
  assert.equal(next.momentId, 'cb-m0-changban');
});

test('yearToPercent maps 184–280 CE bounds accurately', () => {
  assert.equal(yearToPercent(184), 0);
  assert.equal(yearToPercent(280), 100);
  assert.equal(Math.round(yearToPercent(232)), 50);
});

test('buildCurvedArc produces smooth curved polyline with anchored endpoints', () => {
  const arc = buildCurvedArc(
    [
      [114.0, 34.7],
      [114.3, 35.1],
    ],
    0.2,
    20
  );
  assert.equal(arc.length, 21);
  assert.deepEqual(arc[0], [114.0, 34.7]);
  assert.deepEqual(arc[arc.length - 1], [114.3, 35.1]);
  // Midpoint must deviate from straight line because curvature > 0
  assert.notEqual(arc[10][0], 114.15);
});

test('sliceArcByProgress clamps cleanly and interpolates tip coordinate', () => {
  const line: [number, number][] = [
    [0, 0],
    [10, 0],
    [20, 0],
  ];
  const half = sliceArcByProgress(line, 0.5);
  assert.equal(half.length, 2);
  assert.deepEqual(half[1], [10, 0]);

  const quarter = sliceArcByProgress(line, 0.25);
  assert.deepEqual(quarter[quarter.length - 1], [5, 0]);
});

test('computeBearingDeg and getRouteTipArrow produce valid compass bearings', () => {
  assert.equal(Math.round(computeBearingDeg([114, 34], [114, 35])), 0); // North
  assert.equal(Math.round(computeBearingDeg([114, 34], [115, 34])), 90); // East
  const tip = getRouteTipArrow([
    [114, 34],
    [114, 34.5],
    [114, 35],
  ]);
  assert.ok(tip !== null);
  assert.equal(Math.round(tip.bearing), 0);
});

test('computeBounds wraps coordinates with padding', () => {
  const bounds = computeBounds(
    [
      [110, 30],
      [115, 35],
    ],
    1,
    2
  );
  assert.deepEqual(bounds, [
    [109, 28],
    [116, 37],
  ]);
});

test('smoothPolygonRing smooths polygon corners while preserving closure', () => {
  const square: [number, number][] = [
    [0, 0],
    [10, 0],
    [10, 10],
    [0, 10],
    [0, 0],
  ];
  const smoothed = smoothPolygonRing(square, 2);
  // 4 corners -> 8 -> 16 + 1 closing vertex = 17
  assert.equal(smoothed.length, 17);
  assert.deepEqual(smoothed[0], smoothed[smoothed.length - 1]);
  // Original sharp corner [0, 0] must be rounded away
  assert.ok(!smoothed.some(([x, y]) => x === 0 && y === 0));

  const tiny: [number, number][] = [
    [0, 0],
    [1, 1],
    [0, 0],
  ];
  assert.deepEqual(smoothPolygonRing(tiny, 2), tiny);
});

test('interpolatePointAlongArc computes accurate midpoint and compass bearing', () => {
  const path: [number, number][] = [
    [114, 34],
    [114, 35],
    [114, 36],
  ];
  const mid = interpolatePointAlongArc(path, 0.5);
  assert.deepEqual(mid.point, [114, 35]);
  assert.equal(Math.round(mid.bearing), 0);

  const quarter = interpolatePointAlongArc(path, 0.25);
  assert.deepEqual(quarter.point, [114, 34.5]);
});

test('every chapter has at least 3 key moments and explicit figure-led army dispositions', () => {
  for (const ch of CHAPTERS) {
    assert.ok(
      ch.moments.length >= 3,
      `Expected chapter ${ch.id} to have >= 3 moments, found ${ch.moments.length}`
    );
    for (const m of ch.moments) {
      const snap = resolveWorldState(ch.id, m.id);
      assert.ok(
        snap.activeArmies.length >= 2,
        `Expected moment ${ch.id}/${m.id} to have >= 2 armies, found ${snap.activeArmies.length}`
      );
      assert.ok(
        snap.activeArmies.every((a) => !a.id.startsWith('auto-army-')),
        `Expected moment ${ch.id}/${m.id} to use bespoke armies instead of auto-generated placeholders`
      );
    }
  }
});

test('army unit tier scaling and compact strength labels map accurately', () => {
  assert.equal(getArmyUnitTier('c. 100,000'), 3);
  assert.equal(getArmyUnitTier('c. 20,000–40,000'), 2);
  assert.equal(getArmyUnitTier('c. 800 riders'), 1);
  assert.equal(getArmyUnitTier('Broken remnants'), 1);

  assert.equal(formatCompactStrength('c. 100,000'), '100k');
  assert.equal(formatCompactStrength('c. 20,000–40,000'), '20–40k');
  assert.equal(formatCompactStrength('5,000 elite riders'), '5k');
  assert.equal(formatCompactStrength('c. 800 riders'), '800');
  assert.equal(formatCompactStrength('Main camp'), null);
});

test('routed armies appear in Guandu collapse and Red Cliffs fire attack moments', () => {
  const guanduM5 = resolveWorldState('ch04-guandu', 'guandu-m5');
  const guanduRouted = guanduM5.activeArmies.filter((a) => a.status === 'routed');
  assert.ok(guanduRouted.length >= 1);
  assert.ok(guanduM5.activeArmies.some((a) => a.status==='retreating' && a.id === 'gm5-yuan-retreat'));

  const chibiM2 = resolveWorldState('ch05-chibi', 'cb-m2');
  const chibiRouted = chibiM2.activeArmies.filter((a) => a.status === 'routed');
  assert.ok(chibiRouted.length >= 2);
  assert.ok(chibiRouted.some((a) => a.id === 'cb2-wei-chained'));
});

test('Chibi naval routes follow exact Yangtze River centerline waypoints', () => {
  const chibiM1 = resolveWorldState('ch05-chibi', 'cb-m1');
  const weiFleetRoute = chibiM1.activeRoutes.find((r) => r.id === 'wei-south-chibi');
  const wuFleetRoute = chibiM1.activeRoutes.find((r) => r.id === 'wu-fire-attack');
  const weiOverland = chibiM1.activeRoutes.find((r) => r.id === 'wei-xiangyang-jiangling');

  assert.ok(weiOverland, 'Xiangyang to Jiangling overland march route exists');
  assert.equal(weiOverland.kind, 'march');

  assert.ok(weiFleetRoute?.followWaypoints, 'wei-south-chibi uses followWaypoints');
  assert.ok(weiFleetRoute.waypoints.length >= 80, 'wei-south-chibi traces detailed river bends');
  // Starts at Jiangling on Chang Jiang and passes south through Dongting/Yueyang mouth
  assert.ok(Math.abs(weiFleetRoute.waypoints[0][0] - 112.195) < 0.02);
  assert.ok(Math.abs(weiFleetRoute.waypoints[0][1] - 30.307) < 0.02);
  assert.ok(weiFleetRoute.waypoints.some(([, lat]) => lat < 29.5), 'wei naval path follows southern Yangtze bend');

  assert.ok(wuFleetRoute?.followWaypoints, 'wu-fire-attack uses followWaypoints');
  assert.ok(wuFleetRoute.waypoints.length >= 20, 'wu-fire-attack traces detailed river bends');

  const chibiM2 = resolveWorldState('ch05-chibi', 'cb-m2');
  const chainedFleet = chibiM2.activeArmies.find((a) => a.id === 'cb2-wei-chained');
  assert.ok(chainedFleet);
  assert.ok(Math.abs(chainedFleet.position[0] - 113.831) < 0.02);
  assert.ok(Math.abs(chainedFleet.position[1] - 29.958) < 0.02);
});

test('Guandu has 12 moments with a dedicated Yanjin ambush clash for Wen Chou', () => {
  const guandu = CHAPTERS.find((c) => c.id === 'ch04-guandu');
  assert.ok(guandu);
  assert.equal(guandu.moments.length, 12);

  const yanjinSnap = resolveWorldState('ch04-guandu', 'guandu-m2b-yanjin');
  assert.ok(yanjinSnap.moment.clashes && yanjinSnap.moment.clashes.length >= 1);
  const clash = yanjinSnap.moment.clashes[0];
  assert.match(clash.label.en, /Wen Chou/i);
  assert.match(clash.attackerLabel, /Cao Cao/i);
  assert.match(clash.attackerLabel, /Xu Huang/i);
  assert.ok(
    yanjinSnap.moment.summary.includes('\n\n') || (yanjinSnap.moment.steps?.length ?? 0) >= 3,
    'Guandu Yanjin provides rich multi-step narrative'
  );
});

test('every clash attackerId and defenderId maps to a real army unit in that moment', () => {
  let clashCount = 0;
  for (const ch of CHAPTERS) {
    for (const m of ch.moments) {
      if (!m.clashes?.length) continue;
      const snap = resolveWorldState(ch.id, m.id);
      const unitIds = new Set(snap.activeArmies.map((a) => a.id));
      for (const clash of m.clashes) {
        clashCount++;
        if (clash.attackerId) {
          assert.ok(
            unitIds.has(clash.attackerId),
            `Clash ${clash.id} attackerId "${clash.attackerId}" missing in ${ch.id}/${m.id}`
          );
        }
        if (clash.defenderId) {
          assert.ok(
            unitIds.has(clash.defenderId),
            `Clash ${clash.id} defenderId "${clash.defenderId}" missing in ${ch.id}/${m.id}`
          );
        }
      }
    }
  }
  assert.ok(clashCount >= 10, `Expected >= 10 clashes across chapters, found ${clashCount}`);
});

test('non-belligerent territories are flagged for Guandu (Sun Ce & Liu Biao) while primary belligerents stay visible', () => {
  const guandu = resolveWorldState('ch04-guandu', 'guandu-m1');
  assert.ok(guandu.secondaryTerritoryIds.has('wu-jiangdong-200'), 'Sun Ce flagged secondary in Guandu');
  assert.ok(guandu.secondaryTerritoryIds.has('jing-liu-biao'), 'Liu Biao flagged secondary in Guandu');
  assert.ok(!guandu.secondaryTerritoryIds.has('north-yuan'), 'Yuan Shao stays visible');
  assert.ok(!guandu.secondaryTerritoryIds.has('cao-central-200'), 'Cao Cao stays visible');
  assert.ok(!guandu.secondaryTerritoryIds.has('guandu-contested'), 'Contested Guandu stays visible');

  const chibi = resolveWorldState('ch05-chibi', 'cb-m2');
  assert.ok(chibi.secondaryTerritoryIds.has('yi-liu-zhang'), 'Liu Zhang flagged secondary in Red Cliffs');
  assert.ok(!chibi.secondaryTerritoryIds.has('wu-208'));
  assert.ok(!chibi.secondaryTerritoryIds.has('wei-north-208'));
});

test('soldier and horse army icons and mini clash counters render distinct valid SVGs', () => {
  const infantrySvg = renderArmyCounterSvg('infantry', '#1D4ED8', '#60A5FA', 'marching', 2, false);
  const cavalrySvg = renderArmyCounterSvg('cavalry', '#B45309', '#FBBF24', 'marching', 2, false);
  assert.notEqual(infantrySvg, cavalrySvg);
  assert.ok(infantrySvg.includes('Spear'), 'infantry uses soldier-with-spear icon');
  assert.ok(cavalrySvg.includes('mane'), 'cavalry uses horse profile icon');
  assert.ok(!infantrySvg.includes('<line x1="6" y1="6"'), 'legacy NATO X removed');

  const miniAtk = renderMiniClashCounterSvg('cavalry', '#1D4ED8', '#60A5FA', 'marching', false);
  const miniDefRouted = renderMiniClashCounterSvg('cavalry', '#B45309', '#FBBF24', 'routed', true);
  assert.ok(miniDefRouted.includes('scale(-1 1)'), 'defending cavalry faces left toward clash');
  assert.ok(miniDefRouted.includes('rotate(-8deg)'), 'routed mini counter tilts');
  assert.ok(miniDefRouted.includes('stroke-dasharray="4 2.5"'), 'routed mini counter uses dashed border');
  assert.notEqual(miniAtk, miniDefRouted);

  const inlineIcons = (['infantry', 'cavalry', 'navy', 'garrison', 'supply'] as const).map((k) =>
    getArmyIconSvg(k)
  );
  assert.equal(new Set(inlineIcons).size, 5, 'all 5 inline army icon kinds are distinct');
});

test('getClashedUnitIds marks armies inside Baima Ford, Yanjin, and Chibi clashes to avoid duplicate map icons', () => {
  const baima = resolveWorldState('ch04-guandu', 'guandu-m2');
  const baimaClashed = getClashedUnitIds(baima.moment.clashes, baima.activeArmies);
  assert.ok(baimaClashed.has('gm2-guan-yu-charge'));
  assert.ok(baimaClashed.has('gm2-yan-liang-routed'));
  assert.ok(!baimaClashed.has('gm2-cao-feint'), 'non-clashing Cao Cao feint stays standalone');

  const yanjin = resolveWorldState('ch04-guandu', 'guandu-m2b-yanjin');
  const yanjinClashed = getClashedUnitIds(yanjin.moment.clashes, yanjin.activeArmies);
  assert.ok(yanjinClashed.has('gm2b-zhang-xu-ambush'));
  assert.ok(yanjinClashed.has('gm2b-wen-chou'));

  const chibi = resolveWorldState('ch05-chibi', 'cb-m2');
  const chibiClashed = getClashedUnitIds(chibi.moment.clashes, chibi.activeArmies);
  assert.ok(chibiClashed.has('cb2-huang-gai'));
  assert.ok(chibiClashed.has('cb2-wei-chained'));
  assert.ok(!chibiClashed.has('cb2-wei-retreat'), 'retreating column stays standalone');
});

test('all 12 Guandu moments define sequentially ordered steps referencing valid armies, clashes, and routes', () => {
  const guandu = CHAPTERS.find((c) => c.id === 'ch04-guandu');
  assert.ok(guandu);
  assert.equal(guandu.moments.length, 12);

  for (const m of guandu.moments) {
    assert.ok(
      m.steps && m.steps.length >= 3 && m.steps.length <= 5,
      `Expected Guandu moment ${m.id} to have 3–5 sequential steps`
    );
    const snap = resolveWorldState('ch04-guandu', m.id);
    const armyIds = new Set(snap.activeArmies.map((a) => a.id));
    const clashIds = new Set((m.clashes ?? []).map((c) => c.id));
    const routeIds = new Set(snap.activeRoutes.map((r) => r.id));

    m.steps.forEach((step, idx) => {
      assert.equal(step.order, idx + 1, `Step order mismatch in ${m.id}`);
      assert.ok(step.label.trim().length > 0, `Empty step label in ${m.id}`);
      assert.ok(step.text.trim().length > 20, `Step text too short in ${m.id} step ${step.order}`);
      if (step.armyId) {
        assert.ok(armyIds.has(step.armyId), `Unknown armyId "${step.armyId}" in ${m.id} step ${step.order}`);
      }
      if (step.clashId) {
        assert.ok(clashIds.has(step.clashId), `Unknown clashId "${step.clashId}" in ${m.id} step ${step.order}`);
      }
      if (step.routeId) {
        assert.ok(routeIds.has(step.routeId), `Unknown routeId "${step.routeId}" in ${m.id} step ${step.order}`);
      }
    });
  }
});

test('splitModernYellowRiver separates post-1855 downstream Yellow River cleanly from 200 CE course', () => {
  const raw = JSON.parse(
    fs.readFileSync('public/geo/east_asia_rivers.geojson', 'utf8')
  ) as RawRiverCollection;
  const { historicalRivers, modernYellowRiver } = splitModernYellowRiver(raw);

  assert.ok(historicalRivers.features.length > 50, 'preserves major East Asia rivers');
  assert.ok(modernYellowRiver.features.length >= 2, 'extracts modern downstream Yellow River segments');

  // Ensure NO historical Yellow River segment leaks past the 113.55°E split into Henan
  const leaked = historicalRivers.features.filter(
    (f) =>
      f.properties?.name === 'Yellow River' &&
      f.geometry.coordinates.some(([lng, lat]) => lng > 113.6 && lat >= 34.4 && lat <= 38.4)
  );
  assert.equal(leaked.length, 0, 'modern downstream Yellow River must not appear in default historical layer');

  // Ensure the 200 CE course starts right at the upstream split point
  const hanStart = YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates[0];
  assert.ok(Math.abs(hanStart[0] - 113.546) < 0.01 && Math.abs(hanStart[1] - 34.976) < 0.02);
});

test('The main army stops at Liyang until the relief of Baima', () => {
  const [siege, relief, pursuit] = ['guandu-m1','guandu-m2','guandu-m2b-yanjin']
    .map(id => resolveWorldState('ch04-guandu', id));
  const approach = siege.activeRoutes.find(r => r.id === 'yuan-south-advance')!;
  assert.deepEqual(approach.waypoints.at(-1), [114.51,35.73]);
  assert.ok(siege.activeRoutes.some(r => r.id === 'yan-liang-crossing'));
  for (const phase of [siege, relief]) {
    assert.ok(!phase.activeRoutes.some(r => r.id === 'yuan-pursuit'));
    assert.ok(!phase.activeArmies.some(a => a.id.includes('wuchao')));
  }
  const crossing = pursuit.activeRoutes.find(r => r.id === 'yuan-pursuit')!;
  assert.deepEqual(crossing.waypoints[0], approach.waypoints.at(-1));
  assert.equal(pursuit.moment.steps![0].routeId, crossing.id);
  assert.ok(pursuit.moment.clashes![0].position[1] < 35.19);
});
