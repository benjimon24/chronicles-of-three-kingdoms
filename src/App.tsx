import {dateText} from './data/reader';
import {Chinese,save,saved} from './data/reader';
import {Library} from './components/Library';
import type { ForceRequest, ForceSide } from './components/FieldReport';
import { beatOf } from './data/guanduPlan';
import { filmOf } from './engine/films';
import { usePlayback } from './engine/usePlayback';
import { ChronicleRail } from './components/ChronicleRail';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from './data/chapters';
import { atStoryStep, resolveWorldState, stepChronicle } from './engine/worldEngine';
import type { ContextTab, FactionFamilyId, IndexSection, LayerVisibility, MomentStep } from './types/atlas';
import type { Entry } from './components/StartPage';
import { TopBar } from './components/TopBar';
import { ThreeKingdomsMap } from './components/ThreeKingdomsMap';
import { ContextPanel } from './components/ContextPanel';
import { TimelineDock } from './components/TimelineDock';

const INITIAL_LAYERS: LayerVisibility = {
  satellite: false,
  terrainAndRivers: true,
  territories: true,
  showSecondaryTerritories: false,
  cities: true,
  hanProvinces: false,
  passesAndLandmarks: true,
  campaignRoutes: true,
  armies: true,
  modernReference: false,
  placeNames: false,
};

/** `entry` says how the reader came in: to watch from the first chapter, or to pick one. */
export default function App({entry,onLeave}:{entry?:Entry;onLeave:()=>void}) {
  const [zh,setZh]=useState(()=>saved("zh",false));
  const [chapterId, setChapterId] = useState<string>(CHAPTERS[0].id);
  const [momentId, setMomentId] = useState<string>(CHAPTERS[0].moments[0].id);
  const [layers, setLayers] = useState<LayerVisibility>(()=>({...INITIAL_LAYERS,...saved("layers",{})}));
  const [factionFilter, setFactionFilter] = useState<FactionFamilyId | 'all'>('all');
  const [forceRequest,setForceRequest] = useState<ForceRequest|null>(null);
  const openForces = useCallback((side:ForceSide,unit?:string) => {
    setSelectedArmyId(unit ?? null);
    setSelectedLocationId(null);
    setSelectedCharacterId(null);
    setActiveTab('story');
    setIsTimelineOpen(false);
    setMobilePanelOpen(true);
    setForceRequest({side,unit});
  },[]);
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
  const [isTimelineOpen, setIsTimelineOpen] = useState<boolean>(entry==='browse');
  const [viewTarget, setViewTarget] = useState<{ mode: 'chapter' | 'moment' | 'full'; seq: number }>({
    mode: 'moment',
    seq: 0,
  });

  useEffect(()=>save("layers",layers),[layers]);
  const overview = useMemo(
    () => resolveWorldState(chapterId, momentId, showFullBiography),
    [chapterId, momentId, showFullBiography]
  );

  const handleSelectChapter = useCallback((nextChapterId: string) => {
    const ch = CHAPTERS.find((c) => c.id === nextChapterId);
    if (!ch) return;
    setActiveTab('story');
    setChapterId(ch.id);
    setMomentId(ch.moments[0].id);
    setSelectedLocationId(null);
    setSelectedArmyId(null);
    setActiveStepOrder(null);
    setFocusArmyTarget(null);
    setFocusClashTarget(null);
    setFocusCoordTarget(null);
    setIsTimelineOpen(false);
    setViewTarget((prev) => ({ mode: filmOf(ch.id) ? 'moment' : 'chapter', seq: prev.seq + 1 }));
  }, []);

  const handleSelectMoment = useCallback((nextMomentId: string) => {
    setMomentId(nextMomentId);
    setSelectedArmyId(null);
    setActiveStepOrder(null);
    setFocusArmyTarget(null);
    setFocusClashTarget(null);
    setFocusCoordTarget(null);
    setViewTarget((prev) => ({ mode: 'moment', seq: prev.seq + 1 }));
  }, []);

  const handleStep = useCallback(
    (dir: 1 | -1) => {
      const next = stepChronicle(overview.chapter.id, overview.moment.id, dir);
      const changedChapter = next.chapterId !== overview.chapter.id;
      setActiveTab('story');
      setChapterId(next.chapterId);
      setMomentId(next.momentId);
      setSelectedArmyId(null);
      setSelectedLocationId(null);
      setActiveStepOrder(null);
      setFocusArmyTarget(null);
      setFocusClashTarget(null);
      setFocusCoordTarget(null);
      setViewTarget((prev) => ({
        mode: changedChapter && !filmOf(next.chapterId) ? 'chapter' : 'moment',
        seq: prev.seq + 1,
      }));
    },
    [overview.chapter.id, overview.moment.id]
  );

  const playback = usePlayback(momentId, handleSelectMoment, handleStep, activeStepOrder);
  useEffect(()=>{if(entry==='play')playback.seek(0,true)},[]);
  const shot = playback.shot;
  const currentOrder = shot?.step.order ?? activeStepOrder ?? (filmOf(chapterId) ? 1 : null);
  const world = useMemo(() => currentOrder ? atStoryStep(overview,currentOrder) : overview, [overview,currentOrder]);
  useEffect(() => {setForceRequest(null);},[momentId,currentOrder]);
  useEffect(() => {
    if (!shot) return;
    setForceRequest(null);
    setActiveTab('story');
    setMobilePanelOpen(false);
    setIsTimelineOpen(false);
    setSelectedLocationId(null);
    setSelectedCharacterId(null);
    setSelectedArmyId(null);
    setActiveStepOrder(shot.step.order);
    setViewTarget(prev=>prev.mode==='moment'?prev:{mode:'moment',seq:prev.seq+1});
    setFocusArmyTarget(null);
    setFocusClashTarget(null);
    setFocusCoordTarget(null);
  }, [shot]);

  // Keyboard navigation across timeline (ArrowLeft / ArrowRight) and Escape to close drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === 'Escape') {
        setMobilePanelOpen(false);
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
    setForceRequest(null);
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
    if (shot) playback.exit();
    setSelectedArmyId(armyId);
    setForceRequest(prev=>prev ? {...prev,unit:armyId} : null);
    setFocusArmyTarget((prev) => ({ armyId, seq: (prev?.seq ?? 0) + 1 }));
  }, [shot,playback]);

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
      setForceRequest(null);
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
    if (shot) playback.exit();
    setActiveTab('story');
    setForceRequest(null);
    setFocusArmyTarget(null);
    setFocusCoordTarget(null);
    setFocusClashTarget(null);
    setActiveStepOrder(step.order);
    setViewTarget(prev=>prev.mode==='moment'?prev:{mode:'moment',seq:prev.seq+1});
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
  }, [shot,playback]);

  return (
    <Chinese.Provider value={zh}><div lang={zh?"zh-Hant":"en"} className="chronicle-shell h-dvh w-screen flex flex-col overflow-hidden bg-[#0B0F14] text-[#EAE6DD]">
      <TopBar
        chapterNumber={world.chapter.number}
        chapterTitle={zh?world.chapter.title.zh:world.chapter.title.en}
        dateLabel={dateText(world.moment.dateLabel,zh)}
        isTimelineOpen={isTimelineOpen}
        onToggleTimeline={() => { setMobilePanelOpen(false); setIsTimelineOpen(v => !v); }}
        onGoHome={onLeave}
        onTogglePanelMobile={() => { setIsTimelineOpen(false); setMobilePanelOpen(v => !v); }}
        isPanelOpen={mobilePanelOpen}
      >
        <Library moment={momentId} step={currentOrder??1}
          language={()=>{save('zh',!zh);setZh(!zh)}}
          jump={(c,m,n)=>{playback.exit();handleSelectChapter(c);handleSelectMoment(m);setActiveStepOrder(n);setMobilePanelOpen(false)}}
          locate={(id,coord)=>{playback.exit();handleSelectLocation(id);setFocusCoordTarget(p=>({coord,seq:(p?.seq??0)+1}))}}/>
      </TopBar>

      <main className="relative flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {isTimelineOpen && (
          <TimelineDock
            activeChapter={world.chapter}
            activeMoment={world.moment}
            onSelectChapter={handleSelectChapter}
            onClose={() => setIsTimelineOpen(false)}
          />
        )}

        <ThreeKingdomsMap
          playback={playback}
          world={world}
          layers={layers}
          onToggleLayer={handleToggleLayer}
          factionFilter={factionFilter}
          onChangeFactionFilter={setFactionFilter}
          selectedLocationId={selectedLocationId}
          onSelectLocation={handleSelectLocation}
          selectedArmyId={selectedArmyId}
          onSelectArmy={handleSelectArmy}
          onForces={openForces}
          focusArmyTarget={focusArmyTarget}
          focusClashTarget={focusClashTarget}
          focusCoordTarget={focusCoordTarget}
          activeStepOrder={currentOrder}
          selectedCharacterId={selectedCharacterId}
          onSelectKeyFigure={id=>{
            if (beatOf(world.moment.id) >= 0 && (id === 'yuan-shao' || id === 'cao-cao')) openForces(id === 'yuan-shao' ? 'han' : 'wei');
            else handleSelectKeyFigure(id);
          }}
          followedCharacterIds={followedCharacterIds}
          viewTarget={viewTarget}
          onRequestFullChina={handleRequestFullChina}
          onRequestFocusChapter={handleRequestFocusChapter}
        />

        {/* Desktop persistent right dossier panel */}
        <div className="hidden lg:flex h-full shrink-0">
          <ContextPanel
            forceRequest={forceRequest}
            onOpenForces={openForces}
            onCloseForces={()=>{setForceRequest(null);setSelectedArmyId(null);}}
            cinematic={!!shot}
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
            activeStepOrder={currentOrder}
            onSelectStep={handleSelectStep}
            selectedCharacterId={selectedCharacterId}
            onSelectCharacter={setSelectedCharacterId}
            followedCharacterIds={followedCharacterIds}
            onToggleFollowCharacter={handleToggleFollow}
            showFullBiography={showFullBiography}
            onToggleFullBiography={() => setShowFullBiography((v) => !v)}
            onJumpToChapter={id=>{playback.exit();handleSelectChapter(id)}}
            onSelectMoment={id=>{playback.exit();handleSelectMoment(id)}}
            onStepPrev={()=>{playback.exit();handleStep(-1)}}
            onStepNext={()=>{playback.exit();handleStep(1)}}
          />
        </div>

        {/* Mobile slide-over dossier drawer */}
        {mobilePanelOpen && (
          <div className="mobile-reader lg:hidden shrink-0 h-[54%] z-40 flex flex-col bg-[#101918]">
            <div className="flex-1 min-h-0 overflow-hidden">
              <ContextPanel
            forceRequest={forceRequest}
            onOpenForces={openForces}
            onCloseForces={()=>{setForceRequest(null);setSelectedArmyId(null);}}
            cinematic={!!shot}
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
                activeStepOrder={currentOrder}
                onSelectStep={handleSelectStep}
                selectedCharacterId={selectedCharacterId}
                onSelectCharacter={setSelectedCharacterId}
                followedCharacterIds={followedCharacterIds}
                onToggleFollowCharacter={handleToggleFollow}
                showFullBiography={showFullBiography}
                onToggleFullBiography={() => setShowFullBiography((v) => !v)}
                onJumpToChapter={(id) => {
                  playback.exit();
                  handleSelectChapter(id);
                  setMobilePanelOpen(false);
                }}
                onSelectMoment={id=>{playback.exit();handleSelectMoment(id)}}
                onStepPrev={()=>{playback.exit();handleStep(-1)}}
                onStepNext={()=>{playback.exit();handleStep(1)}}
              />
            </div>
          </div>
        )}
      </main>
      <ChronicleRail playback={playback} chapter={world.chapter} moment={world.moment} order={currentOrder} onStep={handleStep} onMoment={handleSelectMoment}
        onChapter={id => { handleSelectChapter(id); setActiveTab('story'); }} />
    </div></Chinese.Provider>
  );
}
