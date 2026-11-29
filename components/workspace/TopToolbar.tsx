'use client';

import React from 'react';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  BookOpen,
  FileText,
  Cpu,
} from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';

interface TopToolbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  guideOpen: boolean;
  onToggleGuide: () => void;
  viewMode: 'docs' | 'lab';
  onChangeViewMode: (mode: 'docs' | 'lab') => void;
  selectedChapter: ChapterItem;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onReset: () => void;
}

export default function TopToolbar({
  sidebarOpen,
  onToggleSidebar,
  guideOpen,
  onToggleGuide,
  viewMode,
  onChangeViewMode,
  selectedChapter,
  isPlaying,
  onTogglePlay,
  onStepForward,
  onReset,
}: TopToolbarProps) {
  return (
    <header className="h-12 px-4 border-b border-neutral-200 bg-white flex items-center justify-between gap-4 shrink-0 z-10">
      {/* 좌측: 사이드바 토글 + 챕터 타이틀 */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleSidebar}
          title="좌측 목차 토글"
          className="p-1.5 border border-neutral-200 hover:border-neutral-900 text-neutral-700 transition-colors"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-3.5 h-3.5" />
          ) : (
            <PanelLeftOpen className="w-3.5 h-3.5" />
          )}
        </button>

        <div className="flex items-center gap-2 truncate">
          <span className="px-1.5 py-0.5 text-[11px] font-mono bg-neutral-100 border border-neutral-200 text-neutral-700">
            {selectedChapter.num}
          </span>
          <h1 className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
            {selectedChapter.title}
          </h1>
        </div>
      </div>

      {/* 중앙: STUDY DOCS (학습 문서) vs CANVAS LAB (실습 캔버스) 전환 탭 */}
      <div className="flex items-center border border-neutral-200 bg-neutral-50 p-0.5 shrink-0 font-mono text-xs">
        <button
          onClick={() => onChangeViewMode('docs')}
          className={`px-3 py-1 flex items-center gap-1.5 transition-colors ${
            viewMode === 'docs'
              ? 'bg-white text-neutral-900 font-bold shadow-xs border border-neutral-200'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <FileText className="w-3 h-3" />
          <span>STUDY DOCS</span>
        </button>
        <button
          onClick={() => onChangeViewMode('lab')}
          className={`px-3 py-1 flex items-center gap-1.5 transition-colors ${
            viewMode === 'lab'
              ? 'bg-neutral-900 text-white font-bold'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Cpu className="w-3 h-3" />
          <span>CANVAS LAB</span>
        </button>
      </div>

      {/* 우측: 시뮬레이터 실행 제어 (CANVAS LAB 모드일 때 활성화) + 가이드 토글 */}
      <div className="flex items-center gap-1.5 shrink-0">
        {viewMode === 'lab' && (
          <>
            <button
              onClick={onTogglePlay}
              className={`px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 border transition-colors ${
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
              className="px-2.5 py-1.5 text-xs font-mono flex items-center gap-1 border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 transition-colors"
              title="다음 단계 실행"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">STEP</span>
            </button>

            <button
              onClick={onReset}
              className="px-2.5 py-1.5 text-xs font-mono flex items-center gap-1 border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 transition-colors"
              title="초기화"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">RESET</span>
            </button>

            <div className="w-px h-5 bg-neutral-200 mx-1" />

            <button
              onClick={onToggleGuide}
              className={`px-2.5 py-1.5 text-xs font-mono flex items-center gap-1.5 border transition-colors ${
                guideOpen
                  ? 'border-neutral-900 bg-neutral-100 text-neutral-900 font-semibold'
                  : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-900'
              }`}
              title="우측 실습 가이드 토글"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">GUIDE</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
}