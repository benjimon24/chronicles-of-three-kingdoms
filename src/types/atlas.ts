import type {Art} from '../data/paintings';
export type FactionId = 'wei' | 'shu' | 'wu' | 'han' | 'jin' | 'contested';

export type FactionFamilyId = 'wei' | 'shu' | 'wu' | 'han';

export interface GeoPoint {
  type: 'Point';
  coordinates: [number, number];
}

export interface GeoLineString {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface GeoPolygon {
  type: 'Polygon';
  coordinates: [number, number][][];
}

export type GeoGeometry = GeoPoint | GeoLineString | GeoPolygon;

export interface GeoFeature<G extends GeoGeometry = GeoGeometry, P = Record<string, unknown>> {
  type: 'Feature';
  properties: P;
  geometry: G;
}

export interface GeoFeatureCollection<G extends GeoGeometry = GeoGeometry, P = Record<string, unknown>> {
  type: 'FeatureCollection';
  features: GeoFeature<G, P>[];
}

export interface BilingualName {
  en: string;
  zh: string;
}

export interface FactionDef {
  id: FactionId;
  family: FactionFamilyId;
  name: BilingualName;
  shortName: string;
  color: string;
  softTint: string;
  fillOpacity: number;
  borderColor: string;
  description: string;
}

export type EvidenceType =
  | 'documented'
  | 'disputed'
  | 'reconstructed'
  | 'literary'
  | 'unknown';

export type LocationCategory = 'fort' | 'capital' | 'city' | 'pass' | 'battlefield' | 'crossing' | 'camp' | 'depot';
export type LocationTier = 'national' | 'regional' | 'local';

export interface OwnershipSpan {
  startYear: number;
  endYear: number;
  factionId: FactionId;
  ruler?: BilingualName;
  note?: string;
}

export interface MapLocation {
  id: string;
  name: BilingualName;
  coordinates: [number, number]; // [lng, lat]
  category: LocationCategory;
  tier: LocationTier;
  province: BilingualName;
  strategicSignificance: string;
  ownershipHistory: OwnershipSpan[];
  keyBattles: { year: number; title: string; chapterId?: string }[];
  associatedCharacterIds: string[];
  chapterIds?: string[]; // If set, emphasized or revealed in these chapters at local zoom
}

export interface TemporalAffiliation {
  startYear: number;
  endYear: number;
  factionId: FactionId;
  subFaction?: BilingualName;
  title: string;
  status: 'active' | 'unaffiliated' | 'deceased';
}

export interface CharacterMilestone {
  year: number;
  dateLabel: string;
  summary: string;
  evidence: EvidenceType;
  locationId?: string;
  chapterId?: string;
}

export interface CharacterRelationship {
  targetId: string;
  type: 'ally' | 'rival' | 'commander' | 'sworn' | 'betrayal' | 'family';
  label: string;
  startYear: number;
  endYear?: number;
}

export interface HistoricalCharacter {
  id: string;
  name: BilingualName;
  courtesyName?: BilingualName;
  primaryGroup: FactionFamilyId; // Reference grouping per design plan roster
  lifespan: string;
  birthYear?: number;
  deathYear?: number;
  roleSummary: string;
  biography: string;
  personality: string;
  notablePossessions?: string[];
  literaryNote?: string;
  affiliations: TemporalAffiliation[];
  milestones: CharacterMilestone[];
  relationships: CharacterRelationship[];
}

export interface TerritoryZone {
  id: string;
  name: BilingualName;
  factionId: FactionId;
  subFaction?: BilingualName;
  certainty: 'defined' | 'uncertain' | 'disputed';
  note: string;
  coordinates: [number, number][][]; // GeoJSON Polygon rings
  /** People here follow a cause that does not rule the land yet, so it is drawn as a pale wash. */
  influence?: true;
  /** Grows from a point, or draws back to one, between two moments of the scene (0 is its start, 1 its end). */
  change?: { kind: 'spreads' | 'falls'; at: [number, number]; from: number; to: number };
}

/** Water let loose over dry ground, spreading from where the bank was cut. */
export type Flood = Pick<TerritoryZone, 'coordinates' | 'change'>;

export type RouteKind = 'march' | 'raid' | 'naval' | 'retreat' | 'flank';

export interface CampaignRoute {
  id: string;
  label: BilingualName;
  factionId: FactionId;
  kind: RouteKind;
  waypoints: [number, number][]; // [lng, lat][]
  curvature?: number; // signed offset for quadratic bezier feel
  followWaypoints?: boolean; // when true, trace waypoints directly (e.g., river channels) instead of curving
  commanderIds?: string[];
  summary: string;
  activeMomentIds?: string[]; // If omitted, shown for all moments in chapter
  highlightMomentIds?: string[]; // Emphasized on these moments
  troopEstimate?: string;
}

export type ArmyUnitKind = 'infantry' | 'cavalry' | 'navy' | 'supply' | 'garrison';
export type ArmyUnitStatus =
  | 'marching'
  | 'holding'
  | 'raiding'
  | 'besieging'
  | 'retreating'
  | 'routed'
  | 'sailing'
  | 'stationed';

export interface ArmyUnit {
  post?: string;
  id: string;
  name: BilingualName;
  factionId: FactionId;
  kind: ArmyUnitKind;
  commanderId?: string;
  commanderLabel: BilingualName;
  strengthLabel?: string;
  status: ArmyUnitStatus;
  /** Beaten or killed during this scene, so it stands unbroken until the blow lands. */
  falls?: true;
  position: [number, number]; // Anchor / fallback [lng, lat]
  routeId?: string; // If linked to an active route, animates smoothly along that curve
  routeProgress?: number; // Final normalized position [0..1] along route at this moment
  labelOffset?: [number, number]; // Optional [dx, dy] px offset to keep dense battlefields legible
  summary: string;
  evidence: EvidenceType;
}

export interface DiplomaticLink {
  id: string;
  label: string;
  from: [number, number];
  to: [number, number];
  kind: 'alliance' | 'rivalry' | 'vassal' | 'coup';
  factions: [FactionId, FactionId];
  summary: string;
  curvature?: number;
}

export interface HistoricalComparison {
  id: string;
  title: string;
  evidence: EvidenceType;
  romanceAccount: string;
  historicalAccount: string;
  sourceCitation: string;
  classicalExcerpt?: {
    source: string;
    zh: string;
    translation: string;
  };
  chapterId: string;
  momentId?: string;
}

export interface NarrativePerspective {
  id: string;
  label: string;
  factionId: FactionId | 'neutral';
  headline: string;
  summary: string;
  details: string;
}

export interface BattleClash {
  id: string;
  label: BilingualName;
  position: [number, number]; // [lng, lat] where engagement occurs
  attackerId?: string; // Matches ArmyUnit.id inside activeArmies
  defenderId?: string; // Matches ArmyUnit.id inside activeArmies
  attackerLabel: string;
  defenderLabel: string;
  outcome: string;
  summary: string;
  evidence: EvidenceType;
  labelOffset?: [number, number];
}

export interface MomentStep {
  order: number;
  label: string;
  text: string;
  focusCoord?: [number, number];
  armyId?: string;
  clashId?: string;
  routeId?: string;
}

export interface StoryMoment {
  illustration?: Art;
  id: string;
  order: number;
  dateLabel: string;
  year: number;
  title: BilingualName;
  novelRef?: string;
  focusCenter: [number, number];
  focusZoom: number;
  focusBounds?: [[number, number], [number, number]];
  evidence: EvidenceType;
  summary: string;
  steps?: MomentStep[];
  keyLocationIds: string[];
  keyCharacterIds: string[];
  perspectives: NarrativePerspective[];
  territoryOverrides?: TerritoryZone[]; // Optional updated territory polygons for this moment
  extraRoutes?: CampaignRoute[];
  armies?: ArmyUnit[];
  clashes?: BattleClash[];
}

export type EraId = 'han_collapse' | 'warlords' | 'three_kingdoms' | 'reunification';

export interface EraDef {
  id: EraId;
  label: string;
  rangeLabel: string;
  startYear: number;
  endYear: number;
}

export interface ChapterData {
  id: string;
  number: number;
  eraId: EraId;
  year: number;
  endYear: number;
  yearLabel: string;
  title: BilingualName;
  focusRegionLabel: string;
  primaryFactions: FactionId[];
  novelRef: string;
  isVerticalSlice?: boolean;
  overview: string;
  focusCenter: [number, number];
  focusZoom: number;
  focusBounds: [[number, number], [number, number]];
  territories: TerritoryZone[];
  routes: CampaignRoute[];
  diplomacy: DiplomaticLink[];
  moments: StoryMoment[];
  comparisons: HistoricalComparison[];
  featuredLocationIds: string[];
  featuredCharacterIds: string[];
}

export interface LayerVisibility {
  satellite: boolean;
  terrainAndRivers: boolean;
  territories: boolean;
  showSecondaryTerritories: boolean;
  cities: boolean;
  hanProvinces: boolean;
  passesAndLandmarks: boolean;
  campaignRoutes: boolean;
  armies: boolean;
  modernReference: boolean;
  placeNames: boolean;
}

export type ContextTab = 'story' | 'context' | 'index';
export type IndexSection = 'forces' | 'figures' | 'place' | 'territories';

export interface HoveredFeatureInfo {
  type: 'location' | 'territory' | 'route' | 'diplomacy' | 'army' | 'clash' | 'waterway';
  id: string;
  title: string;
  zh?: string;
  subtitle?: string;
  factionId?: FactionId;
  swatchColor?: string;
  badge?: string;
  meta?: string;
  point: { x: number; y: number };
}
