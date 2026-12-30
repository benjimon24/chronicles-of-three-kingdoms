import {useChinese} from '../data/reader';
import { X } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ERAS, getFactionColor } from '../data/factions';
import { yearToPercent } from '../engine/worldEngine';
import type { ChapterData, StoryMoment } from '../types/atlas';

interface TimelineDockProps {
  activeChapter: ChapterData;
  activeMoment: StoryMoment;
  onSelectChapter: (chapterId: string) => void;
  onClose: () => void;
}

export function TimelineDock({
  activeChapter,
  activeMoment,
  onSelectChapter,
  onClose,
}: TimelineDockProps) {
  const zh=useChinese();
  const activePercent = yearToPercent(activeMoment.year);

  return (
    <>
      {/* Subtle scrim so clicking outside closes the chapter timeline drawer cleanly */}
      <div
        className="absolute inset-0 z-30 bg-[#05080D]/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <section
        id="era-timeline-drawer"
        aria-label="Chapter Select & Historical Era Timeline (184–280 CE)"
        className="absolute top-0 left-0 right-0 z-40 border-b border-[var(--color-atlas-border)] bg-[#0C1118]/98 backdrop-blur-md shadow-2xl px-4 lg:px-6 pt-3 pb-4 space-y-3.5 max-h-[82vh] overflow-y-auto"
      >
        {/* Header row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[13px] min-w-0">
            <span className="font-semibold text-[#EAE6DD]">{zh?'選擇章節':'Select Chapter'}</span>
            <span aria-hidden="true" className="text-[#5C616B]">·</span>
            <span className="font-mono tabular-nums text-[#9B988F]">184–280 CE</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapter timeline"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--color-atlas-border)] text-xs text-[#CFCBC1] hover:text-[#EAE6DD] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <span>{zh?'關閉':'Close'}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 184–280 CE Interactive Era Track */}
        <div className="hidden md:flex flex-col gap-1 px-2 pt-1 pb-4">
          <div className="relative h-4 text-[11.5px] text-[#9B988F] select-none">
            {ERAS.map((era) => {
              const left = yearToPercent(era.startYear);
              const width = yearToPercent(era.endYear) - left;
              return (
                <span
                  key={era.id}
                  className="absolute top-0 truncate pr-2 border-l border-[var(--color-atlas-border)] pl-1.5 leading-none"
                  style={{ left: `${left}%`, width: `${width}%` }}
                >
                  {era.label}
                </span>
              );
            })}
          </div>

          <div className="relative h-7 flex items-center">
            <div className="w-full h-[2px] bg-[#242E3B] rounded-full relative">
              <div
                className="h-full bg-[#FDE68A]/70 rounded-full transition-all duration-300"
                style={{ width: `${activePercent}%` }}
              />
            </div>

            {CHAPTERS.map((ch) => {
              const left = yearToPercent(ch.year);
              const isActive = ch.id === activeChapter.id;
              const nodeColor = getFactionColor(ch.primaryFactions[0] ?? 'han');
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  title={`Ch. ${ch.number}: ${zh?ch.title.zh:ch.title.en} (${ch.yearLabel})`}
                  aria-label={`Chapter ${ch.number}: ${zh?ch.title.zh:ch.title.en} (${ch.yearLabel})`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                  style={{ left: `${left}%` }}
                >
                  <span
                    className={`rounded-full transition-transform duration-150 ${
                      isActive
                        ? 'w-3.5 h-3.5 ring-2 ring-[#FDE68A] ring-offset-2 ring-offset-[#0C1118] scale-110'
                        : 'w-2.5 h-2.5 opacity-85 group-hover:opacity-100 group-hover:scale-125'
                    }`}
                    style={{ backgroundColor: nodeColor }}
                  />
                  <span
                    className={`absolute top-5 font-mono tabular-nums text-[11px] whitespace-nowrap transition-opacity ${
                      isActive
                        ? 'text-[#FDE68A] font-semibold opacity-100'
                        : ch.year === 184 || ch.year === 280
                        ? 'text-[#9B988F] opacity-75 group-hover:opacity-100'
                        : 'text-[#EAE6DD] opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {ch.year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 13-chapter grid for effortless direct selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5">
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === activeChapter.id;
            const nodeColor = getFactionColor(ch.primaryFactions[0] ?? 'han');
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className={`text-left flex items-center gap-2.5 px-3 py-2.5 rounded-md border text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#FDE68A]/55 bg-[#1B1811] text-[#EAE6DD]'
                    : 'border-[var(--color-atlas-border)] bg-[#121923] hover:bg-[#192331] text-[#CFCBC1] hover:text-[#EAE6DD]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: nodeColor }}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    <span className="font-mono tabular-nums text-xs text-[#9B988F] mr-1.5">
                      {String(ch.number).padStart(2, '0')}
                    </span>
                    {zh?ch.title.zh:ch.title.en}
                  </span>
                  <span className="block text-[11.5px] font-mono tabular-nums text-[#9B988F]">
                    {ch.yearLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
