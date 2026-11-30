'use client';

import React, { useState, useEffect } from 'react';
import { CURRICULUM, ChapterItem } from '@/data/curriculum';
import { CHAPTER_PACKAGES } from '@/content/registry';
import SidebarNav from '@/components/workspace/SidebarNav';
import TopToolbar from '@/components/workspace/TopToolbar';
import ChapterDocView from '@/components/workspace/ChapterDocView';
import TextbookViewer from '@/components/workspace/TextbookViewer';

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState<ChapterItem>(
    CURRICULUM[0].chapters[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setSidebarOpen(true);
    }
  }, []);

  const handleSelectChapter = (chap: ChapterItem) => {
    setSelectedChapter(chap);
    setStep(0);
    setIsPlaying(false);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const chapterPkg = CHAPTER_PACKAGES[selectedChapter.id];

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-white text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white relative">
      {/* 좌측 목차: 데스크톱은 고정 사이드바, 모바일/태블릿은 오버레이 드로어 */}
      {sidebarOpen && (
        <>
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
          <div className="fixed inset-y-0 left-0 z-40 flex lg:static lg:z-auto max-w-[85vw] shadow-xl lg:shadow-none">
            <SidebarNav
              selectedChapter={selectedChapter}
              onSelectChapter={handleSelectChapter}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </>
      )}

      {/* 중앙 메인 영역 (우측 가이드 사이드바 제거로 전체 폭 활용) */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-white">
        <TopToolbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          selectedChapter={selectedChapter}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onStepForward={() => {
            setIsPlaying(false);
            setStep((s) => s + 1);
          }}
          onReset={() => {
            setIsPlaying(false);
            setStep(0);
          }}
        />

        <div className="flex-1 flex min-h-0 overflow-hidden">
          {chapterPkg ? (
            <TextbookViewer
              key={chapterPkg.id}
              pkg={chapterPkg}
              labProps={{ step, setStep, isPlaying, setIsPlaying }}
            />
          ) : (
            <ChapterDocView
              key={selectedChapter.id}
              chapter={selectedChapter}
              onSwitchToLab={() => {}}
            />
          )}
        </div>
      </div>
    </div>
  );
}