import {beatOf} from '../data/guanduPlan';
import {guanduBorders} from '../data/guanduBorders';
import { guanduScenes } from '../data/guanduScenes';
import { storyScenes } from '../data/storyScenes';
import { ARMY_DISPOSITIONS_BY_MOMENT } from '../data/armyDispositions';
import { CHARACTERS, CHARACTERS_BY_ID } from '../data/characters';
import { CHAPTERS } from '../data/chapters';
import { LOCATIONS_BY_ID } from '../data/locations';
import type {
  ArmyUnit,
  ArmyUnitKind,
  ArmyUnitStatus,
  BattleClash,
  CampaignRoute,
  ChapterData,
  CharacterMilestone,
  CharacterRelationship,
  FactionFamilyId,
  FactionId,
  HistoricalCharacter,
  MapLocation,
  OwnershipSpan,
  StoryMoment,
  Flood,
  TerritoryZone,
} from '../types/atlas';

/**
 * Collects the IDs of armies represented inside active BattleClash versus lockups
 * so the map does not render duplicate standalone icons alongside the clash marker.
 */
export function getClashedUnitIds(clashes?: BattleClash[], activeArmies?: ArmyUnit[]): Set<string> {
  const ids = new Set<string>();
  if (!clashes?.length) return ids;
  const activeIds = activeArmies ? new Set(activeArmies.map((a) => a.id)) : null;
  for (const clash of clashes) {
    if (clash.attackerId && (!activeIds || activeIds.has(clash.attackerId))) {
      ids.add(clash.attackerId);
    }
    if (clash.defenderId && (!activeIds || activeIds.has(clash.defenderId))) {
      ids.add(clash.defenderId);
    }
  }
  return ids;
}

export interface ResolvedCharacterState {
  character: HistoricalCharacter;
  factionId: FactionId;
  subFactionLabel?: string;
  title: string;
  status: 'active' | 'unaffiliated' | 'deceased';
  visibleMilestones: CharacterMilestone[];
  hiddenMilestonesCount: number;
  visibleRelationships: CharacterRelationship[];
}

export interface WorldSnapshot {
  chapter: ChapterData;
  moment: StoryMoment;
  year: number;
  territories: TerritoryZone[];
  flood?: Flood;
  secondaryTerritoryIds: Set<string>;
  activeRoutes: CampaignRoute[];
  highlightedRouteIds: Set<string>;
  activeArmies: ArmyUnit[];
  characterStates: Record<string, ResolvedCharacterState>;
  locationOwners: Record<string, OwnershipSpan | null>;
}

/**
 * Synthesizes clean army tokens along active campaign routes for chapters/moments
 * that do not carry a bespoke hand-crafted tactical order of battle.
 */
function synthesizeArmiesFromRoutes(routes: CampaignRoute[], highlightedIds: Set<string>): ArmyUnit[] {
  return routes.map((route) => {
    const kind: ArmyUnitKind =
      route.kind === 'naval'
        ? 'navy'
        : route.kind === 'raid' || route.kind === 'flank'
        ? 'cavalry'
        : 'infantry';
    const status: ArmyUnitStatus =
      route.kind === 'naval'
        ? 'sailing'
        : route.kind === 'raid'
        ? 'raiding'
        : route.kind === 'retreat'
        ? 'retreating'
        : 'marching';
    const primaryCommanderId = route.commanderIds?.[0];
    const primaryCommander = primaryCommanderId ? CHARACTERS_BY_ID[primaryCommanderId] : null;
    const endPoint = route.waypoints[route.waypoints.length - 1] ?? route.waypoints[0];
    return {
      id: `auto-army-${route.id}`,
      name: route.label,
      factionId: route.factionId,
      kind,
      commanderId: primaryCommanderId,
      commanderLabel: primaryCommander
        ? primaryCommander.name
        : { en: 'Field Command', zh: '軍團主帥' },
      strengthLabel: route.troopEstimate,
      status,
      position: [endPoint[0], endPoint[1]],
      routeId: route.id,
      routeProgress: highlightedIds.has(route.id) ? 0.92 : 0.78,
      summary: route.summary,
      evidence: 'reconstructed',
    };
  });
}

/**
 * Resolves a character's affiliation, title, and living status at a specific year.
 * Defaults cleanly to pre-career/earliest known record if year precedes first entry.
 */
export function resolveCharacterAffiliationAtYear(
  character: HistoricalCharacter,
  year: number
): { factionId: FactionId; subFactionLabel?: string; title: string; status: 'active' | 'unaffiliated' | 'deceased' } {
  const match = character.affiliations.find(
    (aff) => year >= aff.startYear && year <= aff.endYear
  );
  if (match) {
    return {
      factionId: match.factionId,
      subFactionLabel: match.subFaction ? `${match.subFaction.en} / ${match.subFaction.zh}` : undefined,
      title: match.title,
      status: match.status,
    };
  }
  const earliest = character.affiliations[0];
  if (earliest && year < earliest.startYear) {
    return {
      factionId: character.primaryGroup,
      title: 'Early life / Not yet active',
      status: 'unaffiliated',
    };
  }
  const latest = character.affiliations[character.affiliations.length - 1];
  return {
    factionId: latest?.factionId ?? character.primaryGroup,
    title: latest?.title ?? character.roleSummary,
    status: latest?.status ?? 'deceased',
  };
}

/**
 * Filters a character's milestones and relationships to avoid spoilers
 * when chronological discovery mode is active.
 */
export function filterDossierByMoment(
  character: HistoricalCharacter,
  year: number,
  showFullBiography: boolean
): {
  visibleMilestones: CharacterMilestone[];
  hiddenMilestonesCount: number;
  visibleRelationships: CharacterRelationship[];
} {
  if (showFullBiography) {
    return {
      visibleMilestones: character.milestones,
      hiddenMilestonesCount: 0,
      visibleRelationships: character.relationships,
    };
  }

  const visibleMilestones = character.milestones.filter((m) => m.year <= year);
  const visibleRelationships = character.relationships.filter((r) => r.startYear <= year);

  return {
    visibleMilestones,
    hiddenMilestonesCount: Math.max(0, character.milestones.length - visibleMilestones.length),
    visibleRelationships,
  };
}

/**
 * Resolves who controls a given map location during a target year.
 */
export function resolveLocationOwnerAtYear(
  location: MapLocation,
  year: number
): OwnershipSpan | null {
  return (
    location.ownershipHistory.find(
      (span) => year >= span.startYear && year <= span.endYear
    ) ?? null
  );
}

const SECONDARY_TERRITORIES_BY_CHAPTER: Record<string, string[]> = {
  'ch04-guandu': ['wu-jiangdong-200', 'jing-liu-biao'],
  'ch06-yi-province': ['wei-north-208', 'wu-tripartite'],
  'ch08-three-emperors': ['nanzhong-frontier'],
  'ch09-nanzhong': ['wu-tripartite'],
  'ch10-northern-expeditions': ['wu-tripartite'],
  'ch11-gaoping': ['shu-tripartite', 'wu-tripartite'],
  'ch12-fall-shu': ['wu-tripartite'],
};

/**
 * Builds the deterministic shared WorldSnapshot driving map, timeline, and context panel.
 */
export function resolveWorldState(
  chapterId: string,
  momentId?: string,
  showFullBiography = false
): WorldSnapshot {
  const chapter = CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS.find((c) => c.id === 'ch04-guandu')!;
  const moment =
    chapter.moments.find((m) => m.id === momentId) ?? chapter.moments[0];
  const year = moment.year;

  const territories = moment.territoryOverrides ?? chapter.territories;
  // Guandu ends with Cao Cao looking south, so the lords there come into view. At Jiangling, he and Sun Quan are the ones fighting.
  const secondaryList = ['guandu-gj', 'cb-m3-jiangling'].includes(moment.id) ? [] : SECONDARY_TERRITORIES_BY_CHAPTER[chapter.id] ?? [];
  const secondaryTerritoryIds = new Set<string>(
    territories.filter((t) => secondaryList.includes(t.id)).map((t) => t.id)
  );

  const baseRoutes = chapter.routes.filter(
    (route) =>
      !route.activeMomentIds ||
      route.activeMomentIds.length === 0 ||
      route.activeMomentIds.includes(moment.id)
  );
  const activeRoutes = moment.extraRoutes
    ? [...baseRoutes, ...moment.extraRoutes]
    : baseRoutes;

  const highlightedRouteIds = new Set<string>(
    activeRoutes
      .filter((r) => r.highlightMomentIds?.includes(moment.id))
      .map((r) => r.id)
  );

  const characterStates: Record<string, ResolvedCharacterState> = {};
  const rideOver = chapter.moments.find((m) => m.id === 'guandu-re');
  const afterRide = !!rideOver && moment.order >= rideOver.order;
  for (const ch of CHARACTERS) {
    const aff = resolveCharacterAffiliationAtYear(ch, year);
    // The annual record cannot distinguish service at Baima from the later reunion.
    if (chapter.id === 'ch04-guandu' && afterRide && year <= 201 && (ch.id === 'guan-yu' || ch.id === 'liu-bei')) {
      aff.factionId = 'shu';
      aff.subFactionLabel = 'With Liu Bei in Runan / 隨劉備在汝南';
      aff.title = ch.id === 'liu-bei' ? 'Commander in Runan' : 'General under Liu Bei';
    }
    const filtered = filterDossierByMoment(ch, year, showFullBiography);
    characterStates[ch.id] = {
      character: ch,
      factionId: aff.factionId,
      subFactionLabel: aff.subFactionLabel,
      title: aff.title,
      status: aff.status,
      visibleMilestones: filtered.visibleMilestones,
      hiddenMilestonesCount: filtered.hiddenMilestonesCount,
      visibleRelationships: filtered.visibleRelationships,
    };
  }

  const locationOwners: Record<string, OwnershipSpan | null> = {};
  for (const [locId, loc] of Object.entries(LOCATIONS_BY_ID)) {
    locationOwners[locId] = resolveLocationOwnerAtYear(loc, year);
  }

  const explicitArmies =
    moment.armies && moment.armies.length > 0
      ? moment.armies
      : ARMY_DISPOSITIONS_BY_MOMENT[moment.id];
  const activeArmies =
    explicitArmies && explicitArmies.length > 0
      ? explicitArmies
      : synthesizeArmiesFromRoutes(activeRoutes, highlightedRouteIds);

  return {
    chapter,
    moment,
    year,
    territories,
    secondaryTerritoryIds,
    activeRoutes,
    highlightedRouteIds,
    activeArmies,
    characterStates,
    locationOwners,
  };
}

/**
 * Returns the next or previous (chapterId, momentId) across the full chronicle
 * for sequential keyboard / playback navigation.
 */
export function stepChronicle(
  chapterId: string,
  momentId: string,
  direction: 1 | -1
): { chapterId: string; momentId: string } {
  const flat: { chapterId: string; momentId: string }[] = [];
  for (const ch of CHAPTERS) {
    for (const m of ch.moments) {
      flat.push({ chapterId: ch.id, momentId: m.id });
    }
  }
  const idx = flat.findIndex(
    (entry) => entry.chapterId === chapterId && entry.momentId === momentId
  );
  if (idx === -1) {
    const guandu = CHAPTERS.find((c) => c.id === 'ch04-guandu')!;
    return { chapterId: guandu.id, momentId: guandu.moments[0].id };
  }
  const nextIdx = Math.max(0, Math.min(flat.length - 1, idx + direction));
  return flat[nextIdx];
}

/**
 * Computes proportional X position [0..100] for a year across the 184–280 CE span.
 */
export function yearToPercent(year: number): number {
  const min = 184;
  const max = 280;
  return Math.max(0, Math.min(100, ((year - min) / (max - min)) * 100));
}

/**
 * Filters characters by faction family grouping and optional search query.
 */
export function filterCharacters(
  characters: HistoricalCharacter[],
  familyFilter: FactionFamilyId | 'all',
  query: string
): HistoricalCharacter[] {
  const normalized = query.trim().toLowerCase();
  return characters.filter((c) => {
    if (familyFilter !== 'all' && c.primaryGroup !== familyFilter) return false;
    if (!normalized) return true;
    return (
      c.name.en.toLowerCase().includes(normalized) ||
      c.name.zh.includes(normalized) ||
      c.roleSummary.toLowerCase().includes(normalized)
    );
  });
}

/** Resolve directly by step, so scrubbing never depends on a previous frame. */
export function atStoryStep(world:WorldSnapshot, order:number):WorldSnapshot {
  const told = storyScenes[world.moment.id]?.[order-1];
  if (told) return {
    ...world, territories:told.territories, flood:told.flood, locationOwners:{...world.locationOwners,...told.owners},
    moment:{...world.moment,clashes:told.clashes}, activeArmies:told.armies, activeRoutes:told.routes,
    highlightedRouteIds:new Set(told.routes.map(r=>r.id)),
  };
  const scene = guanduScenes[world.moment.id]?.[order-1];
  if (!scene) return world;
  const clashes = world.moment.clashes?.filter(c => c.id === scene.clashId || scene.ongoing.some(active=>active.id===c.id));
  const n=beatOf(world.moment.id,order);
  const keyLocationIds=world.moment.keyLocationIds.filter(id=>!(id==='wuchao'&&n<40));
  if(n===39)keyLocationIds.push('xuchang');
  const characterStates={...world.characterStates},locationOwners={...world.locationOwners};
  const cao:OwnershipSpan={startYear:world.year,endYear:world.year,factionId:'wei',ruler:{en:'Cao Cao',zh:'曹操'}};
  const yuan:OwnershipSpan={startYear:world.year,endYear:world.year,factionId:'han',ruler:{en:'Yuan Shao',zh:'袁紹'}};
  locationOwners.guandu=cao;
  locationOwners.liyang=yuan;
  locationOwners.yangwu=n>=30&&n<55?yuan:cao;
  locationOwners.wuchao=n<40?cao:n<53?yuan:{...cao,note:'The depot has burned.'};
  if(n===32||n===33)characterStates['guan-yu']={...characterStates['guan-yu'],factionId:'shu',subFactionLabel:'With Liu Bei',title:'General under Liu Bei'};
  return {
    ...world, characterStates,locationOwners,territories:guanduBorders(world.chapter.territories,n), moment:{...world.moment,clashes,keyLocationIds},
    activeArmies:scene.armies, activeRoutes:scene.routes,
    highlightedRouteIds:new Set(scene.routes.map(r=>r.id)),
  };
}

/** An advancing army needs its own marker until it reaches the engagement. */
export function clashesOnMap(world:WorldSnapshot, arrived:boolean) {
  const clashes = world.moment.clashes;
  if (arrived || !['ch01-yellow-turbans','ch02-dong-zhuo','ch03-cao-cao-revenge','ch04-emperor-and-tigers','ch05-fall-of-lu-bu','ch04-guandu','ch07-sleeping-dragon','ch05-chibi'].includes(world.chapter.id)) return clashes;
  return clashes?.filter(clash => !world.activeArmies.some(a =>
    a.routeId && (a.id === clash.attackerId || a.id === clash.defenderId)));
}

/** An army is not shown as beaten until the blow lands. */
export function beforeContact(world:WorldSnapshot, arrived:boolean) {
  if (arrived) return world.activeArmies;
  return world.activeArmies.map(a => a.status==='routed' &&
    (a.falls || world.moment.clashes?.some(c=>c.attackerId===a.id || c.defenderId===a.id)) ? {...a,status:'holding' as const} : a);
}
