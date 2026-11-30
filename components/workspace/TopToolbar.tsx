'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  Grid,
  X,
} from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';
import { SUBJECTS } from '@/data/subjects';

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
  const [mobileSubjectsOpen, setMobileSubjectsOpen] = useState(false);

  return (
    <header className="border-b border-black/15 bg-white shrink-0 z-10 relative">
      <div className="h-12 px-2.5 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
        {/* 좌측: 목차 토글 + 사이드바 닫혔을 때 로고 + 12과목 1줄 내비 */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            onClick={onToggleSidebar}
            title="좌측 목차 토글"
            aria-label="좌측 목차 토글"
            className="p-1.5 border border-black/15 hover:border-[#111111] text-neutral-700 transition-colors shrink-0"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-3.5 h-3.5" />
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5" />
            )}
          </button>

          {!sidebarOpen && (
            <Link
              href="/"
              title="메인 랜딩 페이지로 이동"
              className="flex items-center gap-1.5 pr-1 text-xs font-mono font-bold text-[#111111] hover:text-blue-600 shrink-0 transition-colors"
            >
              <span className="w-2.5 h-2.5 bg-[#111111]" />
              <span className="hidden sm:inline">정보 임용 연구소</span>
            </Link>
          )}

          <div className="w-px h-4 bg-black/15 shrink-0" />

          {/* 데스크톱(md 이상): 1줄 통합 12과목 내비게이션 */}
          <nav
            aria-label="과목 빠른 전환"
            className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar flex-1"
          >
            <Link
              href="/"
              className="px-2 py-1 text-[11px] font-mono shrink-0 border border-transparent text-neutral-600 hover:border-black/20 hover:bg-neutral-50 transition-colors"
            >
              OVERVIEW
            </Link>

            {SUBJECTS.map((subj, idx) => {
              const isCurrent = subj.id === 'network';
              const shortNum = String(idx + 1).padStart(2, '0');

              return (
                <Link
                  key={subj.id}
                  href={subj.href}
                  className={`px-2 py-1 text-[11px] font-mono shrink-0 border flex items-center gap-1 transition-colors ${
                    isCurrent
                      ? 'border-[#111111] bg-[#111111] text-white font-bold'
                      : 'border-transparent text-neutral-600 hover:border-black/20 hover:bg-neutral-50'
                  }`}
                >
                  <span className={isCurrent ? 'text-neutral-300' : 'text-neutral-400'}>
                    {shortNum}
                  </span>
                  <span>{subj.shortTitle}</span>
                </Link>
              );
            })}
          </nav>

          {/* 모바일(md 미만): 현재 챕터명 */}
          <div className="flex md:hidden items-center gap-1.5 min-w-0">
            <span className="px-1.5 py-0.5 text-[10px] font-mono bg-neutral-100 border border-black/15 text-neutral-700 shrink-0">
              {selectedChapter.num}
            </span>
            <span className="text-xs font-semibold text-[#111111] truncate">
              {selectedChapter.title}
            </span>
          </div>
        </div>

        {/* 우측: 모바일 과목 전환 버튼 + 시뮬레이션 실행 제어 */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => setMobileSubjectsOpen((v) => !v)}
            title="전체 12과목 전환"
            aria-label="전체 12과목 전환"
            className="md:hidden p-1.5 border border-black/15 bg-white text-neutral-700 hover:border-[#111111] transition-colors"
          >
            {mobileSubjectsOpen ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <Grid className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            onClick={onTogglePlay}
            title={isPlaying ? '일시정지' : '자동 재생'}
            className={`px-2 sm:px-3 py-1.5 text-xs font-mono flex items-center gap-1 sm:gap-1.5 border transition-colors ${
              isPlaying
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-[#111111] bg-[#111111] text-white hover:bg-neutral-800'
            }`}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isPlaying ? 'PAUSE' : 'RUN'}</span>
          </button>

          <button
            onClick={onStepForward}
            className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-black/15 bg-white text-neutral-700 hover:border-[#111111] transition-colors"
            title="다음 단계 실행"
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">STEP</span>
          </button>

          <button
            onClick={onReset}
            className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-black/15 bg-white text-neutral-700 hover:border-[#111111] transition-colors"
            title="초기화"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">RESET</span>
          </button>
        </div>
      </div>

      {/* 모바일 전용 12과목 빠른 전환 드롭다운 */}
      {mobileSubjectsOpen && (
        <nav
          aria-label="모바일 과목 빠른 전환"
          className="md:hidden border-t border-black/10 bg-[#FAFAFA] p-2.5 grid grid-cols-2 sm:grid-cols-3 gap-1.5"
        >
          <Link
            href="/"
            onClick={() => setMobileSubjectsOpen(false)}
            className="px-2.5 py-1.5 text-xs font-mono border border-black/10 bg-white text-neutral-800"
          >
            00. OVERVIEW
          </Link>
          {SUBJECTS.map((subj, idx) => {
            const isCurrent = subj.id === 'network';
            const shortNum = String(idx + 1).padStart(2, '0');
            return (
              <Link
                key={subj.id}
                href={subj.href}
                onClick={() => setMobileSubjectsOpen(false)}
                className={`px-2.5 py-1.5 text-xs font-mono border truncate ${
                  isCurrent
                    ? 'border-[#111111] bg-[#111111] text-white font-bold'
                    : 'border-black/10 bg-white text-neutral-800'
                }`}
              >
                <span className={isCurrent ? 'text-neutral-300 mr-1' : 'text-neutral-400 mr-1'}>
                  {shortNum}
                </span>
                {subj.shortTitle}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}