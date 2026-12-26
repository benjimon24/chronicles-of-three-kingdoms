import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Map as MapIcon,
  MapPin,
  Search,
  Shield,
  Star,
  Swords,
  Users,
} from 'lucide-react';
import { CHARACTERS, CHARACTERS_BY_ID } from '../data/characters';
import {
  FACTION_FAMILIES,
  FACTIONS,
  getFactionBorderColor,
  getFactionColor,
} from '../data/factions';
import { LOCATIONS_BY_ID, MAP_LOCATIONS } from '../data/locations';
import { filterCharacters, type WorldSnapshot } from '../engine/worldEngine';
import type {
  ArmyUnitKind,
  ArmyUnitStatus,
  ContextTab,
  EvidenceType,
  FactionFamilyId,
  IndexSection,
  MomentStep,
} from '../types/atlas';
import { RelationshipGraph } from './RelationshipGraph';
import { getArmyIconSvg, renderMiniClashCounterSvg } from './armyIcons';

interface ContextPanelProps {
  world: WorldSnapshot;
  activeTab: ContextTab;
  onSelectTab: (tab: ContextTab) => void;
  openIndexSection: IndexSection | null;
  onSetIndexSection: (section: IndexSection | null) => void;
  selectedLocationId: string | null;
  onSelectLocation: (id: string) => void;
  selectedArmyId: string | null;
  onFocusArmy: (id: string) => void;
  onFocusClash: (id: string) => void;
  activeStepOrder: number | null;
  onSelectStep: (step: MomentStep) => void;
  selectedCharacterId: string | null;
  onSelectCharacter: (id: string | null) => void;
  followedCharacterIds: string[];
  onToggleFollowCharacter: (id: string) => void;
  showFullBiography: boolean;
  onToggleFullBiography: () => void;
  onJumpToChapter: (chapterId: string) => void;
  onSelectMoment: (momentId: string) => void;
  onStepPrev: () => void;
  onStepNext: () => void;
}

function renderFormattedInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#EAE6DD]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-[#EAE6DD]/95">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

const ARMY_STATUS_META: Record<ArmyUnitStatus, { label: string; color: string }> = {
  marching: { label: 'Marching', color: '#93C5FD' },
  raiding: { label: 'Raiding', color: '#FDE68A' },
  besieging: { label: 'Besieging', color: '#FCA5A5' },
  retreating: { label: 'Retreating', color: '#FDBA74' },
  routed: { label: 'Routed', color: '#F87171' },
  sailing: { label: 'Sailing', color: '#7DD3FC' },
  holding: { label: 'Holding', color: '#CFCBC1' },
  stationed: { label: 'Stationed', color: '#9B988F' },
};

const ARMY_KIND_LABEL: Record<ArmyUnitKind, string> = {
  infantry: 'Main Army',
  cavalry: 'Cavalry',
  navy: 'Fleet',
  supply: 'Supply Depot',
  garrison: 'Garrison',
};

const EVIDENCE_LABEL: Record<EvidenceType, { text: string; color: string }> = {
  documented: { text: 'Documented', color: '#4ADE80' },
  disputed: { text: 'Disputed', color: '#FBBF24' },
  reconstructed: { text: 'Reconstructed', color: '#60A5FA' },
  literary: { text: 'Literary / Romance', color: '#E879F9' },
  unknown: { text: 'Unknown', color: '#94A3B8' },
};

export function ContextPanel({
  world,
  activeTab,
  onSelectTab,
  openIndexSection,
  onSetIndexSection,
  selectedLocationId,
  onSelectLocation,
  selectedArmyId,
  onFocusArmy,
  onFocusClash,
  activeStepOrder,
  onSelectStep,
  selectedCharacterId,
  onSelectCharacter,
  followedCharacterIds,
  onToggleFollowCharacter,
  showFullBiography,
  onToggleFullBiography,
  onJumpToChapter,
  onSelectMoment,
  onStepPrev,
  onStepNext,
}: ContextPanelProps) {
  const [perspectiveId, setPerspectiveId] = useState('main');
  const [figureFilter, setFigureFilter] = useState<FactionFamilyId | 'all'>('all');
  const [figureQuery, setFigureQuery] = useState('');
  const [expandedExcerpts, setExpandedExcerpts] = useState<Record<string, boolean>>({});
  const [momentsListOpen, setMomentsListOpen] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMomentsListOpen(false);
  }, [world.chapter.id, world.moment.id]);

  useEffect(() => {
    if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
  }, [activeTab, world.chapter.id, world.moment.id]);

  const momentIdx = world.chapter.moments.findIndex((m) => m.id === world.moment.id);
  const prevMoment = momentIdx > 0 ? world.chapter.moments[momentIdx - 1] : null;
  const nextMoment =
    momentIdx >= 0 && momentIdx < world.chapter.moments.length - 1
      ? world.chapter.moments[momentIdx + 1]
      : null;

  const activePerspective =
    world.moment.perspectives.find((p) => p.id === perspectiveId) ??
    world.moment.perspectives[0];

  const filteredChars = useMemo(
    () => filterCharacters(CHARACTERS, figureFilter, figureQuery),
    [figureFilter, figureQuery]
  );

  const tabs: { id: ContextTab; label: string }[] = [
    { id: 'story', label: 'Story' },
    { id: 'context', label: 'Context' },
    { id: 'index', label: 'Index' },
  ];

  const selectedLocation = selectedLocationId ? LOCATIONS_BY_ID[selectedLocationId] : null;
  const selectedCharacterState = selectedCharacterId
    ? world.characterStates[selectedCharacterId]
    : null;

  const toggleIndexSection = (section: IndexSection) => {
    onSetIndexSection(openIndexSection === section ? null : section);
  };

  const openIndexTo = (section: IndexSection) => {
    onSetIndexSection(section);
    onSelectTab('index');
  };

  const renderClashLockup = (
    clash: NonNullable<typeof world.moment.clashes>[number],
    compact = false
  ) => {
    const attackerUnit = clash.attackerId
      ? world.activeArmies.find((a) => a.id === clash.attackerId)
      : undefined;
    const defenderUnit = clash.defenderId
      ? world.activeArmies.find((a) => a.id === clash.defenderId)
      : undefined;
    return (
      <button
        key={clash.id}
        type="button"
        onClick={() => onFocusClash(clash.id)}
        className={`w-full text-left rounded-lg border border-[#F97316]/40 bg-[#1B120F] hover:bg-[#241712] transition-colors cursor-pointer space-y-2 ${
          compact ? 'px-3 py-2.5' : 'p-3'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#FEF3C7]">
          <span>
            {clash.label.en}{' '}
            {!compact && (
              <span className="font-tc font-normal text-[#FDBA74]/85">{clash.label.zh}</span>
            )}
          </span>
          <span className="text-[10px] font-medium text-[#FDBA74] shrink-0">Locate →</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-md border border-[#F97316]/25 bg-[#130C0A]/75 px-2.5 py-2">
          <div className="flex items-center justify-center gap-2.5">
            {attackerUnit && (
              <span
                className="shrink-0"
                dangerouslySetInnerHTML={{
                  __html: renderMiniClashCounterSvg(
                    attackerUnit.kind,
                    getFactionColor(attackerUnit.factionId),
                    getFactionBorderColor(attackerUnit.factionId),
                    attackerUnit.status,
                    false
                  ),
                }}
              />
            )}
            <span
              className="shrink-0 w-6 h-6 rounded-full border border-[#F97316] bg-[#24110B] flex items-center justify-center text-[#FDE68A]"
              aria-hidden="true"
            >
              <Swords className="w-3.5 h-3.5" />
            </span>
            {defenderUnit && (
              <span
                className="shrink-0"
                dangerouslySetInnerHTML={{
                  __html: renderMiniClashCounterSvg(
                    defenderUnit.kind,
                    getFactionColor(defenderUnit.factionId),
                    getFactionBorderColor(defenderUnit.factionId),
                    defenderUnit.status,
                    true
                  ),
                }}
              />
            )}
          </div>
          <div className="text-[11px] leading-snug text-center text-[#E5E0D5]">
            <span>{clash.attackerLabel}</span>{' '}
            <span className="text-[#F97316] font-semibold">vs.</span>{' '}
            <span>{clash.defenderLabel}</span>
          </div>
        </div>
        {!compact && (
          <p className="text-[11.5px] text-[#CFCBC1] leading-snug">{clash.summary}</p>
        )}
        <div className="text-[10.5px] font-medium text-[#FDE68A]">{clash.outcome}</div>
      </button>
    );
  };

  return (
    <aside
      aria-label="Chronicle context and dossier panel"
      className="h-full w-full lg:w-[392px] shrink-0 flex flex-col border-l border-[var(--color-atlas-border)] bg-[#0E141C] text-[#EAE6DD] overflow-hidden"
    >
      {/* Streamlined 3-tab switcher: Story · Context · Index */}
      <div
        role="tablist"
        aria-label="Dossier view"
        className="grid grid-cols-3 border-b border-[var(--color-atlas-border)] px-3 pt-2 shrink-0"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={`py-2 text-xs font-medium text-center border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#FDE68A] text-[#EAE6DD]'
                  : 'border-transparent text-[#9B988F] hover:text-[#EAE6DD]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable panel body */}
      <div ref={bodyScrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* === TAB 1: STORY — UNIFIED BATTLE & MOMENT READER === */}
        {activeTab === 'story' && (
          <>
            {/* Compact integrated chapter moment progress & switcher */}
            <div className="space-y-2 pb-3 border-b border-[var(--color-atlas-border)]">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => setMomentsListOpen((v) => !v)}
                  aria-expanded={momentsListOpen}
                  aria-label="Toggle chapter moments list"
                  className="min-w-0 flex items-center gap-1.5 text-[#CFCBC1] hover:text-[#EAE6DD] transition-colors cursor-pointer"
                >
                  <span className="font-mono tabular-nums text-[#9B988F] shrink-0">
                    Ch. {String(world.chapter.number).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="text-[#9B988F]">·</span>
                  <span className="truncate font-medium text-[#EAE6DD]">
                    {world.chapter.title.en}
                  </span>
                  <span className="font-mono tabular-nums text-[#FDE68A] shrink-0 ml-1">
                    {world.moment.order}/{world.chapter.moments.length}
                  </span>
                  {momentsListOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0 text-[#9B988F]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#9B988F]" />
                  )}
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={onStepPrev}
                    aria-label="Previous moment"
                    className="w-6 h-6 flex items-center justify-center rounded border border-[var(--color-atlas-border)] text-[#CFCBC1] hover:text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onStepNext}
                    aria-label="Next moment"
                    className="w-6 h-6 flex items-center justify-center rounded border border-[var(--color-atlas-border)] text-[#CFCBC1] hover:text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Segmented clickable progress bar for all moments in this chapter */}
              <div
                className="flex items-center gap-1"
                role="tablist"
                aria-label={`${world.chapter.title.en} story moments`}
              >
                {world.chapter.moments.map((m, idx) => {
                  const isActive = m.id === world.moment.id;
                  const isPast = idx < momentIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${m.dateLabel} ${m.title.en}`}
                      title={`${m.order}. ${m.title.en} (${m.dateLabel})`}
                      onClick={() => onSelectMoment(m.id)}
                      className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FDE68A]'
                          : isPast
                          ? 'bg-[#EAE6DD]/45 hover:bg-[#EAE6DD]/70'
                          : 'bg-[#263140] hover:bg-[#3A4A60]'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Expandable jump list for all moments in this chapter */}
              {momentsListOpen && (
                <div className="mt-1 rounded-lg border border-[var(--color-atlas-border)] bg-[#111822] p-1.5 space-y-0.5 max-h-60 overflow-y-auto">
                  {world.chapter.moments.map((m) => {
                    const isActive = m.id === world.moment.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          onSelectMoment(m.id);
                          setMomentsListOpen(false);
                        }}
                        className={`w-full text-left flex items-start gap-2 px-2 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#1D2736] text-[#EAE6DD] font-medium'
                            : 'text-[#B5B0A6] hover:bg-white/5 hover:text-[#EAE6DD]'
                        }`}
                      >
                        <span
                          className={`font-mono tabular-nums text-[10.5px] mt-0.5 shrink-0 ${
                            isActive ? 'text-[#FDE68A]' : 'text-[#9B988F]'
                          }`}
                        >
                          {m.order}.
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">{m.title.en}</span>
                          <span className="block text-[10px] font-mono tabular-nums text-[#9B988F]">
                            {m.dateLabel}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <header className="space-y-1.5">
              <div className="flex items-center flex-wrap gap-1.5 text-[11px] text-[#9B988F]">
                <span className="font-mono tabular-nums">{world.moment.dateLabel}</span>
                {world.moment.novelRef && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{world.moment.novelRef}</span>
                  </>
                )}
              </div>
              <h1
                className="text-2xl font-semibold leading-tight text-[#EAE6DD]"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                {world.moment.title.en}
              </h1>
              <div className="font-tc text-sm text-[#CFCBC1]">{world.moment.title.zh}</div>
              <div className="flex items-center gap-2 text-[11px] pt-0.5">
                <span
                  className="font-medium"
                  style={{ color: EVIDENCE_LABEL[world.moment.evidence].color }}
                >
                  {EVIDENCE_LABEL[world.moment.evidence].text}
                </span>
                <span aria-hidden="true" className="text-[#9B988F]">·</span>
                <span className="text-[#9B988F]">{world.chapter.focusRegionLabel}</span>
              </div>
            </header>

            <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#D8D3C9]">
              {world.moment.summary.split(/\n\n+/).map((para, i) => (
                <p key={i}>{renderFormattedInline(para)}</p>
              ))}
            </div>

            {/* Ordered sequential beats */}
            {world.moment.steps && world.moment.steps.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[var(--color-atlas-border)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FDE68A]">What Happened (In Order)</span>
                  <span className="text-[10px] text-[#9B988F]">Click a step to focus map</span>
                </div>
                <ol className="relative space-y-2 pl-0">
                  {world.moment.steps.map((step, idx) => {
                    const isActive = activeStepOrder === step.order;
                    const isLast = idx === (world.moment.steps?.length ?? 0) - 1;
                    return (
                      <li key={step.order} className="relative">
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[13px] top-7 bottom-[-8px] w-px bg-[#2C3848]"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectStep(step)}
                          aria-pressed={isActive}
                          className={`w-full text-left flex items-start gap-2.5 rounded-lg border px-2.5 py-2 transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#FDE68A]/70 bg-[#1B1811]'
                              : 'border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#192230]'
                          }`}
                        >
                          <span
                            className={`shrink-0 mt-0.5 w-[22px] h-[22px] rounded-full text-[11px] font-mono font-bold flex items-center justify-center border ${
                              isActive
                                ? 'bg-[#FDE68A] text-[#0B0F14] border-[#FDE68A]'
                                : 'bg-[#0E141C] text-[#FDE68A] border-[#FDE68A]/45'
                            }`}
                          >
                            {step.order}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-xs font-semibold text-[#EAE6DD]">
                              {step.label}
                            </div>
                            <p className="text-[11.5px] leading-snug text-[#CFCBC1]">
                              {renderFormattedInline(step.text)}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {/* Key Battle Clashes callout */}
            {world.moment.clashes && world.moment.clashes.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[var(--color-atlas-border)]">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#FDBA74]">
                  <Swords className="w-3.5 h-3.5" />
                  <span>Decisive Clash</span>
                </div>
                {world.moment.clashes.map((clash) => renderClashLockup(clash, false))}
              </div>
            )}

            {/* Compact Order of Battle summary directly in Story (zero duplicate paragraphs) */}
            {world.activeArmies.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[var(--color-atlas-border)]">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#EAE6DD]">
                    Forces on the Field ({world.activeArmies.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => openIndexTo('forces')}
                    className="text-[10.5px] text-[#9B988F] hover:text-[#FDE68A] transition-colors cursor-pointer"
                  >
                    Full details →
                  </button>
                </div>
                <div className="divide-y divide-[var(--color-atlas-border)]/70 rounded-lg border border-[var(--color-atlas-border)] bg-[#111822]">
                  {world.activeArmies.map((army) => {
                    const fDef = FACTIONS[army.factionId] ?? FACTIONS.han;
                    const st = ARMY_STATUS_META[army.status];
                    const isRouted = army.status === 'routed';
                    const isSelected = selectedArmyId === army.id;
                    return (
                      <button
                        key={army.id}
                        type="button"
                        onClick={() => onFocusArmy(army.id)}
                        className={`w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 text-xs transition-colors cursor-pointer first:rounded-t-lg last:rounded-b-lg ${
                          isSelected ? 'bg-[#1D2736]' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-4 rounded-[2px] border shrink-0 text-[#F8F6F0] ${
                              isRouted
                                ? 'border-dashed border-[#F87171] -rotate-6 opacity-85'
                                : army.kind === 'supply'
                                ? 'border-dashed border-[#FDE68A]/80'
                                : 'border-white/50'
                            }`}
                            style={{ backgroundColor: isRouted ? '#3B2326' : fDef.color }}
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{ __html: getArmyIconSvg(army.kind) }}
                          />
                          <span className="min-w-0">
                            <span className="block truncate font-medium text-[#EAE6DD]">
                              {army.commanderLabel.en}
                            </span>
                            <span className="block truncate text-[10.5px] text-[#9B988F]">
                              {ARMY_KIND_LABEL[army.kind]}
                              {army.strengthLabel ? ` · ${army.strengthLabel}` : ''}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`text-[10px] shrink-0 ${
                            isRouted
                              ? 'font-semibold px-1.5 py-0.5 rounded bg-[#450A0A] border border-[#EF4444]/50'
                              : 'font-medium'
                          }`}
                          style={{ color: st.color }}
                        >
                          {st.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Turn-the-page navigation */}
            <div className="pt-3 border-t border-[var(--color-atlas-border)] flex items-stretch gap-2">
              <button
                type="button"
                onClick={onStepPrev}
                className="shrink-0 px-3 py-2 rounded-md border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] text-xs text-[#CFCBC1] hover:text-[#EAE6DD] flex items-center gap-1 cursor-pointer transition-colors"
                title={prevMoment ? prevMoment.title.en : 'Previous chapter'}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={onStepNext}
                className="flex-1 min-w-0 px-3 py-2 rounded-md border border-[#FDE68A]/35 bg-[#1B1811] hover:bg-[#252014] text-left text-xs text-[#EAE6DD] flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] text-[#FDE68A]/85 uppercase tracking-wider">
                    {nextMoment ? 'Next Moment' : 'Next Chapter'}
                  </span>
                  <span className="block truncate font-medium">
                    {nextMoment ? nextMoment.title.en : 'Continue chronicle'}
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 shrink-0 text-[#FDE68A]" />
              </button>
            </div>

            {/* Subtle bridge to deeper historical context */}
            <button
              type="button"
              onClick={() => onSelectTab('context')}
              className="w-full py-2 px-3 rounded-md border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] text-xs text-[#CFCBC1] hover:text-[#EAE6DD] flex items-center justify-between transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#9B988F]" />
                <span>Perspectives & History vs. Romance</span>
              </span>
              <span aria-hidden="true" className="text-[#9B988F]">→</span>
            </button>
          </>
        )}

        {/* === TAB 2: CONTEXT — BATTLE BACKGROUND, PERSPECTIVES & HISTORY VS. ROMANCE === */}
        {activeTab === 'context' && (
          <div className="space-y-6">
            {/* Chapter Overview & Strategic Stakes */}
            <section className="space-y-2.5">
              <header className="space-y-1">
                <div className="text-[11px] font-mono tabular-nums text-[#FDE68A]/90">
                  Ch. {String(world.chapter.number).padStart(2, '0')} · {world.chapter.yearLabel} ·{' '}
                  {world.chapter.novelRef}
                </div>
                <h2
                  className="text-xl font-semibold text-[#EAE6DD] leading-snug"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {world.chapter.title.en}
                </h2>
                <div className="font-tc text-xs text-[#9B988F]">{world.chapter.title.zh}</div>
              </header>

              <p className="text-[13px] leading-relaxed text-[#D8D3C9]">
                {world.chapter.overview}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10.5px] text-[#9B988F] mr-1">Region:</span>
                <span className="text-[11px] text-[#EAE6DD] font-medium">
                  {world.chapter.focusRegionLabel}
                </span>
                <span aria-hidden="true" className="text-[#5C616B] mx-1">·</span>
                {world.chapter.primaryFactions.map((fid) => {
                  const f = FACTIONS[fid] ?? FACTIONS.han;
                  return (
                    <span
                      key={fid}
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--color-atlas-border)] bg-[#131A24] text-[10.5px] text-[#CFCBC1]"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-sm"
                        style={{ backgroundColor: f.color }}
                        aria-hidden="true"
                      />
                      {f.shortName}
                    </span>
                  );
                })}
              </div>
            </section>

            {/* Selectable Narrative Perspectives for the active moment */}
            {world.moment.perspectives.length > 0 && (
              <section className="space-y-2.5 pt-4 border-t border-[var(--color-atlas-border)]">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#EAE6DD]">How Each Side Saw It</h3>
                  <p className="text-[11px] text-[#9B988F]">
                    Perspectives for{' '}
                    <span className="text-[#CFCBC1]">{world.moment.title.en}</span> (
                    {world.moment.dateLabel})
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 p-1 rounded-md bg-[#121822] border border-[var(--color-atlas-border)]">
                  {world.moment.perspectives.map((p) => {
                    const active = activePerspective.id === p.id;
                    const dotColor =
                      p.factionId === 'neutral' ? '#EAE6DD' : getFactionColor(p.factionId);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPerspectiveId(p.id)}
                        className={`flex-1 min-w-[78px] px-2.5 py-1.5 rounded text-[11px] font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                          active
                            ? 'bg-[#232F40] text-[#EAE6DD]'
                            : 'text-[#9B988F] hover:text-[#EAE6DD]'
                        }`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-lg border border-[var(--color-atlas-border)] bg-[#131A24] p-4 space-y-2">
                  <h4 className="text-sm font-semibold text-[#EAE6DD]">
                    {activePerspective.headline}
                  </h4>
                  <p className="text-xs text-[#D8D3C9] leading-relaxed">
                    {activePerspective.summary}
                  </p>
                  <p className="text-xs text-[#9B988F] leading-relaxed pt-1 border-t border-[var(--color-atlas-border)]/70">
                    {activePerspective.details}
                  </p>
                </div>
              </section>
            )}

            {/* History vs. Romance Comparisons */}
            <section className="space-y-3 pt-4 border-t border-[var(--color-atlas-border)]">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#EAE6DD]">History vs. Romance</h3>
                <p className="text-[11px] text-[#9B988F] leading-relaxed">
                  The map follows the Romance story arc by default; notes below compare it against
                  classical histories like the <em>Sanguozhi</em>.
                </p>
              </div>

              {world.chapter.comparisons.length === 0 ? (
                <div className="rounded-lg border border-[var(--color-atlas-border)] bg-[#121821] p-4 text-xs text-[#9B988F] space-y-2">
                  <p>Detailed claim-level comparisons for this chapter are being verified.</p>
                  <button
                    type="button"
                    onClick={() => onJumpToChapter('ch04-guandu')}
                    className="text-[#60A5FA] hover:underline font-medium cursor-pointer"
                  >
                    Open Battle of Guandu (200 CE) comparisons →
                  </button>
                </div>
              ) : (
                world.chapter.comparisons.map((cmp) => {
                  const ev = EVIDENCE_LABEL[cmp.evidence];
                  const isOpen = !!expandedExcerpts[cmp.id];
                  return (
                    <article
                      key={cmp.id}
                      className="rounded-lg border border-[var(--color-atlas-border)] bg-[#131A24] p-4 space-y-3"
                    >
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-[#EAE6DD]">{cmp.title}</h4>
                        <div className="text-[11px] flex flex-wrap items-center gap-1.5">
                          <span style={{ color: ev.color }} className="font-medium">
                            {ev.text}
                          </span>
                          <span aria-hidden="true" className="text-[#9B988F]">·</span>
                          <span className="text-[#9B988F]">{cmp.sourceCitation}</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs leading-relaxed">
                        <div>
                          <span className="font-medium text-[#E879F9]">Romance: </span>
                          <span className="text-[#D8D3C9]">{cmp.romanceAccount}</span>
                        </div>
                        <div>
                          <span className="font-medium text-[#4ADE80]">History: </span>
                          <span className="text-[#D8D3C9]">{cmp.historicalAccount}</span>
                        </div>
                      </div>

                      {cmp.classicalExcerpt && (
                        <div className="pt-2 border-t border-[var(--color-atlas-border)]">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExcerpts((prev) => ({
                                ...prev,
                                [cmp.id]: !prev[cmp.id],
                              }))
                            }
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between text-[11px] font-medium text-[#CFCBC1] hover:text-white cursor-pointer"
                          >
                            <span>Classical Chinese Excerpt ({cmp.classicalExcerpt.source})</span>
                            {isOpen ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="mt-2 space-y-1.5 rounded bg-[#0B0F14] p-3 text-xs border border-[var(--color-atlas-border)]">
                              <p className="font-tc text-[13px] text-[#EAE6DD] leading-relaxed">
                                「{cmp.classicalExcerpt.zh}」
                              </p>
                              <p className="text-[#9B988F] italic leading-snug">
                                {cmp.classicalExcerpt.translation}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </section>
          </div>
        )}

        {/* === TAB 3: INDEX — COLLAPSIBLE FORCES, FIGURES, PLACE & TERRITORIES === */}
        {activeTab === 'index' && (
          <div className="space-y-3">
            <header className="space-y-0.5 pb-1">
              <h2
                className="text-lg font-semibold text-[#EAE6DD]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Atlas Index
              </h2>
              <p className="text-[11px] text-[#9B988F]">
                Expand any section to inspect armies, figures, locations, or territories.
              </p>
            </header>

            {/* 1. COLLAPSIBLE: FORCES & MOVEMENTS */}
            <section className="rounded-lg border border-[var(--color-atlas-border)] bg-[#111822] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleIndexSection('forces')}
                aria-expanded={openIndexSection === 'forces'}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#EAE6DD]">
                  <Shield className="w-3.5 h-3.5 text-[#93C5FD]" />
                  <span>Forces & Movements</span>
                  <span className="font-mono tabular-nums text-[10.5px] font-normal text-[#9B988F]">
                    ({world.activeArmies.length})
                  </span>
                </span>
                {openIndexSection === 'forces' ? (
                  <ChevronUp className="w-4 h-4 text-[#9B988F]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#9B988F]" />
                )}
              </button>

              {openIndexSection === 'forces' && (
                <div className="px-3.5 pb-3.5 pt-2 border-t border-[var(--color-atlas-border)]/70 space-y-4">
                  {world.moment.clashes && world.moment.clashes.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-[11px] font-medium text-[#FDBA74] flex items-center gap-1.5">
                        <Swords className="w-3.5 h-3.5" />
                        <span>Active Clashes</span>
                      </h3>
                      {world.moment.clashes.map((clash) => renderClashLockup(clash, true))}
                    </div>
                  )}

                  {world.activeArmies.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-[11px] font-medium text-[#9B988F]">
                        Detailed Order of Battle
                      </h3>
                      {world.activeArmies.map((army) => {
                        const fDef = FACTIONS[army.factionId] ?? FACTIONS.han;
                        const st = ARMY_STATUS_META[army.status];
                        const isSelected = selectedArmyId === army.id;
                        const isRouted = army.status === 'routed';
                        return (
                          <button
                            key={army.id}
                            type="button"
                            onClick={() => onFocusArmy(army.id)}
                            className={`w-full text-left rounded-md border px-3 py-2.5 transition-colors cursor-pointer space-y-1.5 ${
                              isSelected
                                ? 'border-[#FDE68A]/70 bg-[#1B2535]'
                                : isRouted
                                ? 'border-[#EF4444]/40 bg-[#1D1316] hover:bg-[#26181C]'
                                : 'border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#192332]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="flex items-center gap-2 font-medium text-[#EAE6DD] min-w-0">
                                <span
                                  className={`inline-flex items-center justify-center w-6 h-4 rounded-[2px] border shrink-0 text-[#F8F6F0] ${
                                    isRouted
                                      ? 'border-dashed border-[#F87171] -rotate-6 opacity-85'
                                      : army.kind === 'supply'
                                      ? 'border-dashed border-[#FDE68A]/80'
                                      : 'border-white/50'
                                  }`}
                                  style={{ backgroundColor: isRouted ? '#3B2326' : fDef.color }}
                                  aria-hidden="true"
                                  dangerouslySetInnerHTML={{ __html: getArmyIconSvg(army.kind) }}
                                />
                                <span className="truncate">{army.name.en}</span>
                                <span className="font-tc text-[10.5px] text-[#9B988F] shrink-0">
                                  {army.name.zh}
                                </span>
                              </span>
                              <span
                                className={`text-[10px] shrink-0 ${
                                  isRouted
                                    ? 'font-semibold px-1.5 py-0.5 rounded bg-[#450A0A] border border-[#EF4444]/50'
                                    : 'font-medium'
                                }`}
                                style={{ color: st.color }}
                              >
                                {st.label}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#CFCBC1] pl-8 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span>{army.commanderLabel.en}</span>
                              <span className="font-tc text-[10px] text-[#9B988F]">
                                {army.commanderLabel.zh}
                              </span>
                              <span aria-hidden="true" className="text-[#9B988F]">·</span>
                              <span className="text-[#9B988F]">{ARMY_KIND_LABEL[army.kind]}</span>
                              {army.strengthLabel && (
                                <>
                                  <span aria-hidden="true" className="text-[#9B988F]">·</span>
                                  <span className="font-mono text-[10.5px] text-[#9B988F]">
                                    {army.strengthLabel}
                                  </span>
                                </>
                              )}
                            </div>
                            <p className="text-[11.5px] text-[#9B988F] leading-relaxed pl-8">
                              {renderFormattedInline(army.summary)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {world.activeRoutes.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-[var(--color-atlas-border)]/70">
                      <h3 className="text-[11px] font-medium text-[#9B988F]">Campaign Routes</h3>
                      <div className="divide-y divide-[var(--color-atlas-border)]/60">
                        {world.activeRoutes.map((route) => {
                          const fDef = FACTIONS[route.factionId] ?? FACTIONS.han;
                          const highlighted = world.highlightedRouteIds.has(route.id);
                          return (
                            <div key={route.id} className="py-2 first:pt-1 space-y-1">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="flex items-center gap-2 font-medium text-[#EAE6DD]">
                                  <span
                                    className="w-2 h-2 rounded-sm shrink-0"
                                    style={{ backgroundColor: fDef.color }}
                                    aria-hidden="true"
                                  />
                                  <span>{route.label.en}</span>
                                </span>
                                {highlighted && (
                                  <span className="text-[10px] font-medium text-[#FDE68A]">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-[#9B988F] leading-snug">
                                {route.summary}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 2. COLLAPSIBLE: FIGURES & ROSTER */}
            <section className="rounded-lg border border-[var(--color-atlas-border)] bg-[#111822] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleIndexSection('figures')}
                aria-expanded={openIndexSection === 'figures'}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#EAE6DD]">
                  <Users className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Figures & Roster</span>
                  <span className="font-mono tabular-nums text-[10.5px] font-normal text-[#9B988F]">
                    ({CHARACTERS.length})
                  </span>
                </span>
                {openIndexSection === 'figures' ? (
                  <ChevronUp className="w-4 h-4 text-[#9B988F]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#9B988F]" />
                )}
              </button>

              {openIndexSection === 'figures' && (
                <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[var(--color-atlas-border)]/70 space-y-4">
                  {/* Spoiler / Full Biography Toggle */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--color-atlas-border)]/70">
                    <div className="text-[11px] text-[#9B988F]">
                      {showFullBiography
                        ? 'Showing full life story'
                        : `Discovery mode · through ${world.year} CE`}
                    </div>
                    <button
                      type="button"
                      onClick={onToggleFullBiography}
                      aria-pressed={showFullBiography}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--color-atlas-border)] bg-[#141C27] hover:bg-[#1C2635] text-[11px] font-medium text-[#EAE6DD] cursor-pointer whitespace-nowrap"
                    >
                      {showFullBiography ? (
                        <>
                          <EyeOff className="w-3 h-3" />
                          <span>Hide Spoilers</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3 h-3" />
                          <span>Full Biography</span>
                        </>
                      )}
                    </button>
                  </div>

                  {selectedCharacterState ? (
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => onSelectCharacter(null)}
                        className="inline-flex items-center gap-1 text-xs text-[#9B988F] hover:text-[#EAE6DD] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Roster</span>
                      </button>

                      <header className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3
                              className="text-xl font-semibold text-[#EAE6DD]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {selectedCharacterState.character.name.en}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#CFCBC1]">
                              <span className="font-tc">
                                {selectedCharacterState.character.name.zh}
                              </span>
                              {selectedCharacterState.character.courtesyName && (
                                <span className="text-[11px] text-[#9B988F]">
                                  Courtesy: {selectedCharacterState.character.courtesyName.en}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onToggleFollowCharacter(selectedCharacterState.character.id)
                            }
                            aria-pressed={followedCharacterIds.includes(
                              selectedCharacterState.character.id
                            )}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border cursor-pointer shrink-0 ${
                              followedCharacterIds.includes(selectedCharacterState.character.id)
                                ? 'bg-[#FDE68A]/15 border-[#FDE68A]/60 text-[#FDE68A]'
                                : 'border-[var(--color-atlas-border)] text-[#CFCBC1] hover:bg-white/5'
                            }`}
                          >
                            <Star className="w-3 h-3" />
                            <span>
                              {followedCharacterIds.includes(selectedCharacterState.character.id)
                                ? 'Following'
                                : 'Follow'}
                            </span>
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5">
                          <span
                            className="font-medium flex items-center gap-1.5"
                            style={{ color: getFactionColor(selectedCharacterState.factionId) }}
                          >
                            <span
                              className="w-2 h-2 rounded-sm"
                              style={{
                                backgroundColor: getFactionColor(selectedCharacterState.factionId),
                              }}
                              aria-hidden="true"
                            />
                            {selectedCharacterState.subFactionLabel ??
                              FACTIONS[selectedCharacterState.factionId].name.en}
                          </span>
                          <span aria-hidden="true" className="text-[#9B988F]">·</span>
                          <span className="text-[#9B988F]">
                            {selectedCharacterState.character.lifespan}
                          </span>
                        </div>
                        <div className="text-xs text-[#EAE6DD]">{selectedCharacterState.title}</div>
                      </header>

                      <p className="text-xs leading-relaxed text-[#D8D3C9]">
                        {selectedCharacterState.character.biography}
                      </p>

                      <div className="text-xs space-y-1.5 border-t border-[var(--color-atlas-border)]/70 pt-3">
                        <div>
                          <span className="font-medium text-[#9B988F]">Character: </span>
                          <span className="text-[#CFCBC1]">
                            {selectedCharacterState.character.personality}
                          </span>
                        </div>
                        {selectedCharacterState.character.literaryNote && (
                          <div>
                            <span className="font-medium text-[#9B988F]">Literary note: </span>
                            <span className="text-[#CFCBC1]">
                              {selectedCharacterState.character.literaryNote}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 border-t border-[var(--color-atlas-border)]/70 pt-3">
                        <div className="flex items-center justify-between text-xs">
                          <h4 className="font-medium text-[#9B988F]">Chronicle Milestones</h4>
                          {selectedCharacterState.hiddenMilestonesCount > 0 && (
                            <span className="text-[11px] text-[#FBBF24]">
                              +{selectedCharacterState.hiddenMilestonesCount} future hidden
                            </span>
                          )}
                        </div>
                        {selectedCharacterState.visibleMilestones.length === 0 ? (
                          <p className="text-xs text-[#9B988F] italic">
                            No milestones recorded on or before {world.year} CE.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {selectedCharacterState.visibleMilestones.map((m, i) => (
                              <div key={`${m.year}-${i}`} className="text-xs flex gap-2.5">
                                <span className="font-mono tabular-nums text-[#9B988F] shrink-0 w-16">
                                  {m.dateLabel}
                                </span>
                                <span className="text-[#D8D3C9] leading-snug">{m.summary}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 border-t border-[var(--color-atlas-border)]/70 pt-3">
                        <h4 className="text-xs font-medium text-[#9B988F]">
                          Relationships ({showFullBiography ? 'Full' : `as of ${world.year} CE`})
                        </h4>
                        <RelationshipGraph
                          centerState={selectedCharacterState}
                          allStates={world.characterStates}
                          onSelectCharacter={(id) => onSelectCharacter(id)}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#9B988F]" />
                        <input
                          type="search"
                          value={figureQuery}
                          onChange={(e) => setFigureQuery(e.target.value)}
                          placeholder="Search figure or 中文 name..."
                          aria-label="Search historical figures"
                          className="w-full h-9 pl-8 pr-3 rounded-md bg-[#141C27] border border-[var(--color-atlas-border)] text-xs text-[#EAE6DD] placeholder:text-[#9B988F]/70 focus:outline-none focus:border-[#EAE6DD]/40"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setFigureFilter('all')}
                          className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer border ${
                            figureFilter === 'all'
                              ? 'bg-[#EAE6DD] text-[#0B0F14] border-[#EAE6DD]'
                              : 'border-[var(--color-atlas-border)] text-[#9B988F] hover:text-[#EAE6DD]'
                          }`}
                        >
                          All
                        </button>
                        {FACTION_FAMILIES.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setFigureFilter(f.id)}
                            className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer border flex items-center gap-1.5 ${
                              figureFilter === f.id
                                ? 'bg-[#1D2838] text-[#EAE6DD] border-[#EAE6DD]/40'
                                : 'border-[var(--color-atlas-border)] text-[#9B988F] hover:text-[#EAE6DD]'
                            }`}
                          >
                            <span
                              className="w-2 h-2 rounded-sm"
                              style={{ backgroundColor: f.color }}
                              aria-hidden="true"
                            />
                            <span>
                              {f.id === 'han' ? 'Han' : (FACTIONS[f.id]?.shortName ?? f.label)}
                            </span>
                          </button>
                        ))}
                      </div>

                      {!figureQuery.trim() &&
                        figureFilter === 'all' &&
                        world.moment.keyCharacterIds.length > 0 && (
                          <div className="space-y-1.5 pb-2.5 border-b border-[var(--color-atlas-border)]/70">
                            <h3 className="text-[11px] font-medium text-[#FDE68A]">
                              In This Moment ({world.moment.dateLabel})
                            </h3>
                            <div className="flex flex-wrap gap-1.5">
                              {world.moment.keyCharacterIds.map((cid) => {
                                const cState = world.characterStates[cid];
                                if (!cState) return null;
                                return (
                                  <button
                                    key={cid}
                                    type="button"
                                    onClick={() => onSelectCharacter(cid)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#FDE68A]/35 bg-[#1B1914] hover:bg-[#25221B] text-xs text-[#FEF3C7] cursor-pointer"
                                  >
                                    <span
                                      className="w-2 h-2 rounded-sm shrink-0"
                                      style={{ backgroundColor: getFactionColor(cState.factionId) }}
                                      aria-hidden="true"
                                    />
                                    <span>{cState.character.name.en}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                      <div className="space-y-1.5 max-h-96 overflow-y-auto pr-0.5">
                        {filteredChars.map((ch) => {
                          const st = world.characterStates[ch.id];
                          const fColor = getFactionColor(st?.factionId ?? ch.primaryGroup);
                          const isFollowing = followedCharacterIds.includes(ch.id);
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => onSelectCharacter(ch.id)}
                              className="w-full text-left p-2.5 rounded-md border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-xs font-medium text-[#EAE6DD]">
                                  <span
                                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                                    style={{ backgroundColor: fColor }}
                                    aria-hidden="true"
                                  />
                                  <span>{ch.name.en}</span>
                                  <span className="font-tc text-[11px] text-[#9B988F]">
                                    {ch.name.zh}
                                  </span>
                                </div>
                                {isFollowing && (
                                  <Star
                                    className="w-3 h-3 text-[#FDE68A] shrink-0"
                                    aria-label="Followed"
                                  />
                                )}
                              </div>
                              <div className="text-[11px] text-[#9B988F] mt-1 pl-[18px] line-clamp-1">
                                {st?.title ?? ch.roleSummary}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 3. COLLAPSIBLE: PLACE & GEOGRAPHY */}
            <section className="rounded-lg border border-[var(--color-atlas-border)] bg-[#111822] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleIndexSection('place')}
                aria-expanded={openIndexSection === 'place'}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#EAE6DD]">
                  <MapPin className="w-3.5 h-3.5 text-[#86CAF5]" />
                  <span>Place & Geography</span>
                  {selectedLocation && (
                    <span className="text-[10.5px] font-normal text-[#FDE68A] truncate">
                      · {selectedLocation.name.en}
                    </span>
                  )}
                </span>
                {openIndexSection === 'place' ? (
                  <ChevronUp className="w-4 h-4 text-[#9B988F] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#9B988F] shrink-0" />
                )}
              </button>

              {openIndexSection === 'place' && (
                <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[var(--color-atlas-border)]/70 space-y-4">
                  {selectedLocation ? (
                    <>
                      <header className="space-y-1">
                        <div className="flex items-center gap-2 text-[11px] text-[#9B988F]">
                          <span className="capitalize">{selectedLocation.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {selectedLocation.province.en}{' '}
                            <span className="font-tc">{selectedLocation.province.zh}</span>
                          </span>
                        </div>
                        <h3
                          className="text-xl font-semibold text-[#EAE6DD]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {selectedLocation.name.en}
                        </h3>
                        <div className="font-tc text-xs text-[#CFCBC1]">
                          {selectedLocation.name.zh}
                        </div>
                      </header>

                      <p className="text-xs leading-relaxed text-[#D8D3C9]">
                        {selectedLocation.strategicSignificance}
                      </p>

                      <div className="space-y-1.5 border-t border-[var(--color-atlas-border)]/70 pt-3">
                        <h4 className="text-xs font-medium text-[#9B988F]">Control History</h4>
                        <div className="space-y-1">
                          {selectedLocation.ownershipHistory.map((span, idx) => {
                            const isNow =
                              world.year >= span.startYear && world.year <= span.endYear;
                            const fDef = FACTIONS[span.factionId];
                            return (
                              <div
                                key={idx}
                                className={`text-xs flex items-start justify-between gap-2 px-2.5 py-1.5 rounded ${
                                  isNow ? 'bg-[#1D2838] text-[#EAE6DD]' : 'text-[#9B988F]'
                                }`}
                              >
                                <span className="font-mono tabular-nums shrink-0">
                                  {span.startYear}–{span.endYear}
                                </span>
                                <span className="flex-1 text-right">
                                  <span style={{ color: fDef.borderColor }} className="font-medium">
                                    {fDef.shortName}
                                  </span>
                                  {span.ruler ? ` · ${span.ruler.en}` : ''}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {selectedLocation.keyBattles.length > 0 && (
                        <div className="space-y-1.5 border-t border-[var(--color-atlas-border)]/70 pt-3">
                          <h4 className="text-xs font-medium text-[#9B988F]">Major Battles</h4>
                          <div className="space-y-1.5">
                            {selectedLocation.keyBattles.map((b, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => b.chapterId && onJumpToChapter(b.chapterId)}
                                className="w-full text-left flex items-center justify-between px-3 py-2 rounded border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] text-xs cursor-pointer"
                              >
                                <span className="text-[#EAE6DD]">{b.title}</span>
                                <span className="font-mono tabular-nums text-[#9B988F]">
                                  {b.year} CE
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedLocation.associatedCharacterIds.length > 0 && (
                        <div className="space-y-1.5 border-t border-[var(--color-atlas-border)]/70 pt-3">
                          <h4 className="text-xs font-medium text-[#9B988F]">Associated Figures</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedLocation.associatedCharacterIds.map((cid) => {
                              const c = CHARACTERS_BY_ID[cid];
                              if (!c) return null;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  onClick={() => {
                                    onSelectCharacter(cid);
                                    onSetIndexSection('figures');
                                  }}
                                  className="px-2.5 py-1 rounded border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] text-xs text-[#EAE6DD] cursor-pointer"
                                >
                                  {c.name.en}{' '}
                                  <span className="font-tc text-[#9B988F]">{c.name.zh}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-3">
                      {world.moment.keyLocationIds.length > 0 && (
                        <div className="space-y-2 pb-2.5 border-b border-[var(--color-atlas-border)]/70">
                          <h3 className="text-[11px] font-medium text-[#FDE68A]">
                            Key Locations in This Moment
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {world.moment.keyLocationIds.map((lid) => {
                              const loc = LOCATIONS_BY_ID[lid];
                              if (!loc) return null;
                              const owner = world.locationOwners[lid];
                              return (
                                <button
                                  key={lid}
                                  type="button"
                                  onClick={() => onSelectLocation(lid)}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--color-atlas-border)] bg-[#141C27] hover:bg-[#1C2635] text-xs text-[#EAE6DD] cursor-pointer"
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{
                                      backgroundColor: getFactionColor(owner?.factionId ?? 'han'),
                                    }}
                                    aria-hidden="true"
                                  />
                                  <span>{loc.name.en}</span>
                                  <span className="font-tc text-[10px] text-[#9B988F]">
                                    {loc.name.zh}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-0.5">
                        {MAP_LOCATIONS.filter(
                          (l) => l.tier !== 'local' || l.chapterIds?.includes(world.chapter.id)
                        ).map((loc) => (
                          <button
                            key={loc.id}
                            type="button"
                            onClick={() => onSelectLocation(loc.id)}
                            className="w-full text-left flex items-center justify-between px-3 py-2 rounded border border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1B2533] text-xs cursor-pointer"
                          >
                            <span className="text-[#EAE6DD]">
                              {loc.name.en}{' '}
                              <span className="font-tc text-[#9B988F] text-[11px]">
                                {loc.name.zh}
                              </span>
                            </span>
                            <span className="text-[10px] text-[#9B988F] capitalize">
                              {loc.category}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 4. COLLAPSIBLE: TERRITORIES & DATA TABLE */}
            <section className="rounded-lg border border-[var(--color-atlas-border)] bg-[#111822] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleIndexSection('territories')}
                aria-expanded={openIndexSection === 'territories'}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#EAE6DD]">
                  <MapIcon className="w-3.5 h-3.5 text-[#CFCBC1]" />
                  <span>Territories & Data</span>
                  <span className="font-mono tabular-nums text-[10.5px] font-normal text-[#9B988F]">
                    ({world.territories.length})
                  </span>
                </span>
                {openIndexSection === 'territories' ? (
                  <ChevronUp className="w-4 h-4 text-[#9B988F]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#9B988F]" />
                )}
              </button>

              {openIndexSection === 'territories' && (
                <div className="px-3.5 pb-3.5 pt-2 border-t border-[var(--color-atlas-border)]/70">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[var(--color-atlas-border)] text-[#9B988F]">
                          <th className="py-2 pr-2 font-medium">Territory</th>
                          <th className="py-2 px-2 font-medium">Faction</th>
                          <th className="py-2 pl-2 font-medium">Certainty</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-atlas-border)]/60">
                        {world.territories.map((tz) => (
                          <tr key={tz.id}>
                            <td className="py-2 pr-2 text-[#EAE6DD]">
                              {tz.name.en}
                              <div className="font-tc text-[10px] text-[#9B988F]">{tz.name.zh}</div>
                            </td>
                            <td className="py-2 px-2">
                              <span style={{ color: FACTIONS[tz.factionId].borderColor }}>
                                {FACTIONS[tz.factionId].shortName}
                              </span>
                            </td>
                            <td className="py-2 pl-2 capitalize text-[#9B988F]">{tz.certainty}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </aside>
  );
}
