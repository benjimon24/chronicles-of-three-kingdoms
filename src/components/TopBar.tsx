import {useChinese} from '../data/reader';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TopBarProps {
  children?: React.ReactNode;
  chapterNumber: number;
  chapterTitle: string;
  dateLabel: string;
  isTimelineOpen: boolean;
  onToggleTimeline: () => void;
  onGoHome: () => void;
  onTogglePanelMobile: () => void;
  isPanelOpen: boolean;
}

export function TopBar({
  children,
  chapterNumber,
  chapterTitle,
  dateLabel,
  isTimelineOpen,
  onToggleTimeline,
  onGoHome,
  onTogglePanelMobile,
  isPanelOpen,
}: TopBarProps) {
  const zh=useChinese();
  return (
    <header className="atlas-masthead h-14 shrink-0 px-4 lg:px-6 flex items-center justify-between gap-4 border-b border-[var(--color-atlas-border)] bg-[#0B0F14]/98 backdrop-blur-md z-40">
      {/* Masthead wordmark */}
      <a
        href="/"
        aria-label={zh?'回到首頁':'Three Kingdoms Atlas, start page'}
        onClick={(e) => {
          e.preventDefault();
          onGoHome();
        }}
        className="atlas-wordmark text-lg sm:text-xl font-semibold tracking-tight text-[#EAE6DD] whitespace-nowrap shrink-0 hover:text-white transition-colors"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <span className="seal" lang="zh-Hant" aria-hidden="true">三國</span>
        <span>{zh?'三國':'Three Kingdoms'}<span className="hidden sm:inline">{zh?'地圖':' Atlas'}</span></span>
      </a>

      {/* Chapter select button — opens the 184–280 CE era timeline drawer right underneath */}
      <button
        type="button"
        onClick={onToggleTimeline}
        aria-expanded={isTimelineOpen}
        aria-controls="era-timeline-drawer"
        aria-label={`Select chapter — currently Chapter ${chapterNumber}: ${chapterTitle}`}
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md border text-[13px] transition-colors min-w-0 cursor-pointer ${
          isTimelineOpen
            ? 'border-[#FDE68A]/60 bg-[#1B1811] text-[#EAE6DD]'
            : 'border-[var(--color-atlas-border)] bg-[#131A24] hover:bg-[#1A2433] text-[#CFCBC1] hover:text-[#EAE6DD]'
        }`}
      >
        <span className="font-mono tabular-nums text-[#FDE68A] shrink-0">
          {zh?'章':'Ch.'} {String(chapterNumber).padStart(2, '0')}
        </span>
        <span aria-hidden="true" className="text-[#5C616B] hidden sm:inline">·</span>
        <span className="font-medium text-[#EAE6DD] truncate hidden sm:inline">
          {chapterTitle}
        </span>
        <span aria-hidden="true" className="text-[#5C616B] hidden xl:inline">·</span>
        <span className="font-mono tabular-nums text-[#9B988F] shrink-0 hidden xl:inline">
          {dateLabel}
        </span>
        {isTimelineOpen ? (
          <ChevronUp className="w-3.5 h-3.5 text-[#FDE68A] shrink-0 ml-0.5" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-[#9B988F] shrink-0 ml-0.5" />
        )}
      </button>

      {/* Right slot: era span on desktop + mobile-only dossier toggle */}
      <div className="flex items-center gap-2 shrink-0">
        {children}
        <button
          type="button"
          onClick={onTogglePanelMobile}
          aria-expanded={isPanelOpen}
          className="lg:hidden inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md border border-[#EAE6DD]/20 bg-[#171F2A] text-[#EAE6DD] hover:bg-[#1E2836] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPanelOpen ? (zh?'地圖':'Map') : (zh?'卷宗':'Dossier')}
        </button>
      </div>
    </header>
  );
}
