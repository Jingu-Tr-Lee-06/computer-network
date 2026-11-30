'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  ChevronDown,
  Search,
  X,
  Grid,
} from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { ChapterPackage } from '@/content/types';
import { DsCurriculumGroup, DsChapterItem } from '@/data/subjects/dsCurriculum';
import TextbookViewer from '@/components/workspace/TextbookViewer';

interface SubjectWorkspaceProps {
  subjectId: string;
  subjectShortLabel: string;
  curriculum: DsCurriculumGroup[];
  packages: Record<string, ChapterPackage>;
}

export default function SubjectWorkspace({
  subjectId,
  subjectShortLabel,
  curriculum,
  packages,
}: SubjectWorkspaceProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSubjectsOpen, setMobileSubjectsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<DsChapterItem>(
    curriculum[0].chapters[0]
  );
  const [expandedParts, setExpandedParts] = useState<Record<string, boolean>>({
    'Part I': true,
    'Part II': true,
    'Part III': true,
    'Part IV': true,
    'Part V': true,
    'Part VI': true,
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setSidebarOpen(true);
    }
  }, []);

  const handleSelectChapter = (chap: DsChapterItem) => {
    setSelectedChapter(chap);
    setStep(0);
    setIsPlaying(false);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const chapterPkg = packages[selectedChapter.id];

  const filteredCurriculum = curriculum
    .map((group) => ({
      ...group,
      chapters: group.chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.num.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.sections.some((s) =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
      ),
    }))
    .filter((group) => group.chapters.length > 0);

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-white text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white relative">
      {/* 1. 좌측 목차 사이드바 (챕터 + 세부 절 하위 목록 표시) */}
      {sidebarOpen && (
        <>
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
          <aside className="fixed inset-y-0 left-0 z-40 lg:static lg:z-auto w-72 max-w-[85vw] shrink-0 border-r border-black/15 bg-white flex flex-col h-full shadow-xl lg:shadow-none">
            <div className="h-12 px-4 border-b border-black/10 flex items-center justify-between shrink-0">
              <Link
                href="/"
                title="정보 임용 연구소 메인으로 이동"
                className="flex items-center gap-2 min-w-0 group"
              >
                <div className="w-2.5 h-2.5 bg-[#111111] group-hover:bg-blue-600 transition-colors shrink-0" />
                <span className="text-xs font-mono font-bold tracking-tight uppercase truncate">
                  정보 임용 연구소
                </span>
              </Link>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-mono text-neutral-500">
                  {subjectShortLabel}
                </span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  aria-label="목차 닫기"
                  className="p-1 text-neutral-500 hover:text-black lg:hidden"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-2.5 border-b border-black/10 shrink-0">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="단원, 절 제목 검색..."
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-neutral-50 border border-black/15 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto divide-y divide-black/10">
              {filteredCurriculum.map((group) => {
                const isOpen = searchQuery ? true : expandedParts[group.part];
                return (
                  <div key={group.part} className="py-1">
                    <button
                      onClick={() =>
                        setExpandedParts((p) => ({ ...p, [group.part]: !p[group.part] }))
                      }
                      className="w-full px-3.5 py-2 flex items-center justify-between text-left hover:bg-neutral-50"
                    >
                      <div className="min-w-0 pr-2">
                        <span className="text-[10px] font-mono text-neutral-400 block">
                          {group.part}
                        </span>
                        <span className="text-xs font-semibold text-neutral-800 block truncate">
                          {group.title}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <ul className="mt-0.5 mb-2 space-y-1 px-2">
                        {group.chapters.map((chap) => {
                          const active = selectedChapter.id === chap.id;
                          return (
                            <li key={chap.id}>
                              <button
                                onClick={() => handleSelectChapter(chap)}
                                className={`w-full px-2.5 py-1.5 text-left text-xs transition-colors ${
                                  active
                                    ? 'bg-[#111111] text-white font-semibold'
                                    : 'text-neutral-700 hover:bg-neutral-100'
                                }`}
                              >
                                <div className="truncate">
                                  <span
                                    className={`font-mono text-[11px] mr-1.5 ${
                                      active ? 'text-neutral-300' : 'text-neutral-400'
                                    }`}
                                  >
                                    {chap.num}
                                  </span>
                                  <span>{chap.title}</span>
                                </div>
                              </button>

                              {/* 현재 선택된 챕터의 세부 절(1.1, 1.2...) 목록 표시 */}
                              {active && chap.sections.length > 0 && (
                                <div className="mt-1 ml-2 pl-2 border-l border-black/20 space-y-0.5">
                                  {chap.sections.map((sec) => (
                                    <div
                                      key={sec.num}
                                      className="text-[11px] font-mono text-neutral-600 py-0.5 truncate"
                                    >
                                      <span className="text-neutral-400 mr-1">{sec.num}</span>
                                      {sec.title}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>
        </>
      )}

      {/* 2. 우측 메인 툴바 + 교과서/시뮬레이터 영역 */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-white">
        <header className="border-b border-black/15 bg-white shrink-0 z-10 relative">
          <div className="h-12 px-2.5 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                title="좌측 목차 토글"
                className="p-1.5 border border-black/15 hover:border-[#111111] text-neutral-700 shrink-0"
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
                  className="flex items-center gap-1.5 pr-1 text-xs font-mono font-bold text-[#111111] shrink-0"
                >
                  <span className="w-2.5 h-2.5 bg-[#111111]" />
                  <span className="hidden sm:inline">정보 임용 연구소</span>
                </Link>
              )}

              <div className="w-px h-4 bg-black/15 shrink-0" />

              {/* 데스크톱 12과목 1줄 내비게이션 */}
              <nav className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar flex-1">
                <Link
                  href="/"
                  className="px-2 py-1 text-[11px] font-mono shrink-0 border border-transparent text-neutral-600 hover:border-black/20"
                >
                  OVERVIEW
                </Link>
                {SUBJECTS.map((subj, idx) => {
                  const isCurrent = subj.id === subjectId;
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

              {/* 모바일 현재 챕터명 */}
              <div className="flex md:hidden items-center gap-1.5 min-w-0">
                <span className="px-1.5 py-0.5 text-[10px] font-mono bg-neutral-100 border border-black/15 shrink-0">
                  {selectedChapter.num}
                </span>
                <span className="text-xs font-semibold truncate">{selectedChapter.title}</span>
              </div>
            </div>

            {/* 우측 시뮬레이션 컨트롤 */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <button
                onClick={() => setMobileSubjectsOpen((v) => !v)}
                className="md:hidden p-1.5 border border-black/15 bg-white text-neutral-700"
                aria-label="전체 12과목 전환"
              >
                {mobileSubjectsOpen ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <Grid className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                onClick={() => setIsPlaying((p) => !p)}
                className={`px-2 sm:px-3 py-1.5 text-xs font-mono flex items-center gap-1 border ${
                  isPlaying
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-[#111111] bg-[#111111] text-white'
                }`}
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlaying ? 'PAUSE' : 'RUN'}</span>
              </button>

              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStep((s) => s + 1);
                }}
                className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-black/15 bg-white text-neutral-700 hover:border-[#111111]"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">STEP</span>
              </button>

              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStep(0);
                }}
                className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-mono flex items-center gap-1 border border-black/15 bg-white text-neutral-700 hover:border-[#111111]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">RESET</span>
              </button>
            </div>
          </div>

          {mobileSubjectsOpen && (
            <nav className="md:hidden border-t border-black/10 bg-[#FAFAFA] p-2.5 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileSubjectsOpen(false)}
                className="px-2.5 py-1.5 text-xs font-mono border border-black/10 bg-white"
              >
                00. OVERVIEW
              </Link>
              {SUBJECTS.map((subj, idx) => {
                const isCurrent = subj.id === subjectId;
                const shortNum = String(idx + 1).padStart(2, '0');
                return (
                  <Link
                    key={subj.id}
                    href={subj.href}
                    onClick={() => setMobileSubjectsOpen(false)}
                    className={`px-2.5 py-1.5 text-xs font-mono border truncate ${
                      isCurrent
                        ? 'border-[#111111] bg-[#111111] text-white font-bold'
                        : 'border-black/10 bg-white'
                    }`}
                  >
                    <span className="opacity-60 mr-1">{shortNum}</span>
                    {subj.shortTitle}
                  </Link>
                );
              })}
            </nav>
          )}
        </header>

        {/* 중앙 본문 + 세부 절(SECTIONS) 탭 + 인라인 시뮬레이션 */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {chapterPkg ? (
            <TextbookViewer
              key={chapterPkg.id}
              pkg={chapterPkg}
              labProps={{ step, setStep, isPlaying, setIsPlaying }}
            />
          ) : (
            <div className="flex-1 canvas-dot-grid p-6 sm:p-10 overflow-y-auto">
              <div className="max-w-3xl mx-auto border border-black/15 bg-white p-6 space-y-4">
                <div className="text-xs font-mono text-neutral-400">
                  {selectedChapter.num}
                </div>
                <h2 className="text-2xl font-bold">{selectedChapter.title}</h2>
                <div className="border-t border-black/10 pt-4 space-y-2">
                  <div className="text-xs font-mono font-bold text-neutral-700">
                    세부 학습 절(Sections) 구성 목록
                  </div>
                  {selectedChapter.sections.map((s) => (
                    <div
                      key={s.num}
                      className="px-3 py-2 border border-black/10 bg-[#FAFAFA] text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div>
                        <span className="font-bold mr-2">{s.num}</span>
                        <span>{s.title}</span>
                      </div>
                      <span className="text-[11px] text-neutral-500">{s.simTopic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}