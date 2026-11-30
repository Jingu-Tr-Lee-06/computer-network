'use client';

import React from 'react';
import {
  BookOpen,
  Sliders,
  CheckCircle2,
  PanelRightClose,
  X,
  MousePointerClick,
  Eye,
} from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';
import { CHAPTER_GUIDES } from '@/data/chapterGuides';

interface ChapterGuidePanelProps {
  chapter: ChapterItem;
  onClose: () => void;
}

export default function ChapterGuidePanel({ chapter, onClose }: ChapterGuidePanelProps) {
  const guide = CHAPTER_GUIDES[chapter.id] || {
    summary:
      '이 챕터의 핵심 네트워크 프로토콜 동작과 파라미터 변화를 본문 내 시뮬레이터에서 직접 조작하며 확인합니다.',
    controls: [
      {
        name: '상단 RUN / STEP / RESET',
        desc: '시뮬레이션의 자동 재생, 1단계씩 수동 진행, 초기 상태 복원을 제어합니다.',
      },
      {
        name: '시뮬레이터 내부 입력 및 버튼',
        desc: '프로토콜 파라미터나 토폴로지 상태를 변경해 실시간 응답을 확인합니다.',
      },
    ],
    howTo: [
      '먼저 기본 설정 상태에서 RUN 또는 STEP 버튼을 눌러 정상 프로토콜 흐름을 단계별로 관찰하세요.',
      '입력 파라미터(주소, 크기, 가중치, 이벤트 버튼)를 변경한 뒤 출력 수치와 상태 전이가 어떻게 달라지는지 비교해 보세요.',
    ],
    observation: [
      '강조 표시(파란색/초록색)는 현재 활성화된 경로·상태를, 붉은색 표시는 오류·폐기·임계치 초과를 나타냅니다.',
    ],
    takeaway:
      '입력 조건 변화에 따른 프로토콜의 상태 전이 규칙과 수식 계산 결과를 본문 이론과 연결해 정리해 보세요.',
  };

  return (
    <aside className="w-80 lg:w-96 max-w-[88vw] shrink-0 border-l border-neutral-200 bg-white flex flex-col h-full z-20 overflow-y-auto">
      {/* 상단 헤더 */}
      <div className="sticky top-0 z-10 h-12 px-4 border-b border-neutral-200 bg-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
          <span className="text-xs font-mono font-bold tracking-tight uppercase text-neutral-900 truncate">
            LAB MANUAL // {chapter.num}
          </span>
        </div>
        <button
          onClick={onClose}
          title="가이드 패널 닫기"
          aria-label="가이드 패널 닫기"
          className="p-1.5 -mr-1 text-neutral-500 hover:text-neutral-900 transition-colors shrink-0"
        >
          <PanelRightClose className="w-4 h-4 hidden lg:block" />
          <X className="w-4 h-4 lg:hidden" />
        </button>
      </div>

      {/* 본문 5단 심층 실습 매뉴얼 */}
      <div className="p-4 space-y-5 text-xs leading-relaxed">
        {/* 01. 실습 배경 및 원리 */}
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
            01 // SIMULATION OVERVIEW
          </div>
          <p className="text-neutral-800 bg-neutral-50 border border-neutral-200 p-3 break-keep">
            {guide.summary}
          </p>
        </div>

        {/* 02. 조작 컨트롤 및 파라미터 설명 */}
        {guide.controls && guide.controls.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
              <MousePointerClick className="w-3 h-3 text-neutral-700" />
              <span>02 // CONTROLS & PARAMETERS</span>
            </div>
            <div className="space-y-2">
              {guide.controls.map((ctrl, idx) => (
                <div key={idx} className="border border-neutral-200 bg-[#FCFCFD] p-2.5">
                  <div className="font-mono font-bold text-[11px] text-neutral-900">
                    {ctrl.name}
                  </div>
                  <div className="text-neutral-600 mt-0.5 break-keep">{ctrl.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 03. 단계별 추천 실험 시나리오 */}
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
            <Sliders className="w-3 h-3 text-blue-600" />
            <span>03 // STEP-BY-STEP EXPERIMENT</span>
          </div>
          <ol className="space-y-2.5">
            {guide.howTo.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-2 text-neutral-700">
                <span className="shrink-0 w-4 h-4 mt-0.5 bg-neutral-900 text-white font-mono text-[10px] flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="break-keep">{stepText}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 04. 결과 해석 및 관찰 포인트 */}
        {guide.observation && guide.observation.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
              <Eye className="w-3 h-3 text-emerald-600" />
              <span>04 // HOW TO READ RESULTS</span>
            </div>
            <ul className="space-y-1.5 bg-emerald-50/40 border border-emerald-200 p-3 text-neutral-800">
              {guide.observation.map((obs, idx) => (
                <li key={idx} className="flex items-start gap-2 break-keep">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{obs}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 05. 핵심 결론 */}
        <div className="pt-3 border-t border-neutral-200">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-blue-600 font-semibold mb-1.5">
            <CheckCircle2 className="w-3 h-3" />
            <span>05 // KEY TAKEAWAY</span>
          </div>
          <div className="p-3 border border-blue-200 bg-blue-50/40 text-neutral-800 break-keep">
            {guide.takeaway}
          </div>
        </div>
      </div>
    </aside>
  );
}