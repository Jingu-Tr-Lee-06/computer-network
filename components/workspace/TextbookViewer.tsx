'use client';

import React, { useState, useMemo } from 'react';
import { BookOpen, Calculator, CheckCircle2, HelpCircle, Cpu } from 'lucide-react';
import { ChapterPackage, SectionModule, TopicLabProps } from '@/content/types';

interface TextbookViewerProps {
  pkg: ChapterPackage;
  labProps: TopicLabProps;
}

// '10.4.2', '10.1 ~ 10.2', '14.1.2 & 14.3.6' 등에서 선행 절 번호 배열([10, 4, 2]) 추출
function parseSectionNumbers(sec: SectionModule): number[] {
  const source = sec.sectionNum || sec.id;
  const firstToken = source.split(/[~&,]/)[0].trim();
  const nums = firstToken
    .split('.')
    .map((part) => parseInt(part.replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n));
  return nums.length > 0 ? nums : [Number.MAX_SAFE_INTEGER];
}

// 자연수 버전 비교 (예: 10.2 < 10.4 < 10.4.2 < 10.10)
function compareSectionsAsc(a: SectionModule, b: SectionModule): number {
  const numsA = parseSectionNumbers(a);
  const numsB = parseSectionNumbers(b);
  const maxLen = Math.max(numsA.length, numsB.length);

  for (let i = 0; i < maxLen; i++) {
    const valA = numsA[i] ?? 0;
    const valB = numsB[i] ?? 0;
    if (valA !== valB) return valA - valB;
  }
  return a.id.localeCompare(b.id, undefined, { numeric: true });
}

export default function TextbookViewer({ pkg, labProps }: TextbookViewerProps) {
  const [activeSecIdx, setActiveSecIdx] = useState(0);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  // 소챕터 항상 오름차순 정렬 보장
  const sortedSections = useMemo(
    () => [...pkg.sections].sort(compareSectionsAsc),
    [pkg.sections]
  );

  const section = sortedSections[activeSecIdx] || sortedSections[0];
  const LabComp = section.LabComponent;

  const toggleSol = (key: string) => {
    setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white overflow-hidden">
      {/* 상단 세부 절(Section) 서브 내비게이션 바 */}
      <div className="border-b border-neutral-200 bg-[#FCFCFD] px-6 py-2 flex items-center gap-2 overflow-x-auto shrink-0">
        <span className="text-[10px] font-mono text-neutral-400 uppercase mr-1 shrink-0">
          SECTIONS:
        </span>
        {sortedSections.map((sec, idx) => {
          const active = idx === activeSecIdx;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSecIdx(idx)}
              className={`px-3 py-1.5 text-xs font-mono shrink-0 border transition-colors ${
                active
                  ? 'border-neutral-900 bg-neutral-900 text-white font-semibold'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {sec.sectionNum} {sec.title.split('(')[0].trim()}
            </button>
          );
        })}
      </div>

      {/* 본문 스크롤 영역 */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-8 text-neutral-900">
          <header className="border-b border-neutral-200 pb-5">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-neutral-900" />
              <span>{pkg.part} · {pkg.num}</span>
              <span>/</span>
              <span className="text-blue-600 font-bold">SECTION {section.sectionNum}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
              {section.sectionNum} {section.title}
            </h1>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">{section.lead}</p>
          </header>

          {/* 1. 세부 항(Subsections) 교과서 본문 */}
          <div className="space-y-8">
            {section.subsections.map((sub) => (
              <section key={sub.subNum} className="space-y-3">
                <h2 className="text-base font-bold text-neutral-900 border-l-2 border-neutral-900 pl-3">
                  {sub.subNum} {sub.title}
                </h2>

                {sub.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm text-neutral-700 leading-7">
                    {p}
                  </p>
                ))}

                {sub.bullets && (
                  <ul className="space-y-2 pt-1">
                    {sub.bullets.map((b, idx) => (
                      <li key={idx} className="text-sm text-neutral-700 leading-relaxed flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0 mt-2.5" />
                        <span>
                          <strong className="text-neutral-950 font-semibold">{b.label}:</strong> {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {sub.table && (
                  <div className="overflow-x-auto border border-neutral-200 my-3">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-mono">
                          {sub.table.headers.map((h, i) => (
                            <th key={i} className="py-2 px-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {sub.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-neutral-50/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2 px-3 leading-relaxed ${
                                  cIdx === 0 ? 'font-semibold text-neutral-900' : 'text-neutral-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sub.formula && (
                  <div className="p-3.5 border border-blue-200 bg-blue-50/40 font-mono text-xs text-blue-950 font-semibold">
                    {sub.formula}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* 2. 해당 절 전용 인터랙티브 실습 캔버스 */}
          {LabComp && (
            <section className="pt-4 border-t border-neutral-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-600">
                <Cpu className="w-4 h-4" />
                <span>INTERACTIVE SIMULATION LAB // 직접 조작하며 원리 검증하기</span>
              </div>
              <div className="p-4 canvas-dot-grid border border-neutral-300">
                <LabComp {...labProps} />
              </div>
            </section>
          )}

          {/* 3. 교재 예제 */}
          {section.examples && section.examples.length > 0 && (
            <section className="pt-4 border-t border-neutral-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-900">
                <Calculator className="w-4 h-4 text-blue-600" />
                <span>WORKED EXAMPLES // 교재 본문 예제 풀이</span>
              </div>
              {section.examples.map((ex, idx) => (
                <div key={idx} className="border border-neutral-200 bg-[#FCFCFD] p-4 space-y-2.5">
                  <div className="text-xs font-mono font-bold text-blue-700">{ex.title}</div>
                  <p className="text-sm font-medium text-neutral-900">{ex.problem}</p>
                  <div className="pl-3 border-l-2 border-neutral-300 space-y-1 text-xs text-neutral-700">
                    {ex.solutionSteps.map((st, sIdx) => (
                      <div key={sIdx}>• {st}</div>
                    ))}
                  </div>
                  <div className="pt-1 text-xs font-mono font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>결론: {ex.answer}</span>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* 4. 교재 연습문제 */}
          {section.problems && section.problems.length > 0 && (
            <section className="pt-4 border-t border-neutral-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-900">
                <HelpCircle className="w-4 h-4 text-neutral-700" />
                <span>END-OF-CHAPTER PROBLEMS // 연습문제 및 해설</span>
              </div>
              {section.problems.map((prob) => {
                const isOpen = !!openSolutions[prob.code];
                return (
                  <div key={prob.code} className="border border-neutral-200 p-4 space-y-2">
                    <div className="text-sm text-neutral-900">
                      <span className="font-mono font-bold text-blue-600 mr-2">[{prob.code}]</span>
                      {prob.question}
                    </div>
                    <button
                      onClick={() => toggleSol(prob.code)}
                      className="px-2.5 py-1 text-[11px] font-mono border border-neutral-300 bg-neutral-50 hover:border-neutral-900"
                    >
                      {isOpen ? '해설 숨기기' : '정답 및 해설 보기'}
                    </button>
                    {isOpen && (
                      <div className="p-3 bg-blue-50/40 border border-blue-200 text-xs text-blue-950 leading-relaxed">
                        {prob.solution}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}