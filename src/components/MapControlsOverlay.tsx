import {useChinese} from '../data/reader';
import { LineKey, SideKey, SymbolKey } from './MapKey';
import type { WorldSnapshot } from '../engine/worldEngine';
import { useState } from 'react';
import {
  Compass,
  Filter,
  Layers,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { FACTION_FAMILIES } from '../data/factions';
import type { FactionFamilyId, LayerVisibility } from '../types/atlas';

interface MapControlsOverlayProps {
  world: WorldSnapshot;
  othersInView: boolean;
  layers: LayerVisibility;
  onToggleLayer: (key: keyof LayerVisibility) => void;
  factionFilter: FactionFamilyId | 'all';
  onChangeFactionFilter: (f: FactionFamilyId | 'all') => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFocusChapter: () => void;
  onFocusFullChina: () => void;
  onResetNorth: () => void;
  isFullChinaView: boolean;
  chapterLabel: string;
  zoomLevel: number;
  followedCount: number;
  keyFigures: { id: string; name: string; zh: string; color: string; onMap: boolean }[];
  selectedCharacterId: string | null;
  onSelectKeyFigure: (id: string) => void;
  secondaryTerritoriesCount: number;
  secondaryTerritoryLabels: string[];
}

const LAYER_ITEMS: { key: keyof LayerVisibility; label: string; desc: string }[] = [
  { key: 'terrainAndRivers', label: 'Terrain & Rivers', desc: 'Elevation hillshade, 10m rivers & lakes' },
  { key: 'territories', label: 'Faction Territories', desc: 'Solid defined & hatched uncertain zones' },
  { key: 'showSecondaryTerritories', label: 'Distant / Neutral Realms', desc: 'Show non-belligerent factions for context' },
  { key: 'armies', label: 'Armies & Forces', desc: 'Live unit positions, commanders & raids' },
  { key: 'campaignRoutes', label: 'Campaign Routes', desc: 'Animated marches, raids & naval arcs' },
  { key: 'cities', label: 'Cities & Capitals', desc: 'Semantic zoom settlements' },
  { key: 'passesAndLandmarks', label: 'Camps, Depots & Passes', desc: 'Tactical camps, granaries, fords & passes' },
  { key: 'placeNames', label: 'All Place Names', desc: 'Name every place, not only those in the scene' },
  { key: 'hanProvinces', label: 'Han 13 Provinces', desc: 'Ancient administrative boundaries' },
  { key: 'modernReference', label: 'Modern Reference', desc: 'Today’s borders & post-1855 Yellow River' },
];

const layersZh: Record<keyof LayerVisibility,[string,string]> = {
 terrainAndRivers:['地形與河湖','地勢陰影、河流與湖泊'],
 territories:['勢力版圖','實色為控制區，斜線為爭議區'],
 showSecondaryTerritories:['其他勢力','顯示未參戰的勢力'],
 armies:['軍隊','部隊位置、將領與作戰狀態'],
 campaignRoutes:['行軍路線','行軍、突襲與水路'],
 cities:['城市與都城','依縮放比例顯示聚落'],
 passesAndLandmarks:['軍營、糧倉與關隘','顯示營地、糧倉、渡口與關隘'],
  placeNames:['全部地名','標出所有地名，不限於當前場景'],
 hanProvinces:['漢末十三州','漢代行政區劃'],
 modernReference:['現代地圖對照','現代國界與 1855 年後的黃河'],
};
export function MapControlsOverlay({
  world,
  othersInView,
  layers,
  onToggleLayer,
  factionFilter,
  onChangeFactionFilter,
  onZoomIn,
  onZoomOut,
  onFocusChapter,
  onFocusFullChina,
  onResetNorth,
  isFullChinaView,
  chapterLabel,
  zoomLevel,
  followedCount,
  keyFigures,
  selectedCharacterId,
  onSelectKeyFigure,
  secondaryTerritoriesCount,
  secondaryTerritoryLabels,
}: MapControlsOverlayProps) {
  const zh=useChinese();
  const [layersOpen, setLayersOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [legendExpanded, setLegendExpanded] = useState(false);

  const scaleTier =
    zh ? (zoomLevel < 5.2 ? '全國' : zoomLevel < 6.8 ? '區域' : '局部') : zoomLevel < 5.2 ? 'National Scale' : zoomLevel < 6.8 ? 'Regional Scale' : 'Local Scale';

  return (
    <>
      {/* Top-left floating toolbar */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-start justify-between gap-2">
        <div data-map-obstacle="" className="map-tools pointer-events-auto flex flex-col gap-2">
          <div className="flex items-center gap-1.5 bg-[#0E141C]/90 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg p-1 shadow-xl">
            <button
              type="button"
              onClick={() => {
                setLayersOpen((v) => !v);
                setFilterOpen(false);
              }}
              aria-expanded={layersOpen}
              aria-label="Toggle map layers panel"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layersOpen
                  ? 'bg-[#EAE6DD] text-[#0B0F14]'
                  : 'text-[#EAE6DD] hover:bg-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{zh?'圖層':'Layers'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFilterOpen((v) => !v);
                setLayersOpen(false);
              }}
              aria-expanded={filterOpen}
              aria-label="Filter map by faction"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterOpen || factionFilter !== 'all'
                  ? 'bg-[#1D4ED8]/30 text-[#DBEAFE] border border-[#60A5FA]/40'
                  : 'text-[#EAE6DD] hover:bg-white/10'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>
                {factionFilter === 'all'
                  ? (zh?'勢力':'Faction')
                  : FACTION_FAMILIES.find((f) => f.id === factionFilter)?.[zh?'zh':'label'] ?? 'Faction'}
              </span>
            </button>

            <span className="h-4 w-px bg-[var(--color-atlas-border)] mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={isFullChinaView ? onFocusChapter : onFocusFullChina}
              aria-label={isFullChinaView ? 'Zoom to chapter region' : 'Return to full China map'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#EAE6DD] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullChinaView ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{zh?'本章範圍':'Focus Chapter'}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{zh?'全圖':'Full China'}</span>
                </>
              )}
            </button>
          </div>

          {/* Active scale & chapter kicker + non-belligerent territory toggle */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="px-2.5 py-1 rounded-md bg-[#0E141C]/78 backdrop-blur-sm border border-[var(--color-atlas-border)]/70 hidden sm:flex items-center gap-2 text-xs text-[#9B988F] w-fit">
              <span className="sr-only">
                {chapterLabel}
              </span>
              <span className="font-mono tabular-nums">{scaleTier}</span>
              {followedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#DBEAFE]">{followedCount} {zh?'已關注':'followed'}</span>
                </>
              )}
            </div>
            {layers.territories && secondaryTerritoriesCount > 0 && (
              <button
                type="button"
                onClick={() => onToggleLayer('showSecondaryTerritories')}
                aria-pressed={layers.showSecondaryTerritories}
                title={`Non-belligerent territories in this chapter: ${secondaryTerritoryLabels.join(', ')}`}
                className={`px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-sm border transition-colors cursor-pointer whitespace-nowrap ${
                  layers.showSecondaryTerritories
                    ? 'bg-[#1D2838]/92 border-[#EAE6DD]/35 text-[#EAE6DD]'
                    : 'bg-[#0E141C]/78 border-[var(--color-atlas-border)]/75 text-[#9B988F] hover:text-[#EAE6DD] hover:border-[#EAE6DD]/30'
                }`}
              >
                {zh ? (layers.showSecondaryTerritories?'隱藏其他勢力':'其他勢力 +'+secondaryTerritoriesCount) : layers.showSecondaryTerritories
                  ? `Hide ${secondaryTerritoriesCount} neutral`
                  : `+${secondaryTerritoriesCount} neutral realms`}
              </button>
            )}
          </div>

          {/* Clickable Key Figures active in this moment — highlights & focuses their position on the map */}
          {keyFigures.length > 0 && !layersOpen && !filterOpen && (
            <div
              className="flex flex-wrap items-center gap-1 max-w-[500px]"
              aria-label="Key figures in this moment"
            >
              {keyFigures.map((fig) => {
                const isActive = selectedCharacterId === fig.id;
                return (
                  <button
                    key={fig.id}
                    type="button"
                    onClick={() => onSelectKeyFigure(fig.id)}
                    title={fig.onMap ? `Focus ${fig.name} (${fig.zh}) on map` : `Open ${fig.name} (${fig.zh}) dossier`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? 'bg-[#292214]/95 border-[#FDE68A]/80 text-[#FEF3C7] shadow-md'
                        : 'bg-[#0E141C]/84 border-[var(--color-atlas-border)]/80 text-[#EAE6DD] hover:border-[#FDE68A]/50 hover:bg-[#17202C]/92'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-sm shrink-0 border border-white/25"
                      style={{ backgroundColor: fig.color }}
                    />
                    <span>{zh?fig.zh:fig.name}</span>
                    {fig.onMap && (
                      <span
                        className="w-1.5 h-1.5 rotate-45 bg-[#FDE68A]/90 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Layers popover */}
          {layersOpen && (
            <div
              role="dialog"
              aria-label="Map Layers"
              className="w-80 bg-[#111720]/96 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg shadow-2xl p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-[var(--color-atlas-border)]">
                <span className="text-[13px] font-semibold text-[#EAE6DD]">{zh?'地圖圖層':'Atlas Layers'}</span>
                <button
                  type="button"
                  onClick={() => setLayersOpen(false)}
                  className="text-xs text-[#9B988F] hover:text-[#EAE6DD] cursor-pointer"
                >
                  Done
                </button>
              </div>
              {LAYER_ITEMS.map((item) => {
                const checked = layers[item.key];
                return (
                  <label
                    key={item.key}
                    className="flex items-start gap-2.5 py-1.5 px-1.5 rounded-md hover:bg-white/5 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleLayer(item.key)}
                      className="mt-0.5 accent-[#1D4ED8] rounded cursor-pointer"
                    />
                    <span className="flex flex-col leading-tight">
                      <span className="text-[13px] font-medium text-[#EAE6DD]">{zh?layersZh[item.key][0]:item.label}</span>
                      <span className="text-xs text-[#9B988F] mt-0.5">{zh?layersZh[item.key][1]:item.desc}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}

          {/* Faction highlight filter popover */}
          {filterOpen && (
            <div
              role="dialog"
              aria-label="Filter Faction Focus"
              className="w-60 bg-[#111720]/96 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg shadow-2xl p-2.5 space-y-1"
            >
              <div className="text-xs font-semibold text-[#EAE6DD] px-1.5 pb-1.5 border-b border-[var(--color-atlas-border)]">
                {zh?'突出顯示勢力':'Highlight Faction'}
              </div>
              <button
                type="button"
                onClick={() => {
                  onChangeFactionFilter('all');
                  setFilterOpen(false);
                }}
                className={`w-full text-left px-2 py-1.5 rounded-md text-xs flex items-center justify-between cursor-pointer ${
                  factionFilter === 'all'
                    ? 'bg-white/10 text-[#EAE6DD] font-medium'
                    : 'text-[#9B988F] hover:bg-white/5 hover:text-[#EAE6DD]'
                }`}
              >
                <span>{zh?'全部勢力':'All Factions'}</span>
                {factionFilter === 'all' && <span className="text-[10px]">{zh?'已選':'Active'}</span>}
              </button>
              {FACTION_FAMILIES.map((fam) => (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => {
                    onChangeFactionFilter(fam.id);
                    setFilterOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded-md text-xs flex items-center justify-between cursor-pointer ${
                    factionFilter === fam.id
                      ? 'bg-white/10 text-[#EAE6DD] font-medium'
                      : 'text-[#9B988F] hover:bg-white/5 hover:text-[#EAE6DD]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: fam.color }}
                      aria-hidden="true"
                    />
                    <span>
                      {fam.label} <span className="font-tc text-[11px] opacity-80">{fam.zh}</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Dedicated zoom navigation controls — top-right on desktop, clean bottom-right on mobile */}
      <div data-map-obstacle="" className="pointer-events-auto absolute bottom-12 right-3 sm:bottom-auto sm:top-4 sm:right-4 z-20 flex flex-col gap-1 bg-[#0E141C]/90 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg p-1 shadow-xl">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="w-8 h-8 flex items-center justify-center rounded-md text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="w-8 h-8 flex items-center justify-center rounded-md text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="h-px bg-[var(--color-atlas-border)] mx-1" aria-hidden="true" />
        <button
          type="button"
          onClick={onResetNorth}
          aria-label="Reset map bearing to North"
          className="w-8 h-8 flex items-center justify-center rounded-md text-[#9B988F] hover:text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Compass className="w-4 h-4" />
        </button>
      </div>

      {/* Colors stay in view. The symbols open on request. */}
      <div data-map-obstacle="" className="pointer-events-auto absolute bottom-8 left-4 z-20 hidden sm:block">
        <div hidden={layersOpen || filterOpen} className="map-key">
          <SideKey world={world} secondary={zoomLevel < 6.5} others={othersInView} />
          <button type="button" onClick={() => setLegendExpanded((v) => !v)} aria-expanded={legendExpanded}>
            {zh?'圖例':'Map symbols'}
            {legendExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
          {legendExpanded && <>
            <SymbolKey />
            <LineKey modern={layers.modernReference} />
          </>}
        </div>
      </div>
    </>
  );
}
