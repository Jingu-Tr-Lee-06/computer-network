'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Search } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import GlobalCanvasHeader from '@/components/layout/GlobalCanvasHeader';

const CATEGORIES = [
  '전체',
  '프로그래밍',
  '컴퓨터과학 핵심',
  '시스템·데이터',
  '교육학·교과교육',
] as const;

export default function HomePage() {
  const [selectedCat, setSelectedCat] = useState<(typeof CATEGORIES)[number]>('전체');
  const [query, setQuery] = useState('');

  const filteredSubjects = SUBJECTS.filter((s) => {
    const matchCat = selectedCat === '전체' || s.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.shortTitle.toLowerCase().includes(q) ||
      s.engTitle.toLowerCase().includes(q) ||
      s.keyTopics.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white">
      <GlobalCanvasHeader />

      {/* 1. 히어로 섹션 (중등 정보·컴퓨터 임용 전 영역 개요) */}
      <section className="canvas-dot-grid border-b border-black/10 pt-12 pb-14 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 border border-black/15 bg-white px-3 py-1 text-[11px] sm:text-xs font-mono text-neutral-700 mb-6 sm:mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              중등 정보·컴퓨터 임용시험 · 전공 10과목 + 교과교육학 + 교육학 통합 아카이브
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-[58px] font-bold tracking-tight leading-[1.12] text-[#111111] mb-6 sm:mb-8 break-keep">
              정보 임용 합격에 필요한<br />
              12개 전 영역 핵심 서브노트와<br />
              실시간 동작 시뮬레이션.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed max-w-2xl mb-8 sm:mb-10 break-keep">
              1교시 교육학 논술부터 2·3교시 전공 기입·서술형까지. C·Python 코드 추적, 자료구조·알고리즘, 논리회로·컴퓨터구조, 운영체제·DB·네트워크·소프트웨어공학, 그리고 교과교육학까지 단원별 핵심 이론과 시각화 실습을 하나의 웹 워크스페이스에 정리했습니다.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a
                href="#curriculum"
                className="bg-[#111111] text-white text-sm font-semibold px-7 py-3.5 sm:py-4 hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
              >
                12개 전 과목 커리큘럼 탐색 <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#exam-guide"
                className="border border-black/20 bg-white text-[#111111] text-sm font-semibold px-7 py-3.5 sm:py-4 hover:border-black transition-all text-center"
              >
                임용시험 과목 구성 및 학습 가이드
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 임용시험 1차 출제 구조 지표 바 */}
      <section className="border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 sm:divide-x divide-black/10">
            <div className="sm:px-6 first:pl-0">
              <span className="block text-xs font-mono text-neutral-400 mb-2">01 / SUBJECT SCOPE</span>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">12개 영역</div>
              <p className="text-xs text-neutral-500 mt-1.5 break-keep">
                전공 내용학 10과목 · 교과교육학 · 일반 교육학 전 범위 수록
              </p>
            </div>
            <div className="pt-4 sm:pt-0 sm:px-6 border-t sm:border-t-0 border-black/10">
              <span className="block text-xs font-mono text-neutral-400 mb-2">02 / EXAM FORMAT</span>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">100점 만점</div>
              <p className="text-xs text-neutral-500 mt-1.5 break-keep">
                1교시 교육학 논술(20점) + 2·3교시 전공 A/B 기입·서술형(80점)
              </p>
            </div>
            <div className="pt-4 lg:pt-0 sm:px-6 border-t lg:border-t-0 border-black/10">
              <span className="block text-xs font-mono text-neutral-400 mb-2">03 / STUDY METHOD</span>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">이론 + 실습</div>
              <p className="text-xs text-neutral-500 mt-1.5 break-keep">
                핵심 서브노트 정독 직후 상태 전이·계산 과정을 직접 조작하며 검증
              </p>
            </div>
            <div className="pt-4 lg:pt-0 sm:px-6 border-t lg:border-t-0 border-black/10">
              <span className="block text-xs font-mono text-neutral-400 mb-2">04 / ACCESSIBILITY</span>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">무설치 웹</div>
              <p className="text-xs text-neutral-500 mt-1.5 break-keep">
                데스크톱·태블릿·스마트폰 어디서나 별도 설치 없이 즉시 복습
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 12개 과목 에디토리얼 헤어라인 그리드 섹션 */}
      <section id="curriculum" className="py-16 sm:py-20 md:py-24 border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-3">
                12 SUBJECTS DIRECTORY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                과목별 서브노트 및 시뮬레이션 워크스페이스
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-500">
              학습할 과목을 선택하면 단원별 목차와 서브노트 화면으로 이동합니다.
            </p>
          </div>

          {/* 필터 & 검색 바 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 mb-8">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3 py-1.5 text-xs font-mono shrink-0 border transition-colors ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                        : 'border-black/15 bg-white text-neutral-700 hover:border-black'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="과목명, 키워드(포인터, 정규화, 교육과정)..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-black/15 focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* 1px 헤어라인 공유 그리드 (12개 과목) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/10 bg-white">
            {filteredSubjects.map((subj) => (
              <div
                key={subj.id}
                className="p-6 sm:p-8 border-r border-b border-black/10 flex flex-col justify-between hover:bg-[#FAFAFA] transition-colors"
              >
                <div>
                  <div className="flex justify-between items-center mb-5 sm:mb-6">
                    <span className="font-mono text-xs text-neutral-400">/ {subj.code}</span>
                    <span className="text-[11px] font-mono bg-neutral-100 border border-black/10 px-2.5 py-0.5 text-neutral-700">
                      {subj.category}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold mb-1 text-[#111111]">{subj.title}</h3>
                  <div className="text-xs font-mono text-neutral-400 mb-3">{subj.engTitle}</div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6 break-keep">
                    {subj.description}
                  </p>

                  <ul className="space-y-2 border-t border-black/10 pt-5 mb-6 sm:mb-8">
                    {subj.keyTopics.map((topic) => (
                      <li key={topic} className="text-xs text-neutral-700 flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#111111] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={subj.href}
                  className="inline-flex items-center justify-between w-full border border-black/20 bg-white px-4 py-3 text-xs font-semibold hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors"
                >
                  <span>과목 학습실 열기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 임용시험 대비 학습 가이드 섹션 (일반적·균형 잡힌 설명) */}
      <section id="exam-guide" className="py-16 sm:py-20 md:py-24 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs text-neutral-400 block mb-3">
                STUDY METHODOLOGY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-5 leading-tight break-keep">
                단순 암기를 넘어<br />원리 이해와 서술형 답안까지
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed mb-8 break-keep">
                중등 정보·컴퓨터 임용시험은 교육학 논술부터 프로그래밍 코드 추적, 시스템 동작 계산, 교육과정 적용까지 폭넓은 사고력을 요구합니다. 본 연구소는 전 과목을 일관된 구조로 정리해 효율적인 회독과 개념 연결을 돕습니다.
              </p>
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 bg-white text-[#111111] text-xs font-semibold px-6 py-3.5 hover:bg-neutral-200 transition-colors"
              >
                상단 과목 목록으로 이동 <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="border border-white/15 p-6 bg-white/2">
                <div className="font-mono text-xs text-neutral-400 mb-3">01 / CONCEPT STRUCTURING</div>
                <h3 className="text-base font-bold mb-2">기출 빈출 개념 중심의 체계적 정리</h3>
                <p className="text-xs text-neutral-400 leading-relaxed break-keep">
                  방대한 전공 서적과 교육학 이론에서 출제 비중이 높은 핵심 개념, 비교 표, 수식을 단원별로 압축해 빠른 회독을 지원합니다.
                </p>
              </div>

              <div className="border border-white/15 p-6 bg-white/2">
                <div className="font-mono text-xs text-neutral-400 mb-3">02 / VISUAL SIMULATION</div>
                <h3 className="text-base font-bold mb-2">추상적 메커니즘의 단계별 시각화</h3>
                <p className="text-xs text-neutral-400 leading-relaxed break-keep">
                  메모리 스택 변화, 자료구조 트리 회전, 스케줄링·라우팅·프로토콜 상태 전이를 직접 조작하며 내부 동작 원리를 직관적으로 파악합니다.
                </p>
              </div>

              <div className="border border-white/15 p-6 bg-white/2">
                <div className="font-mono text-xs text-neutral-400 mb-3">03 / WORKED EXAMPLES</div>
                <h3 className="text-base font-bold mb-2">계산·추적형 문항 대비 단계별 풀이</h3>
                <p className="text-xs text-neutral-400 leading-relaxed break-keep">
                  임용 전공에서 자주 출제되는 정량 계산 및 실행 결과 예측 문항에 대비해 중간 산출 과정이 포함된 예제 풀이를 함께 제공합니다.
                </p>
              </div>

              <div className="border border-white/15 p-6 bg-white/2">
                <div className="font-mono text-xs text-neutral-400 mb-3">04 / PEDAGOGY &amp; ESSAY</div>
                <h3 className="text-base font-bold mb-2">교과교육학 및 교육학 논술 연계</h3>
                <p className="text-xs text-neutral-400 leading-relaxed break-keep">
                  2022 개정 정보과 교육과정 성취기준, 교수·학습 모형, 평가 설계와 일반 교육학 핵심 이론을 동일한 인터페이스에서 함께 정리할 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-black/10 bg-white py-6 px-5 sm:px-8 md:px-12 text-xs font-mono text-neutral-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div>정보 임용 연구소 (Informatics Teacher Exam Lab)</div>
          <div className="break-keep">
            C · Python · 자료구조 · 인공지능 · 논리회로 · 컴퓨터구조 · 운영체제 · DB · 네트워크 · 소프트웨어공학 · 교과교육학 · 교육학
          </div>
        </div>
      </footer>
    </div>
  );
}