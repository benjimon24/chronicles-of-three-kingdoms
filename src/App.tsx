import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from './data/chapters';
import { resolveWorldState, stepChronicle } from './engine/worldEngine';
import type { ContextTab, FactionFamilyId, IndexSection, LayerVisibility, MomentStep } from './types/atlas';
import { TopBar } from './components/TopBar';
import { ThreeKingdomsMap } from './components/ThreeKingdomsMap';
import { ContextPanel } from './components/ContextPanel';
import { TimelineDock } from './components/TimelineDock';

const INITIAL_LAYERS: LayerVisibility = {
  terrainAndRivers: true,
  territories: true,
  showSecondaryTerritories: false,
  cities: true,
  hanProvinces: false,
  passesAndLandmarks: true,
  campaignRoutes: true,
  armies: true,
  modernReference: false,
};

export default function App() {
  // Default launch: Flagship vertical slice — Chapter 04: Battle of Guandu (200 CE)
  const [chapterId, setChapterId] = useState<string>('ch04-guandu');
  const [momentId, setMomentId] = useState<string>('guandu-m1');
  const [layers, setLayers] = useState<LayerVisibility>(INITIAL_LAYERS);
  const [factionFilter, setFactionFilter] = useState<FactionFamilyId | 'all'>('all');
  const [activeTab, setActiveTab] = useState<ContextTab>('story');
  const [openIndexSection, setOpenIndexSection] = useState<IndexSection | null>('forces');
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [selectedArmyId, setSelectedArmyId] = useState<string | null>(null);
  const [focusArmyTarget, setFocusArmyTarget] = useState<{ armyId: string; seq: number } | null>(null);
  const [focusClashTarget, setFocusClashTarget] = useState<{ clashId: string; seq: number } | null>(null);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [followedCharacterIds, setFollowedCharacterIds] = useState<string[]>([]);
  const [showFullBiography, setShowFullBiography] = useState<boolean>(false);
  const [activeStepOrder, setActiveStepOrder] = useState<number | null>(null);
  const [focusCoordTarget, setFocusCoordTarget] = useState<{ coord: [number, number]; seq: number } | null>(null);
  const [mobilePanelOpen, setMobilePanelOpen] = useState<boolean>(false);
  const [isTimelineOpen, setIsTimelineOpen] = useState<boolean>(false);
  const [viewTarget, setViewTarget] = useState<{ mode: 'chapter' | 'moment' | 'full'; seq: number }>({
    mode: 'chapter',
    seq: 0,
  });

  const world = useMemo(
    () => resolveWorldState(chapterId, momentId, showFullBiography),
    [chapterId, momentId, showFullBiography]
  );

  const handleSelectChapter = useCallback((nextChapterId: string) => {
    const ch = CHAPTERS.find((c) => c.id === nextChapterId);
    if (!ch) return;
    setChapterId(ch.id);
    setMomentId(ch.moments[0].id);
    setSelectedLocationId(null);
    setSelectedArmyId(null);
    setActiveStepOrder(null);
    setIsTimelineOpen(false);
    setViewTarget((prev) => ({ mode: 'chapter', seq: prev.seq + 1 }));
  }, []);

  const handleSelectMoment = useCallback((nextMomentId: string) => {
    setMomentId(nextMomentId);
    setSelectedArmyId(null);
    setActiveStepOrder(null);
    setViewTarget((prev) => ({ mode: 'moment', seq: prev.seq + 1 }));
  }, []);

  const handleStep = useCallback(
    (dir: 1 | -1) => {
      const next = stepChronicle(world.chapter.id, world.moment.id, dir);
      const changedChapter = next.chapterId !== world.chapter.id;
      setChapterId(next.chapterId);
      setMomentId(next.momentId);
      setActiveStepOrder(null);
      setViewTarget((prev) => ({
        mode: changedChapter ? 'chapter' : 'moment',
        seq: prev.seq + 1,
      }));
    },
    [world.chapter.id, world.moment.id]
  );

  // Keyboard navigation across timeline (ArrowLeft / ArrowRight) and Escape to close drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsTimelineOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStep]);

  const handleToggleLayer = useCallback((key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleSelectLocation = useCallback((locId: string) => {
    setSelectedLocationId(locId);
    setSelectedArmyId(null);
    setOpenIndexSection('place');
    setActiveTab('index');
    setMobilePanelOpen(true);
  }, []);

  const handleSelectArmy = useCallback((armyId: string | null) => {
    setSelectedArmyId(armyId);
    if (armyId) {
      setSelectedLocationId(null);
      setOpenIndexSection('forces');
      setActiveTab('index');
    }
  }, []);

  const handleFocusArmy = useCallback((armyId: string) => {
    setSelectedArmyId(armyId);
    setFocusArmyTarget((prev) => ({ armyId, seq: (prev?.seq ?? 0) + 1 }));
  }, []);

  const handleFocusClash = useCallback((clashId: string) => {
    setFocusClashTarget((prev) => ({ clashId, seq: (prev?.seq ?? 0) + 1 }));
  }, []);

  const handleToggleFollow = useCallback((cid: string) => {
    setFollowedCharacterIds((prev) =>
      prev.includes(cid) ? prev.filter((id) => id !== cid) : [...prev, cid]
    );
  }, []);

  const handleRequestFullChina = useCallback(() => {
    setViewTarget((prev) => ({ mode: 'full', seq: prev.seq + 1 }));
  }, []);

  const handleRequestFocusChapter = useCallback(() => {
    setViewTarget((prev) => ({ mode: 'chapter', seq: prev.seq + 1 }));
  }, []);

  const handleSelectKeyFigure = useCallback(
    (charId: string) => {
      setSelectedCharacterId(charId);
      setOpenIndexSection('figures');
      setActiveTab('index');
      setMobilePanelOpen(true);
      const matchingUnit = world.activeArmies.find((a) => a.commanderId === charId);
      if (matchingUnit) {
        setSelectedArmyId(matchingUnit.id);
        setFocusArmyTarget((prev) => ({ armyId: matchingUnit.id, seq: (prev?.seq ?? 0) + 1 }));
      }
    },
    [world.activeArmies]
  );

  const handleSelectStep = useCallback((step: MomentStep) => {
    setActiveStepOrder(step.order);
    if (step.armyId) {
      setSelectedArmyId(step.armyId);
    }
    if (step.clashId) {
      setFocusClashTarget((prev) => ({ clashId: step.clashId!, seq: (prev?.seq ?? 0) + 1 }));
    } else if (step.focusCoord) {
      setFocusCoordTarget((prev) => ({ coord: step.focusCoord!, seq: (prev?.seq ?? 0) + 1 }));
    } else if (step.armyId) {
      setFocusArmyTarget((prev) => ({ armyId: step.armyId!, seq: (prev?.seq ?? 0) + 1 }));
    }
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0B0F14] text-[#EAE6DD]">
      <TopBar
        chapterNumber={world.chapter.number}
        chapterTitle={world.chapter.title.en}
        dateLabel={world.moment.dateLabel}
        isTimelineOpen={isTimelineOpen}
        onToggleTimeline={() => setIsTimelineOpen((v) => !v)}
        onGoHome={() => {
          setIsTimelineOpen(false);
          setActiveTab('story');
          setMobilePanelOpen(true);
        }}
        onTogglePanelMobile={() => setMobilePanelOpen((v) => !v)}
        isPanelOpen={mobilePanelOpen}
      />

      <main className="relative flex-1 min-h-0 flex overflow-hidden">
        {isTimelineOpen && (
          <TimelineDock
            activeChapter={world.chapter}
            activeMoment={world.moment}
            onSelectChapter={handleSelectChapter}
            onClose={() => setIsTimelineOpen(false)}
          />
        )}

        <ThreeKingdomsMap
          world={world}
          layers={layers}
          onToggleLayer={handleToggleLayer}
          factionFilter={factionFilter}
          onChangeFactionFilter={setFactionFilter}
          selectedLocationId={selectedLocationId}
          onSelectLocation={handleSelectLocation}
          selectedArmyId={selectedArmyId}
          onSelectArmy={handleSelectArmy}
          focusArmyTarget={focusArmyTarget}
          focusClashTarget={focusClashTarget}
          focusCoordTarget={focusCoordTarget}
          activeStepOrder={activeStepOrder}
          selectedCharacterId={selectedCharacterId}
          onSelectKeyFigure={handleSelectKeyFigure}
          followedCharacterIds={followedCharacterIds}
          viewTarget={viewTarget}
          onRequestFullChina={handleRequestFullChina}
          onRequestFocusChapter={handleRequestFocusChapter}
        />

        {/* Desktop persistent right dossier panel */}
        <div className="hidden lg:flex h-full shrink-0">
          <ContextPanel
            world={world}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            openIndexSection={openIndexSection}
            onSetIndexSection={setOpenIndexSection}
            selectedLocationId={selectedLocationId}
            onSelectLocation={handleSelectLocation}
            selectedArmyId={selectedArmyId}
            onFocusArmy={handleFocusArmy}
            onFocusClash={handleFocusClash}
            activeStepOrder={activeStepOrder}
            onSelectStep={handleSelectStep}
            selectedCharacterId={selectedCharacterId}
            onSelectCharacter={setSelectedCharacterId}
            followedCharacterIds={followedCharacterIds}
            onToggleFollowCharacter={handleToggleFollow}
            showFullBiography={showFullBiography}
            onToggleFullBiography={() => setShowFullBiography((v) => !v)}
            onJumpToChapter={handleSelectChapter}
            onSelectMoment={handleSelectMoment}
            onStepPrev={() => handleStep(-1)}
            onStepNext={() => handleStep(1)}
          />
        </div>

        {/* Mobile slide-over dossier drawer */}
        {mobilePanelOpen && (
          <div className="lg:hidden fixed inset-0 top-14 z-40 flex flex-col bg-[#0E141C]">
            <div className="flex justify-end px-4 py-2 border-b border-[var(--color-atlas-border)]">
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                className="text-xs font-medium text-[#EAE6DD] px-2.5 py-1 rounded border border-[var(--color-atlas-border)] cursor-pointer"
              >
                Return to Map
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              <ContextPanel
                world={world}
                activeTab={activeTab}
                onSelectTab={setActiveTab}
                openIndexSection={openIndexSection}
                onSetIndexSection={setOpenIndexSection}
                selectedLocationId={selectedLocationId}
                onSelectLocation={handleSelectLocation}
                selectedArmyId={selectedArmyId}
                onFocusArmy={(id) => {
                  handleFocusArmy(id);
                  setMobilePanelOpen(false);
                }}
                onFocusClash={(id) => {
                  handleFocusClash(id);
                  setMobilePanelOpen(false);
                }}
                activeStepOrder={activeStepOrder}
                onSelectStep={(step) => {
                  handleSelectStep(step);
                  setMobilePanelOpen(false);
                }}
                selectedCharacterId={selectedCharacterId}
                onSelectCharacter={setSelectedCharacterId}
                followedCharacterIds={followedCharacterIds}
                onToggleFollowCharacter={handleToggleFollow}
                showFullBiography={showFullBiography}
                onToggleFullBiography={() => setShowFullBiography((v) => !v)}
                onJumpToChapter={(id) => {
                  handleSelectChapter(id);
                  setMobilePanelOpen(false);
                }}
                onSelectMoment={handleSelectMoment}
                onStepPrev={() => handleStep(-1)}
                onStepNext={() => handleStep(1)}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
