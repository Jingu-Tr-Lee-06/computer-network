'use client';

import React from 'react';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';

interface TopToolbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  selectedChapter: ChapterItem;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onReset: () => void;
}

export default function TopToolbar({
  sidebarOpen,
  onToggleSidebar,
  selectedChapter,
  isPlaying,
  onTogglePlay,
  onStepForward,
  onReset,
}: TopToolbarProps) {
  return (
    <header className="h-12 px-2.5 sm:px-4 border-b border-neutral-200 bg-white flex items-center justify-between gap-2 sm:gap-4 shrink-0 z-10">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <button
          onClick={onToggleSidebar}
          title="좌측 목차 토글"
          aria-label="좌측 목차 토글"
          className="p-1.5 border border-neutral-200 hover:border-neutral-900 text-neutral-700 transition-colors shrink-0"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-3.5 h-3.5" />
          ) : (
            <PanelLeftOpen className="w-3.5 h-3.5" />
          )}
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="px-1.5 py-0.5 text-[10px] sm:text-[11px] font-mono bg-neutral-100 border border-neutral-200 text-neutral-700 shrink-0">
            {selectedChapter.num}
          </span>
          <h1 className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
            {selectedChapter.title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
          onClick={onTogglePlay}
          title={isPlaying ? '일시정지' : '자동 재생'}
          className={`px-2 sm:px-3 py-1.5 text-xs font-mono flex items-center gap-1 sm:gap-1.5 border transition-colors ${
            isPlaying
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800'
          }`}
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{isPlaying ? 'PAUSE' : 'RUN'}</span>
        </button>

        <button
          onClick={onStepForward}
          className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 transition-colors"
          title="다음 단계 실행"
        >
          <SkipForward className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">STEP</span>
        </button>

        <button
          onClick={onReset}
          className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 transition-colors"
          title="초기화"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">RESET</span>
        </button>
      </div>
    </header>
  );
}