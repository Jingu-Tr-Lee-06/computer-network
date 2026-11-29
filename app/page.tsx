'use client';

import React, { useState } from 'react';
import { CURRICULUM, ChapterItem } from '@/data/curriculum';
import { CHAPTER_PACKAGES } from '@/content/registry';
import SidebarNav from '@/components/workspace/SidebarNav';
import TopToolbar from '@/components/workspace/TopToolbar';
import InfiniteCanvas from '@/components/workspace/InfiniteCanvas';
import BottomInspector from '@/components/workspace/BottomInspector';
import ChapterGuidePanel from '@/components/workspace/ChapterGuidePanel';
import ChapterDocView from '@/components/workspace/ChapterDocView';
import TextbookViewer from '@/components/workspace/TextbookViewer';
import SimulationRegistry from '@/components/simulations/SimulationRegistry';

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [guideOpen, setGuideOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'docs' | 'lab'>('docs');
  const [selectedChapter, setSelectedChapter] = useState<ChapterItem>(
    CURRICULUM[0].chapters[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const handleSelectChapter = (chap: ChapterItem) => {
    setSelectedChapter(chap);
    setStep(0);
    setIsPlaying(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // 챕터별 상세 모듈 패키지(content/chXX)가 구축된 경우 교과서 완전판 뷰어 사용
  const chapterPkg = CHAPTER_PACKAGES[selectedChapter.id];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white">
      {sidebarOpen && (
        <SidebarNav
          selectedChapter={selectedChapter}
          onSelectChapter={handleSelectChapter}
        />
      )}

      <div className="flex-1 flex flex-col h-full min-w-0 bg-white">
        <TopToolbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          guideOpen={guideOpen}
          onToggleGuide={() => setGuideOpen((v) => !v)}
          viewMode={viewMode}
          onChangeViewMode={(mode) => {
            setIsPlaying(false);
            setViewMode(mode);
          }}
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

        {chapterPkg && viewMode === 'docs' ? (
          <TextbookViewer
            key={chapterPkg.id}
            pkg={chapterPkg}
            labProps={{ step, setStep, isPlaying, setIsPlaying }}
          />
        ) : viewMode === 'docs' ? (
          <ChapterDocView
            key={selectedChapter.id}
            chapter={selectedChapter}
            onSwitchToLab={() => setViewMode('lab')}
          />
        ) : (
          <>
            <div className="flex-1 flex min-h-0 overflow-hidden">
              <InfiniteCanvas zoom={zoom} setZoom={setZoom} pan={pan} setPan={setPan}>
                <SimulationRegistry
                  chapter={selectedChapter}
                  step={step}
                  setStep={setStep}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
              </InfiniteCanvas>

              {guideOpen && (
                <ChapterGuidePanel
                  chapter={selectedChapter}
                  onClose={() => setGuideOpen(false)}
                />
              )}
            </div>

            <BottomInspector
              selectedChapter={selectedChapter}
              isPlaying={isPlaying}
              step={step}
            />
          </>
        )}
      </div>
    </div>
  );
}