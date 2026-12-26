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
import { getLocationLegendSvg } from './locationIcons';

interface MapControlsOverlayProps {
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
  { key: 'hanProvinces', label: 'Han 13 Provinces', desc: 'Ancient administrative boundaries' },
  { key: 'modernReference', label: 'Modern Reference', desc: 'Today’s borders & post-1855 Yellow River' },
];

export function MapControlsOverlay({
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
  const [layersOpen, setLayersOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [legendExpanded, setLegendExpanded] = useState(true);

  const scaleTier =
    zoomLevel < 5.2 ? 'National Scale' : zoomLevel < 6.8 ? 'Regional Scale' : 'Local Scale';

  return (
    <>
      {/* Top-left floating toolbar */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-start justify-between gap-2">
        <div className="pointer-events-auto flex flex-col gap-2">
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
              <span>Layers</span>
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
                  ? 'Faction'
                  : FACTION_FAMILIES.find((f) => f.id === factionFilter)?.label ?? 'Faction'}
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
                  <span>Focus Chapter</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full China</span>
                </>
              )}
            </button>
          </div>

          {/* Active scale & chapter kicker + non-belligerent territory toggle */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="px-2.5 py-1 rounded-md bg-[#0E141C]/78 backdrop-blur-sm border border-[var(--color-atlas-border)]/70 flex items-center gap-2 text-xs text-[#9B988F] w-fit">
              <span className="text-[#EAE6DD] font-medium truncate max-w-[200px] sm:max-w-none">
                {chapterLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{scaleTier}</span>
              {followedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#DBEAFE]">{followedCount} followed</span>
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
                {layers.showSecondaryTerritories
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
                    <span>{fig.name}</span>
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
                <span className="text-[13px] font-semibold text-[#EAE6DD]">Atlas Layers</span>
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
                      <span className="text-[13px] font-medium text-[#EAE6DD]">{item.label}</span>
                      <span className="text-xs text-[#9B988F] mt-0.5">{item.desc}</span>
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
                Highlight Faction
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
                <span>All Factions</span>
                {factionFilter === 'all' && <span className="text-[10px]">Active</span>}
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
      <div className="pointer-events-auto absolute bottom-12 right-3 sm:bottom-auto sm:top-4 sm:right-4 z-20 flex flex-col gap-1 bg-[#0E141C]/90 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg p-1 shadow-xl">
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

      {/* Bottom-left compact collapsible legend */}
      <div className="pointer-events-auto absolute bottom-8 left-4 z-20 hidden sm:block">
        <div className="bg-[#0E141C]/88 backdrop-blur-md border border-[var(--color-atlas-border)] rounded-lg shadow-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setLegendExpanded((v) => !v)}
            aria-expanded={legendExpanded}
            className="w-full flex items-center justify-between gap-4 px-3 py-1.5 text-xs font-semibold text-[#EAE6DD] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span>Atlas Key</span>
            {legendExpanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-[#9B988F]" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5 text-[#9B988F]" />
            )}
          </button>
          {legendExpanded && (
            <div className="px-3 pb-2.5 pt-1.5 border-t border-[var(--color-atlas-border)] space-y-2 text-xs text-[#CFCBC1]">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {FACTION_FAMILIES.map((f) => (
                  <div key={f.id} className="flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                      style={{ backgroundColor: f.color }}
                      aria-hidden="true"
                    />
                    <span>{f.id === 'han' ? 'Han / Warlords' : f.label}</span>
                    <span className="font-tc text-[11px] text-[#9B988F]">{f.id === 'han' ? '漢 / 群雄' : f.zh}</span>
                  </div>
                ))}
              </div>
              <div className="pt-1.5 border-t border-[var(--color-atlas-border)]/70 flex flex-col gap-1 text-[11px] text-[#9B988F]">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[3px] rounded-full bg-[#5CA9DC] ring-1 ring-[#06101B] shrink-0" aria-hidden="true" />
                  <span>Solid blue: major river (incl. 200 CE Yellow River)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-0 border-t-2 border-dashed border-[#7DC8EA] shrink-0" aria-hidden="true" />
                  <span>Dashed cyan: Bian Canal (supply waterway)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-4 h-2.5 rounded-[2px] border border-dashed border-[#D97706]/70 shrink-0"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, rgba(217,119,6,0.38) 0, rgba(217,119,6,0.38) 2px, transparent 2px, transparent 5px)',
                    }}
                    aria-hidden="true"
                  />
                  <span>Hatched edge: contested frontier</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-0.5 bg-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>Solid arrow: march · Dashed: raid / naval</span>
                </div>
                {layers.modernReference && (
                  <div className="flex items-center gap-2 text-[#CBD5E1]">
                    <span className="w-4 h-0 border-t-2 border-dotted border-[#CBD5E1] shrink-0" aria-hidden="true" />
                    <span>Dotted gray: modern borders / post-1855 river</span>
                  </div>
                )}
                <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 pt-1.5 border-t border-[var(--color-atlas-border)]/50 text-[#CFCBC1]">
                  <span className="inline-flex items-center gap-1">
                    <span dangerouslySetInnerHTML={{ __html: getLocationLegendSvg('camp') }} />
                    <span>Camp</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span dangerouslySetInnerHTML={{ __html: getLocationLegendSvg('depot') }} />
                    <span>Depot</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span dangerouslySetInnerHTML={{ __html: getLocationLegendSvg('crossing') }} />
                    <span>Ford</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span dangerouslySetInnerHTML={{ __html: getLocationLegendSvg('pass') }} />
                    <span>Pass</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span dangerouslySetInnerHTML={{ __html: getLocationLegendSvg('battlefield') }} />
                    <span>Battle</span>
                  </span>
                </div>
                <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5 pt-1 text-[#CFCBC1]">
                  <span className="inline-flex items-center gap-1">
                    <svg width="17" height="12" viewBox="0 0 48 30" aria-hidden="true">
                      <rect x="2" y="2" width="44" height="26" rx="4" fill="#1D4ED8" stroke="#EAE6DD" strokeOpacity="0.85" strokeWidth="2.4" />
                      <line x1="33.5" y1="24.5" x2="33.5" y2="8.2" stroke="#F8F6F0" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M33.5 4.2 L36.6 10.2 L33.5 9.0 L30.4 10.2 Z" fill="#F8F6F0" />
                      <path d="M16.2 11.8 C16.2 7.8 18.7 5.8 22 5.8 C25.3 5.8 27.8 7.8 27.8 11.8 Z" fill="#F8F6F0" />
                      <circle cx="22" cy="14.1" r="2.7" fill="#F8F6F0" />
                      <path d="M13.2 24.8 C13.5 19.6 16.9 16.9 22 16.9 C27.1 16.9 30.5 19.6 30.8 24.8 Z" fill="#F8F6F0" />
                    </svg>
                    <span>Army</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <svg width="17" height="12" viewBox="0 0 48 30" aria-hidden="true">
                      <rect x="2" y="2" width="44" height="26" rx="4" fill="#1D4ED8" stroke="#EAE6DD" strokeOpacity="0.85" strokeWidth="2.4" />
                      <path d="M13.2 25.0 C12.4 19.8 14.0 13.8 18.8 9.2 L20.2 7.6 L21.4 4.5 L24.2 7.2 L26.0 5.0 L27.3 8.1 C31.0 9.6 33.8 12.6 36.2 16.2 C36.9 17.3 36.6 18.8 35.4 19.4 C34.1 20.0 32.1 19.4 30.2 18.4 C28.6 17.6 27.6 16.8 26.6 15.8 C25.6 18.6 26.6 22.0 29.0 25.0 Z" fill="#F8F6F0" />
                      <circle cx="28.6" cy="11.5" r="1.4" fill="#1D4ED8" />
                    </svg>
                    <span>Cavalry</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <svg width="17" height="12" viewBox="0 0 48 30" aria-hidden="true">
                      <rect x="2" y="2" width="44" height="26" rx="11" fill="#B91C1C" stroke="#EAE6DD" strokeOpacity="0.85" strokeWidth="2.4" />
                      <path d="M9 19 L13 24 H35 L39 19 Z" fill="#F8F6F0" />
                      <line x1="21" y1="7" x2="21" y2="19" stroke="#F8F6F0" strokeWidth="2" />
                      <path d="M21 7 L31 16 H21 Z" fill="#F8F6F0" />
                    </svg>
                    <span>Fleet</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <svg width="16" height="11" viewBox="0 0 18 12" aria-hidden="true">
                      <rect x="1" y="1" width="16" height="10" rx="1.5" fill="#B45309" stroke="#FBBF24" strokeDasharray="2.5 1.8" strokeWidth="1.2" />
                      <path d="M5 6.5 L9 3 L13 6.5 V9.5 H5 Z" fill="none" stroke="#EAE6DD" strokeWidth="1" />
                    </svg>
                    <span>Depot</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#FCA5A5]">
                    <svg width="16" height="11" viewBox="0 0 18 12" aria-hidden="true" style={{ transform: 'rotate(-8deg)' }}>
                      <rect x="1" y="1" width="16" height="10" rx="1.5" fill="#3B2326" stroke="#F87171" strokeDasharray="2.5 1.6" strokeWidth="1.2" />
                      <path d="M7.5 1.5 L10 5.5 L8 8 L11 10.5" fill="none" stroke="#FCA5A5" strokeWidth="1.1" />
                    </svg>
                    <span>Routed</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#FDBA74]">
                    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
                      <circle cx="7" cy="7" r="6" fill="#2A140E" stroke="#F97316" strokeWidth="1.2" />
                      <path d="M4.2 4.2 L9.8 9.8 M9.8 4.2 L4.2 9.8" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    <span>Clash</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
