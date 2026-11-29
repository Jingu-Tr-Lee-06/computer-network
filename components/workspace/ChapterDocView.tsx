'use client';

import React, { useState } from 'react';
import { BookOpen, Play, CheckCircle2, HelpCircle, ChevronRight } from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';
import { CHAPTER_DOCS } from '@/data/chapterDocs';
import { CHAPTER_GUIDES } from '@/data/chapterGuides';

interface ChapterDocViewProps {
  chapter: ChapterItem;
  onSwitchToLab: () => void;
}

export default function ChapterDocView({ chapter, onSwitchToLab }: ChapterDocViewProps) {
  const [showAnswer, setShowAnswer] = useState(false);

  // 상세 문서가 등록된 챕터는 CHAPTER_DOCS를 사용하고, 나머지 챕터는 CHAPTER_GUIDES 기반 표준 학습 노트로 자동 폴백
  const doc = CHAPTER_DOCS[chapter.id];
  const fallbackGuide = CHAPTER_GUIDES[chapter.id];

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8 text-neutral-900">
        {/* 문서 상단 메타 헤더 */}
        <header className="border-b border-neutral-200 pb-6">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2 font-mono text-xs text-neutral-500">
              <BookOpen className="w-3.5 h-3.5 text-neutral-900" />
              <span>FOROUZAN 5E // STUDY NOTES</span>
              <span>·</span>
              <span className="text-blue-600 font-semibold">{chapter.num}</span>
            </div>

            <button
              onClick={onSwitchToLab}
              className="px-3 py-1.5 bg-neutral-900 text-white text-xs font-mono flex items-center gap-1.5 hover:bg-neutral-800 transition-colors"
            >
              <Play className="w-3 h-3" />
              <span>OPEN CANVAS LAB</span>
            </button>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
            {doc ? doc.title : chapter.title}
          </h1>
          <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
            {doc ? doc.subtitle : fallbackGuide?.summary}
          </p>
        </header>

        {/* 학습 목표 (Learning Objectives) */}
        <section className="border border-neutral-200 bg-[#FCFCFD] p-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-3">
            LEARNING OBJECTIVES // 학습 목표
          </div>
          <ul className="space-y-2 text-xs text-neutral-800">
            {(doc
              ? doc.objectives
              : [
                  `${chapter.title}의 핵심 프로토콜 동작 원리와 구조적 특징을 이해한다.`,
                  '캔버스 시뮬레이터에서 입력 파라미터 변화에 따른 상태 전이를 직접 검증한다.',
                ]
            ).map((obj, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 본문 섹션 렌더링 */}
        {doc ? (
          <div className="space-y-8">
            {doc.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-base font-bold text-neutral-900 border-l-2 border-neutral-900 pl-3">
                  {sec.heading}
                </h2>

                {sec.content.map((para, pIdx) => (
                  <p key={pIdx} className="text-sm text-neutral-700 leading-7">
                    {para}
                  </p>
                ))}

                {sec.bullets && (
                  <ul className="space-y-2 pl-1 pt-1">
                    {sec.bullets.map((b, bIdx) => {
                      const [lead, ...rest] = b.split(':');
                      return (
                        <li
                          key={bIdx}
                          className="text-sm text-neutral-700 leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0 mt-2.5" />
                          <span>
                            {rest.length > 0 ? (
                              <>
                                <strong className="text-neutral-950 font-semibold">{lead}:</strong>
                                {rest.join(':')}
                              </>
                            ) : (
                              b
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {sec.formulaOrRule && (
                  <div className="mt-3 p-3.5 border border-blue-200 bg-blue-50/40 font-mono text-xs text-blue-950 font-semibold">
                    {sec.formulaOrRule}
                  </div>
                )}
              </section>
            ))}

            {/* 중요 용어 정리 (Key Terms) */}
            <section className="pt-4 border-t border-neutral-200">
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-3">
                KEY TERMS // 핵심 용어 정리
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {doc.keyTerms.map((kt, kIdx) => (
                  <div key={kIdx} className="border border-neutral-200 p-3 bg-white">
                    <div className="text-xs font-mono font-bold text-neutral-900">{kt.term}</div>
                    <div className="text-xs text-neutral-600 mt-1 leading-relaxed">{kt.def}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 자가 점검 문제 (Self-Check Checkpoint) */}
            <section className="border border-neutral-900 bg-neutral-50 p-5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-900">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span>CONCEPT CHECKPOINT // 이해도 확인</span>
              </div>
              <p className="text-sm font-medium text-neutral-900 leading-relaxed">
                Q. {doc.checkpointQuestion.q}
              </p>

              <button
                onClick={() => setShowAnswer((v) => !v)}
                className="px-3 py-1 text-xs font-mono border border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900 transition-colors"
              >
                {showAnswer ? 'HIDE ANSWER' : 'REVEAL ANSWER'}
              </button>

              {showAnswer && (
                <div className="p-3 bg-white border border-blue-200 text-xs text-blue-950 leading-relaxed">
                  <strong>정답 및 해설:</strong> {doc.checkpointQuestion.a}
                </div>
              )}
            </section>
          </div>
        ) : (
          /* 아직 상세 문서가 추가되지 않은 챕터용 표준 학습 가이드 뷰 */
          <div className="space-y-6">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-neutral-900 border-l-2 border-neutral-900 pl-3">
                핵심 이론 및 동작 원리
              </h2>
              <p className="text-sm text-neutral-700 leading-7">{fallbackGuide?.summary}</p>
              <div className="p-4 border border-blue-200 bg-blue-50/40 text-xs text-blue-950 leading-relaxed">
                <strong>핵심 원리 요약:</strong> {fallbackGuide?.takeaway}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-neutral-900 border-l-2 border-neutral-900 pl-3">
                단계별 시뮬레이션 실습 절차
              </h2>
              <ol className="space-y-2.5 text-sm text-neutral-700">
                {fallbackGuide?.howTo.map((stepStr, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 shrink-0 bg-neutral-900 text-white font-mono text-xs flex items-center justify-center mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{stepStr}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}

        {/* 하단 시뮬레이터 이동 배너 */}
        <div className="pt-6 border-t border-neutral-200 flex items-center justify-between">
          <span className="text-xs text-neutral-500">
            이론 학습을 마쳤다면 캔버스에서 직접 파라미터를 조작해 보세요.
          </span>
          <button
            onClick={onSwitchToLab}
            className="px-4 py-2 bg-blue-600 text-white text-xs font-mono font-semibold flex items-center gap-1.5 hover:bg-blue-700 transition-colors"
          >
            <span>GO TO INTERACTIVE SIMULATION</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}