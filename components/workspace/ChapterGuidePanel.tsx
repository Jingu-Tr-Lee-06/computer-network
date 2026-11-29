'use client';

import React from 'react';
import { BookOpen, Sliders, CheckCircle2, PanelRightClose } from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';
import { CHAPTER_GUIDES } from '@/data/chapterGuides';

interface ChapterGuidePanelProps {
  chapter: ChapterItem;
  onClose: () => void;
}

export default function ChapterGuidePanel({ chapter, onClose }: ChapterGuidePanelProps) {
  const guide = CHAPTER_GUIDES[chapter.id] || {
    summary: '이 챕터의 핵심 네트워크 프로토콜 동작과 파라미터 변화를 캔버스에서 직접 조작하며 확인합니다.',
    howTo: ['상단 컨트롤 및 입력값을 변경하며 다이어그램 변화를 관찰하세요.'],
    takeaway: '프로토콜의 입력 조건에 따른 상태 전이와 출력 결과를 비교해 보세요.',
  };

  return (
    <aside className="w-80 shrink-0 border-l border-neutral-200 bg-white flex flex-col h-full z-20 overflow-y-auto">
      {/* 상단 헤더 */}
      <div className="h-12 px-4 border-b border-neutral-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-neutral-700" />
          <span className="text-xs font-mono font-bold tracking-tight uppercase text-neutral-900">
            LAB GUIDE // {chapter.num}
          </span>
        </div>
        <button
          onClick={onClose}
          title="가이드 패널 닫기"
          className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
        >
          <PanelRightClose className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 본문 3단 구성: 개념 요약 -> 실습 방법 -> 핵심 포인트 */}
      <div className="p-4 space-y-5 text-xs leading-relaxed">
        {/* 1. 학습 개념 */}
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
            01 // CONCEPT OVERVIEW
          </div>
          <p className="text-neutral-800 bg-neutral-50 border border-neutral-200 p-3">
            {guide.summary}
          </p>
        </div>

        {/* 2. 실습 조작 방법 */}
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
            <Sliders className="w-3 h-3 text-blue-600" />
            <span>02 // HOW TO EXPERIMENT</span>
          </div>
          <ol className="space-y-2">
            {guide.howTo.map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-2 text-neutral-700">
                <span className="shrink-0 w-4 h-4 mt-0.5 bg-neutral-900 text-white font-mono text-[10px] flex items-center justify-center">
                  {idx + 1}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 3. 핵심 관찰 포인트 */}
        <div className="pt-3 border-t border-neutral-200">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-blue-600 font-semibold mb-1.5">
            <CheckCircle2 className="w-3 h-3" />
            <span>03 // KEY TAKEAWAY</span>
          </div>
          <div className="p-3 border border-blue-200 bg-blue-50/40 text-neutral-800">
            {guide.takeaway}
          </div>
        </div>
      </div>
    </aside>
  );
}