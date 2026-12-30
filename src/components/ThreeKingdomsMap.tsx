
import {summaryZh} from '../data/fieldZh';
import { FilmPlate } from './FilmPlate';
import { CampaignMap } from './CampaignMap';
import {translated,useChinese} from '../data/reader';
import { clashResult, orderLabel, routeMarks } from '../engine/battlefield';
import { cameraFrame, shots, travel } from '../engine/guanduFilm';
import { movementProgress } from '../data/guanduScenes';
import { siteZoom } from './iconStandards';
import { battleEffects } from '../engine/battleEffects';
import type { Playback } from '../engine/usePlayback';
import { arrangeMap } from './arrangeMap';
import { refineBorders } from '../geo/refineBorders';
import { banners, mapFaction } from '../data/mapPalette';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  GEO_LABELS_GEOJSON,
  GRATICULE_GEOJSON,
  HAN_PROVINCES_LABELS_GEOJSON,
  HAN_PROVINCES_LINES_GEOJSON,
  HISTORICAL_CANALS_GEOJSON,
  YELLOW_RIVER_HAN_COURSE_GEOJSON,
  splitModernYellowRiver,
  type RawRiverCollection,
} from '../data/geo/chinaBaseGeo';
import { CHINA_FULL_VIEW, FACTIONS, getFactionBorderColor, getFactionColor } from '../data/factions';
import { MAP_LOCATIONS } from '../data/locations';
import {
  buildCurvedArc,
  createHatchPatternData,
  getRouteTipArrow,
  interpolatePointAlongArc,
  sliceArcByProgress,
} from '../geo/geometry';
import { clashesOnMap, getClashedUnitIds, type WorldSnapshot } from '../engine/worldEngine';
import type {
  ArmyUnit,
  FactionFamilyId,
  FactionId,
  GeoFeature,
  GeoLineString,
  GeoPoint,
  GeoPolygon,
  HoveredFeatureInfo,
  LayerVisibility,
  MapLocation,
} from '../types/atlas';
import {
  ARMY_STATUS_LABELS,
  formatCompactStrength,
  getArmyUnitTier,
  renderArmyCounterSvg,
  renderMiniClashCounterSvg,
} from './armyIcons';
import { MapControlsOverlay } from './MapControlsOverlay';
import {
  PICTORIAL_LOCATION_CATEGORIES,
  createLocationBadgeImageData,
  sitePixels,
} from './locationIcons';

type GeoJSONSourceInput = Parameters<maplibregl.GeoJSONSource['setData']>[0];

// Explicit worker URL so Vite pre-bundling never breaks MapLibre v6 relative worker resolution
if (typeof window !== 'undefined' && typeof maplibregl.setWorkerUrl === 'function') {
  maplibregl.setWorkerUrl('/maplibre-gl-worker.js');
}

interface ThreeKingdomsMapProps {
  world: WorldSnapshot;
  layers: LayerVisibility;
  onToggleLayer: (key: keyof LayerVisibility) => void;
  factionFilter: FactionFamilyId | 'all';
  onChangeFactionFilter: (f: FactionFamilyId | 'all') => void;
  selectedLocationId: string | null;
  onSelectLocation: (locId: string) => void;
  selectedArmyId: string | null;
  onForces: (side:'han'|'wei'|'shu'|'court'|'both', unit?:string) => void;
  onSelectArmy: (armyId: string | null) => void;
  focusArmyTarget: { armyId: string; seq: number } | null;
  focusClashTarget: { clashId: string; seq: number } | null;
  focusCoordTarget: { coord: [number, number]; seq: number } | null;
  activeStepOrder: number | null;
  playback: Playback;
  selectedCharacterId: string | null;
  onSelectKeyFigure: (charId: string) => void;
  followedCharacterIds: string[];
  viewTarget: { mode: 'chapter' | 'moment' | 'full'; seq: number };
  onRequestFullChina: () => void;
  onRequestFocusChapter: () => void;
}

const FACTION_IDS: FactionId[] = ['wei', 'shu', 'wu', 'han', 'jin', 'contested'];

function createArrowImageData(color: string, size = 28): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new ImageData(size, size);

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = color;
  ctx.strokeStyle = '#0B0F14';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';

  // Pointing straight UP (north = 0 deg) so MapLibre `icon-rotate` aligns with bearing
  ctx.beginPath();
  ctx.moveTo(size / 2, 4);
  ctx.lineTo(size - 5, size - 6);
  ctx.lineTo(size / 2, size - 11);
  ctx.lineTo(5, size - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  return ctx.getImageData(0, 0, size, size);
}

function buildSmoothedWaterwayCollection(
  fc: typeof YELLOW_RIVER_HAN_COURSE_GEOJSON
) {
  return {
    type: 'FeatureCollection' as const,
    features: fc.features.map((feat) => ({
      ...feat,
      geometry: {
        ...feat.geometry,
        coordinates: buildCurvedArc(feat.geometry.coordinates, 0, 12),
      },
    })),
  };
}

function buildHighResAtlasStyle(): maplibregl.StyleSpecification {
  const smoothedHanYellowRiver = buildSmoothedWaterwayCollection(YELLOW_RIVER_HAN_COURSE_GEOJSON);
  const smoothedCanals = buildSmoothedWaterwayCollection(HISTORICAL_CANALS_GEOJSON);

  return {
    version: 8,
    name: 'Three Kingdoms High-Resolution Dark Atlas',
    sources: {
      graticule: { type: 'geojson', data: GRATICULE_GEOJSON },
      land: { type: 'geojson', data: '/geo/east_asia_land.geojson' },
      oceanMask: { type: 'geojson', data: '/geo/east_asia_ocean_mask.geojson' },
      countries: { type: 'geojson', data: '/geo/east_asia_countries.geojson' },
      chinaProvinces: { type: 'geojson', data: '/geo/china_provinces.geojson' },
      rivers: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      modernYellowRiver: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      historicalYellowRiver: { type: 'geojson', data: smoothedHanYellowRiver },
      historicalCanals: { type: 'geojson', data: smoothedCanals },
      lakes: { type: 'geojson', data: '/geo/east_asia_lakes.geojson' },
      terrainDem: {
        type: 'raster-dem',
        tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
        tileSize: 256,
        encoding: 'terrarium',
        maxzoom: 12,
      },
      hanProvinces: { type: 'geojson', data: HAN_PROVINCES_LINES_GEOJSON },
      territories: { type: 'geojson', tolerance: 0.08, data: { type: 'FeatureCollection', features: [] } },
      routes: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      routeArrows: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      clashes: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      locations: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
    },
    layers: [
      {
        id: 'ocean-bg',
        type: 'background',
        paint: { 'background-color': '#112C35' },
      },
      // High-res Natural Earth 50m land base
      {
        id: 'land-fill',
        type: 'fill',
        source: 'land',
        paint: { 'fill-color': '#907A5E' },
      },
      {
        id: 'countries-context-border',
        type: 'line',
        source: 'countries',
        paint: {
          'line-color': 'rgba(234,230,221,0.16)',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 0.7, 7, 1.1],
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 3.5, 0.75, 5.2, 0.35, 6.0, 0],
          'line-dasharray': [2, 2.5],
        },
      },
      // Faction territories (smoothed organic polygons clipped by ocean mask above!)
      {
        id: 'territory-defined-fill',
        type: 'fill',
        source: 'territories',
        filter: ['==', ['get', 'certainty'], 'defined'],
        paint: {
          'fill-color': ['get', 'color'],
          'fill-opacity': ['get', 'fillOpacity'],
          'fill-opacity-transition': { duration: 480 },
        },
      },
      {
        id: 'territory-uncertain-base',
        type: 'fill',
        source: 'territories',
        filter: ['!=', ['get', 'certainty'], 'defined'],
        paint: {
          'fill-color': ['get', 'color'],
          'fill-opacity': ['get', 'fillOpacity'],
          'fill-opacity-transition': { duration: 480 },
        },
      },
      {
        id: 'territory-uncertain-hatch',
        type: 'fill',
        source: 'territories',
        filter: ['!=', ['get', 'certainty'], 'defined'],
        paint: {
          'fill-pattern': ['get', 'hatchKey'],
          'fill-opacity': ['get', 'hatchOpacity'],
        },
      },
      // Shade the political pigment as well as the underlying land.
      {
        id: 'terrain-hillshade',
        type: 'hillshade',
        source: 'terrainDem',
        paint: {
          'hillshade-illumination-direction': 315,
          'hillshade-exaggeration': ['interpolate',['linear'],['zoom'],4,.48,7,.82,9,.68],
          'hillshade-highlight-color': '#F7DCAC',
          'hillshade-shadow-color': '#261910',
          'hillshade-accent-color': '#60442C',
        },
      },
      // Subtle international borders beneath territories — fade out completely at battle zoom
      {
        id: 'territory-casing',
        type: 'line',
        source: 'territories',
        filter: ['==', ['get', 'certainty'], 'defined'],
        layout: { 'line-join': 'round' },
        paint: {
          'line-color': '#352313',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 2.1, 8, 4.2],
          'line-opacity': ['*', 0.64, ['get', 'borderOpacity']],
        },
      },
      {
        id: 'territory-defined-border',
        type: 'line',
        source: 'territories',
        filter: ['==', ['get', 'certainty'], 'defined'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#F2D28A',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 0.85, 8, 1.65],
          'line-opacity': ['get', 'borderOpacity'],
        },
      },
      {
        id: 'territory-uncertain-border',
        type: 'line',
        source: 'territories',
        filter: ['!=', ['get', 'certainty'], 'defined'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': ['get', 'borderColor'],
          'line-width': 1.15,
          'line-dasharray': [2, 2.2],
          'line-opacity': ['get', 'borderOpacity'],
        },
      },
      // Inverted ocean mask cutout ABOVE hillshade & territories so ZERO faction colors bleed into seas
      {
        id: 'ocean-mask-cutout',
        type: 'fill',
        source: 'oceanMask',
        paint: {
          'fill-color': '#112C35',
          'fill-opacity': 1,
        },
      },
      // Subtle nautical graticule — only visible at national zoom so land battlefields stay clean
      {
        id: 'graticule-lines',
        type: 'line',
        source: 'graticule',
        paint: {
          'line-color': 'rgba(200,220,240,0.025)',
          'line-width': 0.9,
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 3.5, 1, 5.2, 0.45, 5.8, 0],
        },
      },
      // Crisp high-res Natural Earth 50m coastline finishing edge
      {
        id: 'land-coastline',
        type: 'line',
        source: 'land',
        layout: { 'line-join': 'round' },
        paint: {
          'line-color': '#C9B58B',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 0.95, 7, 1.5, 9.5, 2.1],
          'line-opacity': 0.9,
        },
      },
      // High-res Natural Earth 10m Rivers (scaled by `rank`: 1-3 major, 4 medium, 6-7 tributary)
      {
        id: 'rivers-casing',
        type: 'line',
        source: 'rivers',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#0A1624',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            3.5, ['step', ['get', 'rank'], 2.4, 4, 1.5, 6, 0.9],
            6.5, ['step', ['get', 'rank'], 4.8, 4, 3.0, 6, 1.8],
            9.5, ['step', ['get', 'rank'], 7.6, 4, 4.6, 6, 2.8],
          ],
          'line-opacity': 0.6,
        },
      },
      {
        id: 'rivers-core',
        type: 'line',
        source: 'rivers',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#70D3CE',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            3.5, ['step', ['get', 'rank'], 1.4, 4, 0.85, 6, 0.5],
            6.5, ['step', ['get', 'rank'], 2.8, 4, 1.7, 6, 1.0],
            9.5, ['step', ['get', 'rank'], 4.4, 4, 2.7, 6, 1.6],
          ],
          'line-opacity': [
            'interpolate',
            ['linear'],
            ['zoom'],
            3.5, ['step', ['get', 'rank'], 0.9, 5, 0.45],
            6.0, 0.88,
          ],
        },
      },
      // Eastern Han Yellow River northern channel (200 CE) — solid primary river matching upstream Huang
      {
        id: 'historical-yellow-river-casing',
        type: 'line',
        source: 'historicalYellowRiver',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#06101B',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 2.4, 6.5, 4.8, 9.5, 7.6],
          'line-opacity': 0.72,
        },
      },
      {
        id: 'historical-yellow-river-core',
        type: 'line',
        source: 'historicalYellowRiver',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#70D3CE',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 1.4, 6.5, 2.9, 9.5, 4.6],
          'line-opacity': 0.96,
        },
      },
      // Bian / Honggou Canal — thinner dashed teal-cyan overlay clearly distinguished from major rivers
      {
        id: 'historical-canals-casing',
        type: 'line',
        source: 'historicalCanals',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#0A1624',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.8, 8, 3.6],
          'line-opacity': 0.45,
        },
      },
      {
        id: 'historical-canals-core',
        type: 'line',
        source: 'historicalCanals',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#9CDBCB',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.0, 8, 2.0],
          'line-dasharray': [2.8, 2.2],
          'line-opacity': 0.85,
        },
      },
      // Post-1855 modern Yellow River downstream course — hidden unless Modern Reference is enabled
      {
        id: 'modern-yellow-river-line',
        type: 'line',
        source: 'modernYellowRiver',
        layout: { 'visibility': 'none', 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#CBD5E1',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.1, 8, 2.2],
          'line-dasharray': [1.6, 2.4],
          'line-opacity': 0.58,
        },
      },
      // High-res Natural Earth 50m Lakes
      {
        id: 'lakes-fill',
        type: 'fill',
        source: 'lakes',
        paint: {
          'fill-color': '#23545D',
          'fill-opacity': 0.95,
        },
      },
      {
        id: 'lakes-outline',
        type: 'line',
        source: 'lakes',
        paint: {
          'line-color': '#69B9B7',
          'line-width': 0.85,
          'line-opacity': 0.75,
        },
      },
      // Ancient Han 13 Provinces overlay
      {
        id: 'han-provinces-lines',
        type: 'line',
        source: 'hanProvinces',
        layout: { 'visibility': 'none' },
        paint: {
          'line-color': '#D97706',
          'line-width': 1.2,
          'line-dasharray': [5, 4],
          'line-opacity': 0.58,
        },
      },
      // Modern China reference overlay (real NE 10m admin-1 provinces + highlighted China border)
      {
        id: 'modern-provinces-lines',
        type: 'line',
        source: 'chinaProvinces',
        layout: { 'visibility': 'none' },
        paint: {
          'line-color': '#EAE6DD',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 0.85, 7, 1.25],
          'line-dasharray': [2, 2.6],
          'line-opacity': 0.45,
        },
      },
      {
        id: 'modern-china-border',
        type: 'line',
        source: 'countries',
        filter: ['==', ['get', 'id'], '156'],
        layout: { 'visibility': 'none', 'line-join': 'round' },
        paint: {
          'line-color': '#EAE6DD',
          'line-width': ['interpolate', ['linear'], ['zoom'], 3.5, 1.4, 7, 2.2],
          'line-opacity': 0.65,
        },
      },
      // Diplomatic links
      // Campaign routes (glow halo + solid/dashed core + arrowhead tip)
      {
        id: 'routes-glow',
        type: 'line',
        source: 'routes',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#241911',
          'line-width': ['case', ['get', 'highlighted'], 7, 5],
          'line-opacity': ['case', ['get', 'highlighted'], 0.76, 0.32],
        },
      },
      {
        id: 'routes-solid',
        type: 'line',
        source: 'routes',
        filter: ['==', ['get', 'isDashed'], false],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['get', 'borderColor'],
          'line-width': ['case', ['get', 'highlighted'], 3.8, 2.5],
          'line-opacity': ['get', 'opacity'],
        },
      },
      {
        id: 'routes-dashed',
        type: 'line',
        source: 'routes',
        filter: ['==', ['get', 'isDashed'], true],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['get', 'borderColor'],
          'line-width': ['case', ['get', 'highlighted'], 3.8, 2.4],
          'line-dasharray': [2.2, 1.8],
          'line-opacity': ['get', 'opacity'],
        },
      },
      {
        id: 'routes-arrows',
        type: 'symbol',
        source: 'routeArrows',
        layout: {
          'icon-image': ['get', 'arrowKey'],
          'icon-size': ['case', ['get', 'highlighted'], 0.85, 0.68],
          'icon-rotate': ['get', 'bearing'],
          'icon-rotation-alignment': 'map',
          'icon-allow-overlap': true,
          'icon-ignore-placement': true,
        },
        paint: {
          'icon-opacity': ['get', 'opacity'],
        },
      },
      // Tactical clash engagement lines linking attacking & defending units
      {
        id: 'clashes-lines-glow',
        type: 'line',
        source: 'clashes',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#F97316',
          'line-width': 5.5,
          'line-opacity': 0.24,
        },
      },
      {
        id: 'clashes-lines',
        type: 'line',
        source: 'clashes',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#FDE68A',
          'line-width': 1.8,
          'line-dasharray': [2.2, 1.8],
          'line-opacity': 0.9,
        },
      },
      // Followed character halo ring on map locations
      {
        id: 'location-followed-ring',
        type: 'circle',
        source: 'locations',
        filter: ['==', ['get', 'followed'], true],
        paint: {
          'circle-radius': 13,
          'circle-color': 'transparent',
          'circle-stroke-color': '#FDE68A',
          'circle-stroke-width': 2,
          'circle-stroke-opacity': 0.85,
        },
      },
      // Selected location halo ring
      {
        id: 'location-selected-ring',
        type: 'circle',
        source: 'locations',
        filter: ['==', ['get', 'selected'], true],
        paint: {
          'circle-radius': 12,
          'circle-color': ['get', 'color'],
          'circle-opacity': 0.25,
          'circle-stroke-color': '#EAE6DD',
          'circle-stroke-width': 2,
        },
      },
      // City / Capital dots (keep cities clean & compact so pictorial landmarks stand out)
      {
        id: 'location-icons',
        type: 'symbol',
        source: 'locations',
        layout: {
          'icon-image': ['get', 'iconKey'],
          'icon-size': ['interpolate', ['linear'], ['zoom'], siteZoom.min, siteZoom.scale, siteZoom.full, 1],
          'icon-allow-overlap': true,
          'icon-ignore-placement': true,
        },
        paint: {
          'icon-opacity': ['get', 'opacity'],
        },
      },
    ],
  };
}

export function ThreeKingdomsMap({
  world,
  layers,
  onToggleLayer,
  factionFilter,
  onChangeFactionFilter,
  selectedLocationId,
  onSelectLocation,
  selectedArmyId,
  onSelectArmy,
  onForces,
  focusArmyTarget,
  focusClashTarget,
  focusCoordTarget,
  activeStepOrder,
  playback,
  selectedCharacterId,
  onSelectKeyFigure,
  followedCharacterIds,
  viewTarget,
  onRequestFullChina,
  onRequestFocusChapter,
}: ThreeKingdomsMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const clashMarkersRef = useRef<maplibregl.Marker[]>([]);
  const stepBeaconRef = useRef<maplibregl.Marker | null>(null);
  const armyMarkersRef = useRef<
    {
      marker: maplibregl.Marker;
      army: ArmyUnit;
      routeCoords: [number, number][] | null;
    }[]
  >([]);
  const animRafRef = useRef<number | null>(null);

  const [mapReady, setMapReady] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(world.chapter.focusZoom);
  const [routeProgress, setRouteProgress] = useState(1);
  const [hovered, setHovered] = useState<HoveredFeatureInfo | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const tip = tooltipRef.current, surface = containerRef.current;
    if (!tip || !surface || !hovered) return;
    const {x,y} = hovered.point;
    const right = surface.clientWidth-tip.offsetWidth-8;
    const bottom = surface.clientHeight-tip.offsetHeight-8;
    const left = x+14 <= right ? x+14 : x-tip.offsetWidth-14;
    const top = y+14 <= bottom ? y+14 : y-tip.offsetHeight-14;
    tip.style.left = Math.max(8,Math.min(left,right))+'px';
    tip.style.top = Math.max(8,Math.min(top,bottom))+'px';
  },[hovered]);
  useEffect(()=>{setHovered(null);},[world.moment.id,activeStepOrder]);

  const onSelectLocationRef = useRef(onSelectLocation);
  onSelectLocationRef.current = onSelectLocation;
  const onForcesRef = useRef(onForces);
  onForcesRef.current = onForces;
  const onSelectArmyRef = useRef(onSelectArmy);
  onSelectArmyRef.current = onSelectArmy;

  // Locations associated with any currently followed character
  const followedLocationIds = useMemo(() => {
    const set = new Set<string>();
    for (const cid of followedCharacterIds) {
      const cState = world.characterStates[cid];
      if (!cState) continue;
      for (const m of cState.visibleMilestones) {
        if (m.locationId) set.add(m.locationId);
      }
    }
    return set;
  }, [followedCharacterIds, world.characterStates]);

  // Precompute route polylines (exact river centerlines when followWaypoints is set, else smooth Bezier arcs)
  const computedRoutes = useMemo(() => {
    return world.activeRoutes.map((route) => {
      const fullCoords = route.followWaypoints
        ? route.waypoints
        : buildCurvedArc(route.waypoints, route.curvature ?? 0.16, 30);
      return { route, fullCoords };
    });
  }, [world.activeRoutes]);

  const activeStep = useMemo(() => {
    if (activeStepOrder == null || !world.moment.steps?.length) return null;
    return world.moment.steps.find((s) => s.order === activeStepOrder) ?? null;
  }, [activeStepOrder, world.moment.steps]);

  // Initialize MapLibre once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container,
        style: buildHighResAtlasStyle(),
        center: world.chapter.focusCenter,
        zoom: world.chapter.focusZoom,
        minZoom: 3.4,
        maxZoom: 9.8,
        attributionControl: false,
        canvasContextAttributes: { preserveDrawingBuffer: true },
        dragRotate: false,
        pitchWithRotate: false,
      });
    } catch (err) {
      setWebglError(
        err instanceof Error
          ? err.message
          : 'WebGL is unavailable in this browser. Use the Index section to explore locations and campaigns.'
      );
      return;
    }

    mapRef.current = map;

    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 100, unit: 'metric' }),
      'bottom-right'
    );

    map.on('load', () => {
      // Load Natural Earth 10m rivers and separate post-1855 modern downstream Yellow River
      // so 200 CE chapters display a single historically accurate Yellow River channel.
      fetch('/geo/east_asia_rivers.geojson')
        .then((res) => (res.ok ? res.json() : null))
        .then((raw: RawRiverCollection | null) => {
          if (!raw || mapRef.current !== map) return;
          const { historicalRivers, modernYellowRiver } = splitModernYellowRiver(raw);
          const riverSrc = map.getSource('rivers') as maplibregl.GeoJSONSource | undefined;
          const modernSrc = map.getSource('modernYellowRiver') as maplibregl.GeoJSONSource | undefined;
          riverSrc?.setData(historicalRivers as unknown as GeoJSONSourceInput);
          modernSrc?.setData(modernYellowRiver as unknown as GeoJSONSourceInput);
        })
        .catch(() => {
          // Silently ignore transient fetch errors in restricted previews
        });

      // Register custom canvas hatch patterns for uncertain/disputed historical zones
      for (const [key, style] of Object.entries(banners)) {
        for (const cat of PICTORIAL_LOCATION_CATEGORIES) {
          const icon = 'loc-' + cat + '-' + key;
          if (!map.hasImage(icon)) map.addImage(icon, createLocationBadgeImageData(cat, style.borderColor), { pixelRatio: 2 });
        }
        if (!map.hasImage('arrow-' + key)) map.addImage('arrow-' + key, createArrowImageData(style.borderColor, 28));
      }
      for (const fid of FACTION_IDS) {
        const hatchKey = `hatch-${fid}`;
        if (!map.hasImage(hatchKey)) {
          map.addImage(hatchKey, createHatchPatternData(getFactionBorderColor(fid), 16, 1.5, 0.55));
        }
        const arrowKey = `arrow-${fid}`;
        if (!map.hasImage(arrowKey)) {
          map.addImage(arrowKey, createArrowImageData(getFactionBorderColor(fid), 28));
        }
        for (const cat of PICTORIAL_LOCATION_CATEGORIES) {
          const locKey = `loc-${cat}-${fid}`;
          if (!map.hasImage(locKey)) {
            map.addImage(locKey, createLocationBadgeImageData(cat, getFactionBorderColor(fid)), {
              pixelRatio: 2,
            });
          }
        }
      }
      setMapReady(true);
      setZoomLevel(map.getZoom());
    });

    map.on('error', (ev) => {
      // Gracefully ignore transient remote DEM tile errors so offline/restricted networks keep rendering crisp vector atlas
      const sourceId = (ev as { sourceId?: string }).sourceId;
      if (sourceId === 'terrainDem') return;
      console.warn('MapLibre error:', ev.error?.message || ev);
    });

    map.on('zoomend', () => {
      setZoomLevel(map.getZoom());
      map.triggerRepaint();
    });

    // Interactive cursor & click/hover handlers on WebGL layers
    const interactiveLayers = [
      'location-icons',
      'territory-defined-fill',
      'territory-uncertain-base',
      'routes-glow',
      'rivers-core',
      'historical-yellow-river-core',
      'historical-canals-core',
      'modern-yellow-river-line',
    ];
    // A WebGL feature under a DOM marker must not replace that marker’s tooltip.
    const overUnit = (e:maplibregl.MapMouseEvent) => {
      const target = e.originalEvent.target;
      return target instanceof Element && !!target.closest('[data-army-id], [data-clash-id]');
    };
    for (const lid of interactiveLayers) {
      map.on('mouseenter', lid, () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', lid, (e) => {
        if (overUnit(e)) return;
        map.getCanvas().style.cursor = '';
        setHovered(null);
      });
    }

    const handleLocationHover = (e: maplibregl.MapLayerMouseEvent) => {
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const p = f.properties as {
        id: string;
        en: string;
        zh: string;
        category: string;
        factionId: FactionId;
        ownerLabel: string;
      };
      setHovered({
        type: 'location',
        id: p.id,
        title: p.en,
        zh: p.zh,
        subtitle: p.ownerLabel || p.category,
        factionId: p.factionId,
        badge: p.category,
        point: { x: e.point.x, y: e.point.y },
      });
    };

    const handleLocationClick = (e: maplibregl.MapLayerMouseEvent) => {
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const id = (f.properties as { id: string }).id;
      onSelectLocationRef.current(id);
    };

    map.on('mousemove', 'location-icons', handleLocationHover);
    map.on('click', 'location-icons', handleLocationClick);

    map.on('mousemove', 'routes-glow', (e: maplibregl.MapLayerMouseEvent) => {
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const p = f.properties as {
        id: string;
        en: string;
        zh: string;
        kind: string;
        factionId: FactionId;
        summary: string;
      };
      setHovered({
        type: 'route',
        id: p.id,
        title: p.en,
        zh: p.zh,
        subtitle: p.summary,
        factionId: p.factionId,
        badge: p.kind,
        point: { x: e.point.x, y: e.point.y },
      });
    });

    map.on('mousemove', 'territory-defined-fill', (e: maplibregl.MapLayerMouseEvent) => {
      if (map.queryRenderedFeatures(e.point, { layers: ['location-icons', 'routes-glow'] }).length > 0) {
        return;
      }
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const p = f.properties as {
        id: string;
        en: string;
        zh: string;
        factionId: FactionId;
        certainty: string;
        note: string;
      };
      setHovered({
        type: 'territory',
        id: p.id,
        title: p.en,
        zh: p.zh,
        subtitle: p.note,
        factionId: p.factionId,
        badge: p.certainty === 'defined' ? 'Defined border' : 'Uncertain / Disputed',
        point: { x: e.point.x, y: e.point.y },
      });
    });

    map.on('mousemove', 'territory-uncertain-base', (e: maplibregl.MapLayerMouseEvent) => {
      if (map.queryRenderedFeatures(e.point, { layers: ['location-icons', 'routes-glow'] }).length > 0) {
        return;
      }
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const p = f.properties as {
        id: string;
        en: string;
        zh: string;
        factionId: FactionId;
        certainty: string;
        note: string;
      };
      setHovered({
        type: 'territory',
        id: p.id,
        title: p.en,
        zh: p.zh,
        subtitle: p.note,
        factionId: p.factionId,
        badge: 'Uncertain / Contested',
        point: { x: e.point.x, y: e.point.y },
      });
    });

    const handleWaterwayHover = (
      e: maplibregl.MapLayerMouseEvent,
      badgeLabel: string,
      swatchColor: string
    ) => {
      if (map.queryRenderedFeatures(e.point, { layers: ['location-icons', 'routes-glow'] }).length > 0) {
        return;
      }
      if (overUnit(e)) return;
      const f = e.features?.[0];
      if (!f) return;
      const p = f.properties as { id?: string; name?: string; zh?: string; note?: string };
      setHovered({
        type: 'waterway',
        id: p.id ?? badgeLabel,
        title: p.name || 'Waterway',
        zh: p.zh || undefined,
        subtitle: p.note || undefined,
        swatchColor,
        badge: badgeLabel,
        point: { x: e.point.x, y: e.point.y },
      });
    };

    map.on('mousemove', 'rivers-core', (e) => handleWaterwayHover(e, 'Major River', '#69B9B7'));
    map.on('mousemove', 'historical-yellow-river-core', (e) =>
      handleWaterwayHover(e, 'River · 200 CE Course', '#69B9B7')
    );
    map.on('mousemove', 'historical-canals-core', (e) =>
      handleWaterwayHover(e, 'Supply Canal', '#9CDBCB')
    );
    map.on('mousemove', 'modern-yellow-river-line', (e) =>
      handleWaterwayHover(e, 'Modern Reference (Post-1855)', '#CBD5E1')
    );

    const resizeObserver = new ResizeObserver(() => {
      setHovered(null);
      map.resize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      clashMarkersRef.current.forEach((m) => m.remove());
      clashMarkersRef.current = [];
      stepBeaconRef.current?.remove();
      stepBeaconRef.current = null;
      armyMarkersRef.current.forEach((entry) => entry.marker.remove());
      armyMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zh=useChinese();
  const {shot, playing, speed} = playback;
  const cinematic = Boolean(shot);
  useEffect(() => {
    if (mapReady && mapRef.current) return battleEffects(mapRef.current, playback, layers.campaignRoutes ? computedRoutes : []);
  }, [mapReady, shot, playing, speed, playback.revision, layers.campaignRoutes, computedRoutes]);

  // Animate campaign route draw-in on moment change (respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || cinematic) {
      setRouteProgress(1);
      return;
    }

    if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    const start = performance.now();
    const duration = world.chapter.id === 'ch04-guandu' ? 1450 : 650;
    setRouteProgress(0.08);

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // smooth ease-out cubic
      const eased = world.chapter.id === 'ch04-guandu' ? t*t*(3-2*t) : 1 - Math.pow(1 - t, 3);
      setRouteProgress(eased);
      if (t < 1) {
        animRafRef.current = requestAnimationFrame(step);
      }
    };
    animRafRef.current = requestAnimationFrame(step);

    return () => {
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    };
  }, [world.chapter.id, world.moment.id, activeStepOrder, cinematic]);

  // All movements in a shot share a clock, including simultaneous orders.
  const [tracing, setTrace] = useState<{shot: typeof shot; ratio: number}>({shot: undefined, ratio: 1});
  const trace = tracing.shot === shot ? tracing.ratio : .025;
  useEffect(() => {
    if (!shot?.step.routeId || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTrace({shot, ratio: 1});
      return;
    }
    const tick = () => {
      const elapsed = playback.elapsed();
      const ratio = travel(shot,elapsed);
      setTrace({shot, ratio: Math.max(.025, ratio)});
      if (ratio >= 1) window.clearInterval(timer);
    };
    const timer = window.setInterval(tick, 24);
    if (!playing) window.clearInterval(timer);
    tick();
    return () => window.clearInterval(timer);
  }, [shot, playing, speed, playback.revision]);

  // Fly camera when chapter/moment/full-china target changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (cinematic) return;
    if (viewTarget.mode === 'full') {
      map.fitBounds(CHINA_FULL_VIEW.bounds, {
        padding: { top: 64, bottom: 52, left: 48, right: 48 },
        duration: prefersReduced ? 0 : 1550,
      });
    } else if (viewTarget.mode === 'moment') {
      const selected = shots.find(s=>s.step === activeStep);
      map.flyTo({
        center: selected?.center ?? world.moment.focusCenter,
        zoom: selected ? selected.zoom - (map.getContainer().clientWidth < 580 ? .45 : 0) : world.moment.focusZoom,
        duration: prefersReduced ? 0 : 950,
        essential: true,
      });
    } else {
      map.flyTo({
        center: world.chapter.focusCenter,
        zoom: world.chapter.focusZoom,
        duration: prefersReduced ? 0 : 1450,
        essential: true,
      });
    }
  }, [viewTarget, cinematic, mapReady, world.chapter.focusCenter, world.chapter.focusZoom, world.moment.focusCenter, world.moment.focusZoom]);

  const borders = useMemo(() => refineBorders(world.territories), [world.territories]);

  // Sync GeoJSON sources (territories, diplomacy, routes, arrows, locations)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const territorySrc = map.getSource('territories') as maplibregl.GeoJSONSource | undefined;
    if (territorySrc) {
      const visibleTerritories = world.territories.filter(
        (tz) => layers.showSecondaryTerritories || !world.secondaryTerritoryIds.has(tz.id)
      );
      const features: GeoFeature<GeoPolygon>[] = visibleTerritories.map((tz) => {
        const fDef = mapFaction(tz.factionId, tz.id);
        const isSecondary = world.secondaryTerritoryIds.has(tz.id);
        const familyMatch = factionFilter === 'all' || fDef.family === factionFilter;
        const opacityScale = (familyMatch ? 1 : 0.2) * (isSecondary ? 0.58 : 1);
        return {
          type: 'Feature',
          properties: {
            id: tz.id,
            en: tz.name.en,
            zh: tz.name.zh,
            factionId: tz.factionId,
            certainty: tz.certainty,
            note: isSecondary ? `${tz.note} (Not directly engaged in this chapter.)` : tz.note,
            color: fDef.color,
            borderColor: fDef.borderColor,
            fillOpacity:
              (tz.certainty === 'defined' ? Math.min(0.70, fDef.fillOpacity * 2.5) : fDef.fillOpacity * 0.52) *
              opacityScale,
            hatchKey: `hatch-${tz.factionId}`,
            hatchOpacity: 0.25 * opacityScale,
            borderOpacity: (tz.certainty === 'defined' ? 0.9 : 0.57) * opacityScale,
          },
          geometry: {
            type: 'Polygon',
            coordinates: borders.get(tz.id) ?? tz.coordinates,
          },
        };
      });
      territorySrc.setData({ type: 'FeatureCollection', features } as unknown as GeoJSONSourceInput);
    }

    const routesSrc = map.getSource('routes') as maplibregl.GeoJSONSource | undefined;
    const arrowsSrc = map.getSource('routeArrows') as maplibregl.GeoJSONSource | undefined;
    if (routesSrc && arrowsSrc) {
      const routeFeatures: GeoFeature<GeoLineString>[] = [];
      const arrowFeatures: GeoFeature<GeoPoint>[] = [];

      for (const { route, fullCoords } of computedRoutes) {
        const fDef = mapFaction(route.factionId, route.id, route.commanderIds?.[0]);
        const familyMatch = factionFilter === 'all' || fDef.family === factionFilter;
        const isHighlighted =
          world.highlightedRouteIds.has(route.id) || activeStep?.routeId === route.id;
        const progress = movementProgress(route.id,cinematic ? trace : routeProgress);
        const partial = sliceArcByProgress(fullCoords, progress);
        if (partial.length < 2) continue;
        const opacity = familyMatch ? (isHighlighted ? 0.98 : 0.32) : 0.14;

        routeFeatures.push({
          type: 'Feature',
          properties: {
            id: route.id,
            en: route.label.en,
            zh: route.label.zh,
            kind: route.kind,
            factionId: route.factionId,
            summary: route.summary,
            borderColor: fDef.borderColor,
            isDashed: route.kind === 'raid' || route.kind === 'naval' || route.kind === 'retreat' || route.kind === 'flank',
            highlighted: isHighlighted,
            opacity,
          },
          geometry: {
            type: 'LineString',
            coordinates: partial,
          },
        });

        const tip = getRouteTipArrow(partial);
        const marks = world.chapter.id === 'ch04-guandu' && isHighlighted
          ? routeMarks(partial, p=>map.project(p), route.kind === 'retreat')
          : [];
        if (tip) marks.push(tip);
        for (const [index, mark] of marks.entries()) {
          arrowFeatures.push({
            type: 'Feature',
            properties: {
              id: `${route.id}-arrow-${index}`,
              arrowKey: `arrow-${fDef.banner ?? route.factionId}`,
              bearing: mark.bearing,
              highlighted: isHighlighted,
              opacity,
            },
            geometry: {
              type: 'Point',
              coordinates: mark.point,
            },
          });
        }
      }

      routesSrc.setData({ type: 'FeatureCollection', features: routeFeatures } as unknown as GeoJSONSourceInput);
      arrowsSrc.setData({ type: 'FeatureCollection', features: arrowFeatures } as unknown as GeoJSONSourceInput);
    }

    const locSrc = map.getSource('locations') as maplibregl.GeoJSONSource | undefined;
    if (locSrc) {
      const keyLocationIds = new Set(world.moment.keyLocationIds);
      const visibleLocs = MAP_LOCATIONS.filter((loc) =>
        shouldShowLocation(loc, world.chapter.id, zoomLevel, layers, keyLocationIds, selectedLocationId)
      );
      const features: GeoFeature<GeoPoint>[] = visibleLocs.map((loc) => {
        const owner = world.locationOwners[loc.id];
        const fId: FactionId = owner?.factionId ?? 'han';
        const fDef = mapFaction(fId, owner?.ruler?.en.toLowerCase().replaceAll(' ', '-') ?? '');
        const familyMatch = factionFilter === 'all' || fDef.family === factionFilter;
        return {
          type: 'Feature',
          properties: {
            id: loc.id,
            en: loc.name.en,
            zh: loc.name.zh,
            category: loc.category,
            iconKey: `loc-${loc.category}-${fDef.banner ?? fId}`,
            factionId: fId,
            ownerLabel: owner?.ruler
              ? `${fDef.shortName} · ${owner.ruler.en} (${owner.ruler.zh})`
              : fDef.name.en,
            color: getFactionColor(fId),
            opacity: familyMatch ? 1 : 0.28,
            selected: selectedLocationId === loc.id,
            followed: followedLocationIds.has(loc.id),
          },
          geometry: {
            type: 'Point',
            coordinates: loc.coordinates,
          },
        };
      });
      locSrc.setData({ type: 'FeatureCollection', features } as unknown as GeoJSONSourceInput);
    }
  }, [
    mapReady,
    world,
    computedRoutes,
    cinematic,
    trace,
    activeStep,
    routeProgress,
    factionFilter,
    selectedLocationId,
    followedLocationIds,
    zoomLevel,
    layers,
  ]);

  // Toggle independent MapLibre layer visibility
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const setVis = (ids: string[], visible: boolean) => {
      for (const id of ids) {
        if (map.getLayer(id)) {
          map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
        }
      }
    };

    setVis(
      [
        'terrain-hillshade',
        'rivers-casing',
        'rivers-core',
        'historical-yellow-river-casing',
        'historical-yellow-river-core',
        'historical-canals-casing',
        'historical-canals-core',
        'lakes-fill',
        'lakes-outline',
      ],
      layers.terrainAndRivers
    );
    setVis(['territory-defined-fill', 'territory-uncertain-base', 'territory-uncertain-hatch', 'territory-casing', 'territory-defined-border', 'territory-uncertain-border'], layers.territories);
    setVis(['routes-glow', 'routes-solid', 'routes-dashed', 'routes-arrows'], layers.campaignRoutes);
    setVis(['clashes-lines-glow', 'clashes-lines'], layers.armies);
    setVis(['han-provinces-lines'], layers.hanProvinces);
    setVis(['modern-provinces-lines', 'modern-china-border', 'modern-yellow-river-line'], layers.modernReference);
    setVis(['location-icons', 'location-selected-ring', 'location-followed-ring'], layers.cities || layers.passesAndLandmarks);
  }, [layers, mapReady]);

  // Sync crisp bilingual HTML Markers (no remote PBF font server needed!)
  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    // Clear previous markers cleanly
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // 1. Sea / Region / River cartographic labels (national/regional scale)
    if (layers.terrainAndRivers) {
      for (const feat of GEO_LABELS_GEOJSON.features) {
        const props = feat.properties as { en: string; zh: string; kind: 'sea' | 'region' | 'river' };
        const coords = feat.geometry.coordinates;
        if (props.kind === 'region' && zoomLevel >= 6.8) continue;
        if (props.kind === 'sea' && zoomLevel >= 6.6) continue;

        const el = document.createElement('div');
        el.className = 'pointer-events-none select-none whitespace-nowrap text-center leading-tight';
        if (props.kind === 'sea') {
          el.innerHTML = `<div style="font-size:10px;letter-spacing:0.2em;color:rgba(130,170,205,0.48);font-weight:500;">${props.en}</div><div style="font-family:var(--font-tc);font-size:10px;color:rgba(130,170,205,0.34);">${props.zh}</div>`;
        } else if (props.kind === 'river') {
          el.innerHTML = `<div style="font-size:10px;font-style:italic;color:rgba(120,178,220,0.75);text-shadow:0 1px 4px #090D12;">${props.en} <span style="font-family:var(--font-tc);font-style:normal;">${props.zh}</span></div>`;
        } else {
          el.innerHTML = `<div style="font-size:10px;letter-spacing:0.12em;color:rgba(218,210,192,0.42);text-transform:uppercase;">${props.en}</div>`;
        }
        markersRef.current.push(
          new maplibregl.Marker({ subpixelPositioning: true, element: el, anchor: 'center' }).setLngLat(coords).addTo(map)
        );
      }
    }

    // 2. Ancient Han 13 Provinces labels when layer is enabled
    if (layers.hanProvinces) {
      for (const feat of HAN_PROVINCES_LABELS_GEOJSON.features) {
        const props = feat.properties as { en: string; zh: string };
        const coords = feat.geometry.coordinates;
        const el = document.createElement('div');
        el.className = 'pointer-events-none select-none whitespace-nowrap';
        el.innerHTML = `<div style="font-size:10px;letter-spacing:0.08em;color:rgba(251,191,36,0.72);text-shadow:0 1px 5px #090D12;font-weight:600;">${props.en} <span style="font-family:var(--font-tc);font-weight:500;">${props.zh}</span></div>`;
        markersRef.current.push(
          new maplibregl.Marker({ subpixelPositioning: true, element: el, anchor: 'center' }).setLngLat(coords).addTo(map)
        );
      }
    }

    function banner(side?:'han'|'wei') {
      if (!side) return document.createElement('div');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.forceSide = side;
      button.dataset.crest = side === 'han' ? '袁' : '曹';
      button.setAttribute('aria-label', (side === 'han' ? 'Yuan Shao' : 'Cao Cao') + ' forces');
      button.title = 'Inspect forces on the field';
      button.addEventListener('click', ev => {ev.stopPropagation(); onForcesRef.current(side);});
      return button;
    }

    // Use hand-placed anchors so concave realms keep their names on land.
    if (layers.territories && zoomLevel < 6) {
      const anchors: Record<string, [number, number]> = {
        'liu-xu':[117.74,34.98], 'dz-west': [107.8, 35.1], 'north-yuan': [115, 38], 'cao-central-200': [114, 33],
        'wei-tripartite': [112, 36], 'wu-tripartite': [117, 28], 'shu-tripartite': [104, 31],
        'wu-208': [118, 30], 'wei-north-208': [113, 37], 'jin-280': [111, 35],
      };
      for (const zone of world.territories) {
        const anchor = anchors[zone.id];
        if (!anchor || (!layers.showSecondaryTerritories && world.secondaryTerritoryIds.has(zone.id))) continue;
        const faction = FACTIONS[zone.factionId];
        if (factionFilter !== 'all' && faction.family !== factionFilter) continue;
        const name = zone.id === 'cao-central-200' ? { en: 'Cao Cao', zh: '曹操' } : zone.subFaction ?? faction.name;
        const el = banner(world.chapter.id === 'ch04-guandu' ? (zone.id === 'north-yuan' ? 'han' : zone.id === 'cao-central-200' ? 'wei' : undefined) : undefined);
        el.dataset.priority = '2';
        el.className = 'atlas-banner pointer-events-none select-none whitespace-nowrap';
        el.textContent = name.zh;
        const english = document.createElement('small');
        english.textContent = name.en;
        el.append(english);
        markersRef.current.push(new maplibregl.Marker({ subpixelPositioning: true, element: el }).setLngLat(anchor).addTo(map));
      }
    }

    // 2b. Restrained tactical geography labels for Guandu (200 CE river course, canal & rival banks)
    if ((layers.terrainAndRivers || layers.territories) && world.chapter.id === 'ch04-guandu' && world.moment.order>=4 && zoomLevel >= 6.0) {
      const guanduGeoLabels: {
        coord: [number, number];
        html: string;
      }[] = [
        {
          coord: [115.22, 36.02],
          html: `<div style="transform:rotate(-32deg);font-size:11.5px;font-style:italic;letter-spacing:0.04em;color:rgba(134,202,245,0.92);font-weight:500;text-shadow:0 1px 5px #090D12;">Yellow River (200 CE) <span style="font-family:var(--font-tc);font-style:normal;">黃河故道</span></div>`,
        },
        {
          coord: [114.84, 34.47],
          html: `<div style="transform:rotate(21deg);font-size:11.5px;font-style:italic;letter-spacing:0.04em;color:rgba(125,200,234,0.88);text-shadow:0 1px 5px #090D12;">Bian Canal <span style="font-family:var(--font-tc);font-style:normal;">汴水</span></div>`,
        },
        {
          coord: [113.72, 35.62],
          html: `<div class="atlas-banner">袁紹<small>Yuan Shao</small></div>`,
        },
        {
          coord: [114.83, 34.34],
          html: `<div class="atlas-banner">曹操<small>Cao Cao</small></div>`,
        },
      ];
      if (layers.modernReference) {
        guanduGeoLabels.push({
          coord: [115.24, 35.38],
          html: `<div style="transform:rotate(-38deg);font-size:10.5px;font-style:italic;letter-spacing:0.02em;color:rgba(203,213,225,0.72);text-shadow:0 1px 5px #090D12;">Modern Yellow River (post-1855)</div>`,
        });
      }
      for (const lbl of guanduGeoLabels) {
        if (!layers.terrainAndRivers && !lbl.html.includes('atlas-banner')) continue;
        if (lbl.html.includes('atlas-banner') && (!layers.territories ||
          (factionFilter !== 'all' && factionFilter !== (lbl.html.includes('袁紹') ? 'han' : 'wei')))) continue;
        const el = banner(lbl.html.includes('atlas-banner') ? (lbl.html.includes('袁紹') ? 'han' : 'wei') : undefined);
        el.className = 'pointer-events-none select-none whitespace-nowrap';
        el.dataset.priority = lbl.html.includes('atlas-banner') ? '2' : '0';
        el.innerHTML = lbl.html;
        markersRef.current.push(
          new maplibregl.Marker({ subpixelPositioning: true, element: el, anchor: 'center' }).setLngLat(lbl.coord).addTo(map)
        );
      }
    }

    // 3. Bilingual Location labels (semantic zoom + clickable button for accessibility!)
    const activeChapterLocs = new Set(world.moment.keyLocationIds);
    const visibleLocs = MAP_LOCATIONS.filter((loc) =>
      shouldShowLocation(loc, world.chapter.id, zoomLevel, layers, activeChapterLocs, selectedLocationId)
    );

    for (const loc of visibleLocs) {
      // Avoid cluttering national zoom with secondary regional labels unless part of active moment
      if (zoomLevel < 4.7 && loc.tier === 'regional' && !activeChapterLocs.has(loc.id)) continue;

      const owner = world.locationOwners[loc.id];
      const fId = owner?.factionId ?? 'han';
      const borderColor = mapFaction(fId, owner?.ruler?.en.toLowerCase().replaceAll(' ', '-') ?? '').borderColor;
      const isKey = activeChapterLocs.has(loc.id);
      const isSelected = selectedLocationId === loc.id;
      const fDef = FACTIONS[fId] ?? FACTIONS.han;
      const familyMatch = factionFilter === 'all' || fDef.family === factionFilter;

      const wrapper = document.createElement('div');
      wrapper.className = 'pointer-events-none';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `${loc.name.en} (${loc.name.zh}), ${loc.category}`);
      btn.className =
        'pointer-events-auto cursor-pointer select-none whitespace-nowrap transition-opacity focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EAE6DD] rounded px-1.5 py-0.5';

      wrapper.dataset.site = loc.id;
      wrapper.dataset.symbolSize = String(sitePixels(loc.category));
      wrapper.dataset.priority = isSelected ? '5' : isKey ? '3' : loc.category === 'capital' ? '2' : '1';
      const pillBg = isSelected
        ? 'background:rgba(234,230,221,0.95);color:#0B0F14;'
        : isKey
        ? `background:rgba(11,15,20,0.88);border:1px solid ${borderColor}77;color:#EAE6DD;`
        : 'background:rgba(11,15,20,0.68);color:#DCD7CC;';

      btn.setAttribute(
        'style',
        `display:inline-block; ${pillBg} opacity: ${familyMatch ? 1 : 0.32}; text-shadow: ${isSelected ? 'none' : '0 1px 4px #090D12'};`
      );
      btn.innerHTML = `<span style="font-size:${loc.category === 'capital' || isKey ? '12.5px' : '11.5px'};font-weight:${loc.category === 'capital' || isKey ? '600' : '500'};">${loc.name.en}</span> <span style="font-family:var(--font-tc);font-size:11px;opacity:0.84;">${loc.name.zh}</span>`;
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelectLocationRef.current(loc.id);
      });
      wrapper.appendChild(btn);

      markersRef.current.push(
        new maplibregl.Marker({ subpixelPositioning: true, element: wrapper, anchor: 'center' })
          .setLngLat(loc.coordinates)
          .addTo(map)
      );
    }

  }, [mapReady, world, zoomLevel, layers, factionFilter, selectedLocationId]);

  // Fast lookup map for route curved coordinates
  // Keep an approaching unit visible along its route until it reaches the defense.
  const arrived = (cinematic ? trace : routeProgress) >= 1;
  const visibleClashes = useMemo(() => clashesOnMap(world, arrived), [world, arrived]);

  const routeCoordsById = useMemo(() => {
    const map = new Map<string, [number, number][]>();
    for (const { route, fullCoords } of computedRoutes) {
      map.set(route.id, fullCoords);
    }
    return map;
  }, [computedRoutes]);

  // 5. Build crisp tactical Army Unit markers (created per moment/zoom/filter, smoothly moved on rAF!)
  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    armyMarkersRef.current.forEach((e) => e.marker.remove());
    armyMarkersRef.current = [];

    if (!layers.armies) return;

    const keyCharSet = new Set(world.moment.keyCharacterIds);
    const clashedUnitIds = getClashedUnitIds(visibleClashes, world.activeArmies);


    for (const army of world.activeArmies) {
      // Avoid duplicate icons: armies actively engaged in a BattleClash render inside the side-by-side clash lockup
      if (clashedUnitIds.has(army.id)) continue;

      const fDef = mapFaction(army.factionId, army.id, army.commanderId);
      const familyMatch = factionFilter === 'all' || fDef.family === factionFilter;
      const isKeyFigure = Boolean(army.commanderId && keyCharSet.has(army.commanderId));
      const isCharHighlighted = Boolean(selectedCharacterId && army.commanderId === selectedCharacterId);
      const isSelected = selectedArmyId === army.id || isCharHighlighted;
      const isRouted = army.status === 'routed';
      const isRetreating = army.status === 'retreating';
      const isAlert = army.status === 'raiding' || army.status === 'besieging';
      const routeCoords = army.routeId ? routeCoordsById.get(army.routeId) ?? null : null;
      const tier = getArmyUnitTier(army.strengthLabel);
      const compactStrength = formatCompactStrength(army.strengthLabel);


      const wrapper = document.createElement('div');
      const order = orderLabel(army, world.activeRoutes.find(r=>r.id===army.routeId));
      const title = zh ? ({March:'行軍',Defend:'防守',Siege:'圍攻',Attack:'進攻',Retreat:'撤退',Routed:'潰敗',Guard:'駐守',Sail:'航行',Surrender:'歸降',Defect:'投奔'} as Record<string,string>)[order] : order;
      wrapper.dataset.order = order;
      wrapper.setAttribute('data-army-id', army.id);
      wrapper.dataset.side = army.factionId;
      wrapper.dataset.commander = zh?army.commanderLabel.zh:army.commanderLabel.en;
      wrapper.setAttribute('data-army-status', army.status);
      wrapper.className = 'group relative cursor-pointer select-none focus:outline-none';
      wrapper.style.opacity = familyMatch ? (isRouted ? '0.94' : '1') : '0.24';
      wrapper.style.zIndex = isSelected ? '30' : isAlert ? '24' : isRouted ? '22' : '18';

      const borderCol = isSelected ? '#FDE68A' : isRouted ? '#F87171' : isRetreating ? '#FDBA74' : fDef.borderColor;
      const counterSvg = renderArmyCounterSvg(
        'command',
        fDef.color,
        fDef.borderColor,
        army.status,
        tier,
        isSelected,
        isKeyFigure
      );

      const pulseHtml = isAlert || isCharHighlighted
        ? `<span class="army-pulse-ring pointer-events-none absolute inset-0 rounded-md" style="border:1.5px solid ${isSelected ? '#FDE68A' : fDef.borderColor};"></span>`
        : '';

      const tiltStyle = isRouted ? 'transform:rotate(-8deg);' : '';
      wrapper.dataset.priority = isSelected ? '5' : !familyMatch ? '0' : isKeyFigure ? '3' : '2';
      wrapper.dataset.dx = String(army.labelOffset?.[0] ?? 0);
      wrapper.dataset.dy = String(army.labelOffset?.[1] ?? 24);
      const statusChipHtml = world.chapter.id === 'ch04-guandu' || isRouted || isRetreating
        ? `<span class="unit-order">${title}</span>` : '';
      const strengthHtml = compactStrength
        ? `<span style="margin-left:4px;font-family:var(--font-mono);font-size:10.5px;color:#CFCBC1;opacity:0.88;">${compactStrength}</span>`
        : '';

      const labelHtml = `<div data-map-label class="pointer-events-auto absolute left-1/2 top-1/2 whitespace-nowrap rounded px-1.5 py-0.5 text-[11.5px] leading-tight shadow-md flex items-center"
            style="transform:translate(-50%, -50%);background:${isRouted ? 'rgba(30,14,16,0.94)' : 'rgba(10,14,20,0.92)'};border:1px solid ${borderCol}88;color:${isRouted ? '#FECACA' : '#EAE6DD'};font-weight:600;">
            <span>${zh?army.commanderLabel.zh:army.commanderLabel.en}</span>${strengthHtml}${statusChipHtml}<span data-stack-label></span>
          </div>`;

      wrapper.innerHTML = `
        <div class="relative flex items-center justify-center">
          ${pulseHtml}
          <button type="button" data-soldier class="${isRouted ? 'army-routed-ring' : ''}" style="${tiltStyle}line-height:0;">
            ${counterSvg}
          </button>
          ${labelHtml}
        </div>
      `;

      const soldier = wrapper.querySelector<HTMLButtonElement>('[data-soldier]')!;
      soldier.setAttribute('aria-label', `${army.name.en} (${army.name.zh}), commanded by ${army.commanderLabel.en}, ${ARMY_STATUS_LABELS[army.status]}`);
      const initialPos: [number, number] = routeCoords
        ? interpolatePointAlongArc(routeCoords, (army.routeProgress ?? 1) * movementProgress(army.routeId!, cinematic ? trace : routeProgress)).point
        : army.position;

      wrapper.addEventListener('mouseenter', (ev) => {
        if (wrapper.dataset.stackCount) return;
        const rect = containerRef.current?.getBoundingClientRect();
        const x = rect ? ev.clientX - rect.left : 200;
        const y = rect ? ev.clientY - rect.top : 200;
        setHovered({
          type: 'army',
          id: army.id,
          title: wrapper.dataset.stackNames ?? army.name.en,
          zh: army.name.zh,
          factionId: army.factionId,
          badge: wrapper.dataset.stackCount ? `${wrapper.dataset.stackCount} nearby armies` : `${ARMY_STATUS_LABELS[army.status]} · ${army.kind}`,
          meta: `${army.commanderLabel.en} (${army.commanderLabel.zh})${army.strengthLabel ? ` · ${army.strengthLabel}` : ''}`,
          subtitle: zh?summaryZh[army.summary] ?? army.summary:army.summary,
          point: { x, y },
        });
      });

      wrapper.addEventListener('mousemove', (ev) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        setHovered((prev) => (prev && prev.id === army.id ? { ...prev, point: { x, y } } : prev));
      });

      wrapper.addEventListener('mouseleave', () => {
        setHovered((prev) => (prev && prev.id === army.id ? null : prev));
      });

      wrapper.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setHovered(null);
        const row = ev.target instanceof Element ? ev.target.closest<HTMLElement>('[data-member]') : null;
        const id = row?.dataset.member ?? army.id;
        if (world.chapter.id === 'ch04-guandu') onForcesRef.current(army.id==='court'?'court':army.factionId==='shu'?'shu':army.factionId==='han'?'han':'wei', id);
        else onSelectArmyRef.current(id);
      });

      const marker = new maplibregl.Marker({ subpixelPositioning: true, element: wrapper, anchor: 'center' })
        .setLngLat(initialPos)
        .addTo(map);

      armyMarkersRef.current.push({ marker, army, routeCoords });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, world.chapter.id, world.moment.id, visibleClashes, world.moment.keyCharacterIds, world.activeArmies, routeCoordsById, zh, layers.armies, factionFilter, selectedArmyId, selectedCharacterId]);

  // Glide route-linked army markers smoothly as routeProgress animates (zero DOM recreation!)
  useLayoutEffect(() => {
    for (const entry of armyMarkersRef.current) {
      if (!entry.routeCoords) continue;
      const moving = !!shot && world.highlightedRouteIds.has(entry.army.routeId ?? '');
      const targetProgress = (entry.army.routeProgress ?? 1) * movementProgress(entry.army.routeId!, moving ? trace : routeProgress);
      const { point } = interpolatePointAlongArc(entry.routeCoords, targetProgress);
      entry.marker.setLngLat(point);
    }
  }, [routeProgress, trace, shot, zoomLevel, mapReady, layers.armies, world, factionFilter, selectedArmyId, selectedCharacterId]);

  // 6. Tactical Battle Clash markers (merges both opposing armies into one crisp side-by-side versus lockup)
  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    clashMarkersRef.current.forEach((m) => m.remove());
    clashMarkersRef.current = [];

    const clashes = visibleClashes ?? [];
    const clashSrc = map.getSource('clashes') as maplibregl.GeoJSONSource | undefined;
    // Both opposing armies are merged into the clash lockup, so no duplicate dashed spider lines are needed
    clashSrc?.setData({ type: 'FeatureCollection', features: [] } as unknown as GeoJSONSourceInput);

    if (!layers.armies || clashes.length === 0) {
      return;
    }

    for (const clash of clashes) {
      const attackerUnit = clash.attackerId
        ? world.activeArmies.find((a) => a.id === clash.attackerId)
        : undefined;
      const defenderUnit = clash.defenderId
        ? world.activeArmies.find((a) => a.id === clash.defenderId)
        : undefined;

      const atkSelected = Boolean(
        attackerUnit &&
          (selectedArmyId === attackerUnit.id ||
            (selectedCharacterId && attackerUnit.commanderId === selectedCharacterId))
      );
      const defSelected = Boolean(
        defenderUnit &&
          (selectedArmyId === defenderUnit.id ||
            (selectedCharacterId && defenderUnit.commanderId === selectedCharacterId))
      );

      const atkFamily = attackerUnit ? (FACTIONS[attackerUnit.factionId] ?? FACTIONS.han).family : null;
      const defFamily = defenderUnit ? (FACTIONS[defenderUnit.factionId] ?? FACTIONS.han).family : null;
      const familyMatch =
        factionFilter === 'all' || atkFamily === factionFilter || defFamily === factionFilter;

      const attackerSvg = attackerUnit
        ? renderMiniClashCounterSvg(
            'command',
            mapFaction(attackerUnit.factionId, attackerUnit.id, attackerUnit.commanderId).color,
            atkSelected ? '#FDE68A' : mapFaction(attackerUnit.factionId, attackerUnit.id, attackerUnit.commanderId).borderColor,
            attackerUnit.status,
            false
          )
        : '';
      const defenderSvg = defenderUnit
        ? renderMiniClashCounterSvg(
            'command',
            mapFaction(defenderUnit.factionId, defenderUnit.id, defenderUnit.commanderId).color,
            defSelected ? '#FDE68A' : mapFaction(defenderUnit.factionId, defenderUnit.id, defenderUnit.commanderId).borderColor,
            defenderUnit.status,
            true
          )
        : '';

      const container = document.createElement('div');
      container.setAttribute('data-clash-id', clash.id);
      container.className = 'atlas-clash group relative select-none';
      container.style.zIndex = atkSelected || defSelected ? '32' : '28';
      container.style.opacity = familyMatch ? '1' : '0.26';

      container.dataset.priority = atkSelected || defSelected ? '6' : '4';
      function sideName(unit:ArmyUnit, role:string) {
        const color = mapFaction(unit.factionId,unit.id,unit.commanderId).borderColor;
        return '<span class="clash-name" style="color:'+color+'"><b>'+(zh?unit.commanderLabel.zh:unit.commanderLabel.en)+'</b><small>'+(zh?(role==='Attacker'?'攻方':'守方'):role)+'</small></span>';
      }
      const atkRoutedBadge =
        attackerUnit?.status === 'routed'
          ? `<span style="position:absolute;top:-9px;left:0;padding:0 3px;border-radius:2px;background:#450A0A;border:1px solid #EF4444CC;color:#FCA5A5;font-size:7.5px;letter-spacing:0.04em;font-weight:700;line-height:11px;white-space:nowrap;">${zh?'潰敗':'ROUTED'}</span>`
          : '';
      const defRoutedBadge =
        defenderUnit?.status === 'routed'
          ? `<span style="position:absolute;top:-9px;right:0;padding:0 3px;border-radius:2px;background:#450A0A;border:1px solid #EF4444CC;color:#FCA5A5;font-size:7.5px;letter-spacing:0.04em;font-weight:700;line-height:11px;white-space:nowrap;">${zh?'潰敗':'ROUTED'}</span>`
          : '';

      container.innerHTML = `
        <div class="relative flex flex-col items-center">
          <div
            class="clash-pair relative flex items-center gap-1 rounded-md px-1 py-0.5"
            style="${attackerSvg || defenderSvg ? 'background:rgba(16,11,10,0.86);border:1px solid rgba(249,115,22,0.58);box-shadow:0 4px 16px rgba(0,0,0,0.75),0 0 12px rgba(249,115,22,0.24);backdrop-filter:blur(4px);' : ''}"
          >
            ${atkRoutedBadge}
            ${defRoutedBadge}
            ${
              attackerUnit
                ? `<button type="button" data-clash-unit="${attackerUnit.id}" aria-label="${attackerUnit.name.en}, commanded by ${attackerUnit.commanderLabel.en}, ${ARMY_STATUS_LABELS[attackerUnit.status]}" class="relative shrink-0 cursor-pointer rounded focus:outline-none transition-transform hover:scale-110" style="${atkSelected ? 'box-shadow:0 0 0 1.8px #FDE68A;' : ''}">${attackerSvg}${sideName(attackerUnit,'Attacker')}</button>`
                : ''
            }
            <button type="button" data-clash-center="${clash.id}" aria-label="Clash: ${clash.label.en} (${clash.label.zh}). ${clash.attackerLabel} vs ${clash.defenderLabel}. ${clash.outcome}" class="relative flex items-center justify-center shrink-0 cursor-pointer focus:outline-none transition-transform hover:scale-110">
              <span class="attack-direction" aria-hidden="true">⟶</span>
              <span class="clash-pulse-ring pointer-events-none absolute inset-0 rounded-full" style="border:1.5px solid #F97316;"></span>
              <div style="width:24px;height:24px;border-radius:9999px;background:#24110B;border:1.8px solid #F97316;box-shadow:0 0 10px rgba(249,115,22,0.55);display:flex;align-items:center;justify-content:center;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/>
                  <line x1="13" y1="19" x2="19" y2="13"/>
                  <line x1="16" y1="16" x2="20" y2="20"/>
                  <line x1="19" y1="21" x2="21" y2="19"/>
                  <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/>
                  <line x1="5" y1="14" x2="9" y2="18"/>
                  <line x1="7" y1="17" x2="4" y2="20"/>
                  <line x1="3" y1="19" x2="5" y2="21"/>
                </svg>
              </div>
            </button>
            ${
              defenderUnit
                ? `<button type="button" data-clash-unit="${defenderUnit.id}" aria-label="${defenderUnit.name.en}, commanded by ${defenderUnit.commanderLabel.en}, ${ARMY_STATUS_LABELS[defenderUnit.status]}" class="relative shrink-0 cursor-pointer rounded focus:outline-none transition-transform hover:scale-110" style="${defSelected ? 'box-shadow:0 0 0 1.8px #FDE68A;' : ''}">${defenderSvg}${sideName(defenderUnit,'Defender')}</button>`
                : ''
            }
          </div>
          <div class="clash-result">${zh ? clash.label.zh : clashResult[clash.id] ?? clash.label.en}</div>
        </div>
      `;

      const bindUnitBtn = (unit?: ArmyUnit) => {
        if (!unit) return;
        const unitBtn = container.querySelector(`[data-clash-unit="${unit.id}"]`);
        if (!unitBtn) return;
        unitBtn.addEventListener('mouseenter', (ev) => {
          const me = ev as MouseEvent;
          const rect = containerRef.current?.getBoundingClientRect();
          const x = rect ? me.clientX - rect.left : 200;
          const y = rect ? me.clientY - rect.top : 200;
          setHovered({
            type: 'army',
            id: unit.id,
            title: unit.name.en,
            zh: unit.name.zh,
            factionId: unit.factionId,
            badge: `${ARMY_STATUS_LABELS[unit.status]} · ${unit.kind}`,
            meta: `${unit.commanderLabel.en} (${unit.commanderLabel.zh})${unit.strengthLabel ? ` · ${unit.strengthLabel}` : ''}`,
            subtitle: zh?summaryZh[unit.summary] ?? unit.summary:unit.summary,
            point: { x, y },
          });
        });
        unitBtn.addEventListener('mousemove', (ev) => {
          const me = ev as MouseEvent;
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          setHovered((prev) =>
            prev && prev.id === unit.id
              ? { ...prev, point: { x: me.clientX - rect.left, y: me.clientY - rect.top } }
              : prev
          );
        });
        unitBtn.addEventListener('mouseleave', () => {
          setHovered((prev) => (prev && prev.id === unit.id ? null : prev));
        });
        unitBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          setHovered(null);
          if (world.chapter.id === 'ch04-guandu') onForcesRef.current(unit.id==='court'?'court':unit.factionId==='shu'?'shu':unit.factionId==='han'?'han':'wei',unit.id);
          else onSelectArmyRef.current(unit.id);
        });
      };

      bindUnitBtn(attackerUnit);
      bindUnitBtn(defenderUnit);

      const centerBtn = container.querySelector(`[data-clash-center="${clash.id}"]`);
      if (centerBtn) {
        centerBtn.addEventListener('click', ev => {
          ev.stopPropagation();
          setHovered(null);
          if (world.chapter.id === 'ch04-guandu') onForcesRef.current('both');
          else onSelectArmyRef.current(clash.attackerId ?? null);
        });
        centerBtn.addEventListener('mouseenter', (ev) => {
          const me = ev as MouseEvent;
          const rect = containerRef.current?.getBoundingClientRect();
          const x = rect ? me.clientX - rect.left : 200;
          const y = rect ? me.clientY - rect.top : 200;
          setHovered({
            type: 'clash',
            id: clash.id,
            title: clash.label.en,
            zh: clash.label.zh,
            badge: `Battle Clash · ${clash.outcome}`,
            meta: `${clash.attackerLabel} vs. ${clash.defenderLabel}`,
            subtitle: clash.summary,
            point: { x, y },
          });
        });
        centerBtn.addEventListener('mousemove', (ev) => {
          const me = ev as MouseEvent;
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          setHovered((prev) =>
            prev && prev.id === clash.id
              ? { ...prev, point: { x: me.clientX - rect.left, y: me.clientY - rect.top } }
              : prev
          );
        });
        centerBtn.addEventListener('mouseleave', () => {
          setHovered((prev) => (prev && prev.id === clash.id ? null : prev));
        });
      }

      clashMarkersRef.current.push(
        new maplibregl.Marker({ subpixelPositioning: true, element: container, anchor: 'center' })
          .setLngLat(clash.position)
          .addTo(map)
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, world.moment.id, visibleClashes, zh, world.activeArmies, layers.armies, factionFilter, selectedArmyId, selectedCharacterId]);

  // Fly smoothly to an army when clicked from the Order of Battle panel
  useEffect(() => {
    const map = mapRef.current;
    if (cinematic || !map || !mapReady || !focusArmyTarget) return;
    const entry = armyMarkersRef.current.find((e) => e.army.id === focusArmyTarget.armyId);
    const army = world.activeArmies.find((a) => a.id === focusArmyTarget.armyId);
    if (!army) return;

    const parentClash = (world.moment.clashes ?? []).find(
      (c) => c.attackerId === army.id || c.defenderId === army.id
    );
    const coords = parentClash
      ? parentClash.position
      : entry && world.chapter.id !== 'ch04-guandu'
      ? ([entry.marker.getLngLat().lng, entry.marker.getLngLat().lat] as [number, number])
      : army.position;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    map.flyTo({
      center: coords,
      zoom: Math.max(map.getZoom(), 7.4),
      duration: prefersReduced ? 0 : 750,
      essential: true,
    });
  }, [focusArmyTarget, mapReady, world.activeArmies, world.moment.clashes]);

  // Fly smoothly to a clash engagement when clicked from the Story/Forces panel
  useEffect(() => {
    const map = mapRef.current;
    if (cinematic || !map || !mapReady || !focusClashTarget) return;
    const clash = (world.moment.clashes ?? []).find((c) => c.id === focusClashTarget.clashId);
    if (!clash) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    map.flyTo({
      center: clash.position,
      zoom: Math.max(map.getZoom(), 8.3),
      duration: prefersReduced ? 0 : 750,
      essential: true,
    });
  }, [focusClashTarget, mapReady, world.moment.clashes]);

  // Fly smoothly to a sequential story step coordinate when clicked in Story timeline
  useEffect(() => {
    const map = mapRef.current;
    if (cinematic || !map || !mapReady || !focusCoordTarget) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    map.flyTo({
      center: focusCoordTarget.coord,
      zoom: world.chapter.id === 'ch04-guandu'
        ? (shots.find(s=>s.step===activeStep)?.zoom ?? 7.4) - (map.getContainer().clientWidth < 580 ? .45 : 0)
        : Math.max(map.getZoom(), 7.8),
      duration: prefersReduced ? 0 : 750,
      essential: true,
    });
  }, [focusCoordTarget, mapReady, cinematic]);

  // Subtle numbered gold beacon on the map for the currently selected sequential story step
  useEffect(() => {
    const map = mapRef.current;
    stepBeaconRef.current?.remove();
    stepBeaconRef.current = null;
    if (!map || !mapReady || !activeStep || cinematic || world.chapter.id === 'ch04-guandu') return;

    let coord: [number, number] | null = activeStep.focusCoord ?? null;
    if (!coord && activeStep.clashId) {
      coord = (world.moment.clashes ?? []).find((c) => c.id === activeStep.clashId)?.position ?? null;
    }
    if (!coord && activeStep.armyId) {
      const unit = world.activeArmies.find((a) => a.id === activeStep.armyId);
      if (unit) {
        const parentClash = (world.moment.clashes ?? []).find(
          (c) => c.attackerId === unit.id || c.defenderId === unit.id
        );
        coord = parentClash ? parentClash.position : unit.position;
      }
    }
    if (!coord) return;

    const el = document.createElement('div');
    el.className = 'pointer-events-none select-none';
    el.setAttribute('data-step-beacon', String(activeStep.order));
    el.innerHTML = `
      <div class="relative flex items-center justify-center" style="transform:translate(36px,-32px);">
        <span class="army-pulse-ring pointer-events-none absolute w-7 h-7 rounded-full" style="border:1.5px solid #FDE68A;"></span>
        <span class="flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold shadow-lg" style="background:#0B0F14;border:1.8px solid #FDE68A;color:#FDE68A;box-shadow:0 0 12px rgba(253,230,138,0.45);">
          ${activeStep.order}
        </span>
      </div>
    `;
    stepBeaconRef.current = new maplibregl.Marker({ subpixelPositioning: true, element: el, anchor: 'center' })
      .setLngLat(coord)
      .addTo(map);

    return () => {
      stepBeaconRef.current?.remove();
      stepBeaconRef.current = null;
    };
  }, [mapReady, activeStep, world.moment.clashes, world.activeArmies, cinematic]);

  // Reframe once per cut and when the available viewport changes.
  useEffect(() => {
    const map=mapRef.current;
    if(!map || !mapReady || !shot)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reframe=(animate=false)=>{
      const {clientWidth:w,clientHeight:h}=map.getContainer();
      if(!w||!h)return;
      const target=cameraFrame(shot,w,h);
      const remaining=Math.max(0,(shot.step.routeId ? .85 : 1.45)-playback.elapsed());
      map.easeTo({...target,bearing:0,pitch:0, duration:animate && !reduced && !shot.intro ? remaining*1000/speed:0,
        easing:t=>t*t*(3-2*t)});
    };
    reframe(playing);
    const resize=()=>reframe();
    map.on('resize',resize);
    return ()=>{map.off('resize',resize);map.stop()};
  }, [shot, playing, speed, mapReady, playback.revision]);

  useLayoutEffect(() => {
    for (const entry of armyMarkersRef.current) {
      const el = entry.marker.getElement();
      const unit = entry.army;
      const primary = unit.id === activeStep?.armyId;
      const engaged = world.moment.clashes?.some(c=>c.attackerId===unit.id || c.defenderId===unit.id);
      const involved = primary || engaged || unit.routeId || unit.id===selectedArmyId ||
        (selectedCharacterId && selectedCharacterId===unit.commanderId);
      el.toggleAttribute('data-featured', primary);
      el.toggleAttribute('data-background', cinematic && !involved);
    }
  }, [shot, world, zoomLevel, layers.armies, factionFilter, selectedArmyId, selectedCharacterId, mapReady, visibleClashes, activeStep, cinematic]);

  // React owns marker creation, MapLibre owns camera frames.
  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    const layout = () => arrangeMap(map, [
      ...clashMarkersRef.current, ...armyMarkersRef.current.map(entry => entry.marker),
    ], markersRef.current);
    const observer = new ResizeObserver(layout);
    map.getContainer().parentElement?.querySelectorAll('[data-map-obstacle]').forEach(el => observer.observe(el));
    map.on('render', layout);
    document.fonts.addEventListener('loadingdone', layout);
    layout();
    return () => {
      observer.disconnect();
      map.off('render', layout);
      document.fonts.removeEventListener('loadingdone', layout);
    };
  }, [mapReady, shot, world, zoomLevel, layers, factionFilter, selectedArmyId, selectedLocationId, selectedCharacterId, visibleClashes]);

  useEffect(() => {
    if (mapReady) mapRef.current?.triggerRepaint();
  }, [mapReady, world, zoomLevel, routeProgress, trace, layers, factionFilter, selectedArmyId, selectedLocationId, selectedCharacterId]);

  const handleZoomIn = () => mapRef.current?.zoomIn({ duration: 250 });
  const handleZoomOut = () => mapRef.current?.zoomOut({ duration: 250 });
  const handleResetNorth = () => mapRef.current?.resetNorth({ duration: 300 });

  if (webglError) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0B0F14] p-8 text-center">
        <div className="max-w-md space-y-2 border border-[var(--color-atlas-border)] bg-[#121821] p-6 rounded-lg">
          <h2 className="text-lg font-semibold text-[#EAE6DD]">Interactive Map Unavailable</h2>
          <p className="text-sm text-[#9B988F]">{webglError}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex-1 min-w-0 min-h-0 h-full overflow-hidden bg-[#090D12]"
      data-testid="three-kingdoms-map"
      data-cinema={cinematic || undefined} data-paused={cinematic && !playing || undefined}
      data-chapter={world.chapter.id}
      data-moment={world.moment.id}
      data-zoom={zoomLevel.toFixed(2)}
      data-routes-count={world.activeRoutes.length}
      role="region"
      aria-label={`Interactive Map of China showing Chapter ${world.chapter.number}: ${world.chapter.title.en}, ${world.moment.dateLabel}`}
    >
      {/* MapLibre WebGL Surface */}
      <div ref={containerRef} className="w-full h-full atlas-surface isolate" />

      {mapReady && mapRef.current && world.chapter.id==='ch04-guandu' && world.moment.order>=4 &&
        <CampaignMap map={mapRef.current} beat={(world.moment.order-1)*5+(activeStepOrder??1)-1}
          terrain={layers.terrainAndRivers} routes={layers.campaignRoutes} control={layers.territories} film={cinematic}/>}
      {shot && <FilmPlate playback={playback} />}
      {/* Subtle atmospheric vignette edge to anchor dark atlas framing */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 58%, rgba(6, 9, 13, 0.58) 100%)',
        }}
        aria-hidden="true"
      />

      {shot && !playback.finished && (
        <div className="film-caption" data-map-obstacle="" key={shot.step.label}>
          <div>{playback.finished ? (zh?'官渡之戰終':'End of Guandu') : zh?translated(shot.moment.id,shot.step.order)[0]:shot.step.label}
            <span>{shot.moment.order} / 12 · {shot.step.order} / 5</span>
          </div>
          <p>{zh?translated(shot.moment.id,shot.step.order)[1]:shot.caption}</p>
        </div>
      )}

      {/* Controls Overlay */}
      <MapControlsOverlay
        layers={layers}
        onToggleLayer={onToggleLayer}
        factionFilter={factionFilter}
        onChangeFactionFilter={onChangeFactionFilter}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFocusChapter={onRequestFocusChapter}
        onFocusFullChina={onRequestFullChina}
        onResetNorth={handleResetNorth}
        isFullChinaView={viewTarget.mode === 'full'}
        chapterLabel={`Ch. ${String(world.chapter.number).padStart(2, '0')} · ${world.chapter.title.en}`}
        zoomLevel={zoomLevel}
        followedCount={followedCharacterIds.length}
        keyFigures={world.moment.keyCharacterIds
          .map((cid) => {
            const cState = world.characterStates[cid];
            if (!cState) return null;
            const unit = world.activeArmies.find((a) => a.commanderId === cid);
            return {
              id: cid,
              name: cState.character.name.en,
              zh: cState.character.name.zh,
              color: mapFaction(unit?.factionId ?? cState.factionId, unit?.id ?? cid, cid).color,
              onMap: Boolean(unit),
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null)}
        selectedCharacterId={selectedCharacterId}
        onSelectKeyFigure={onSelectKeyFigure}
        secondaryTerritoriesCount={world.secondaryTerritoryIds.size}
        secondaryTerritoryLabels={world.territories
          .filter((t) => world.secondaryTerritoryIds.has(t.id))
          .map((t) => t.name.en)}
      />

      {/* Subtle hover tooltip */}
      {hovered && (
        <div
          ref={tooltipRef}
          role="tooltip"
          className="pointer-events-none absolute z-[100] w-[min(18rem,calc(100%-16px))] max-h-[calc(100%-16px)] overflow-hidden rounded-lg border border-[#EAE6DD]/15 bg-[#121821]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#EAE6DD]">
            {(hovered.swatchColor || hovered.factionId) && (
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{
                  backgroundColor:
                    hovered.swatchColor ??
                    (hovered.factionId ? getFactionColor(hovered.factionId) : '#9B988F'),
                }}
                aria-hidden="true"
              />
            )}
            <span>{hovered.title}</span>
            {hovered.zh && (
              <span className="font-tc font-normal text-[#CFCBC1]">{hovered.zh}</span>
            )}
          </div>
          {hovered.badge && (
            <div className="text-[11px] uppercase tracking-wider text-[#9B988F] mt-0.5">
              {hovered.badge}
            </div>
          )}
          {hovered.meta && (
            <div className="text-xs font-medium text-[#EAE6DD]/90 mt-1">
              {hovered.meta}
            </div>
          )}
          {hovered.subtitle && (
            <div className="text-xs text-[#CFCBC1] mt-1 leading-snug line-clamp-3">
              {hovered.subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function shouldShowLocation(
  loc: MapLocation,
  chapterId: string,
  zoomLevel: number,
  layers: LayerVisibility,
  keyLocationIds: Set<string>,
  selectedLocationId: string | null
): boolean {
  const isPassOrBattle =
    loc.category === 'fort' ||
    loc.category === 'pass' ||
    loc.category === 'battlefield' ||
    loc.category === 'crossing' ||
    loc.category === 'camp' ||
    loc.category === 'depot';
  if (isPassOrBattle && !layers.passesAndLandmarks) return false;
  if (!isPassOrBattle && !layers.cities) return false;

  if (loc.id === selectedLocationId) return true;
  // At national scale the tactical symbols collapse into the same few pixels.
  if (zoomLevel < 5 && isPassOrBattle) return false;
  if (loc.tier === 'national') return true;
  if (keyLocationIds.has(loc.id)) return true;
  // Strictly semantic zoom so Full China view stays clean with zero label piles
  if (loc.tier === 'regional') {
    if (zoomLevel < 4.9) return false;
    return true;
  }
  // On Guandu, hide inactive local landmarks (e.g. Wuchao Depot during Baima) so the battlefield breathes
  if (chapterId === 'ch04-guandu' && loc.chapterIds?.includes(chapterId)) return false;
  if (loc.chapterIds?.includes(chapterId)) return zoomLevel >= 6.1;
  return zoomLevel >= 6.8;
}
