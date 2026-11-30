import React, { Suspense } from 'react';
import Link from 'next/link';
import { BookOpen, Cpu, Layers, Terminal } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import GlobalCanvasHeader from '@/components/layout/GlobalCanvasHeader';

// 전용 페이지가 생성된 과목('network', 'data-structure')은 동적 정적 생성에서 제외
const DEDICATED_SUBJECT_IDS = new Set(['network', 'data-structure']);

export function generateStaticParams() {
  return SUBJECTS.filter((s) => !DEDICATED_SUBJECT_IDS.has(s.id)).map((s) => ({
    subjectId: s.id,
  }));
}

interface SubjectWorkspacePageProps {
  params: Promise<{ subjectId: string }>;
}

async function SubjectContent({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = await params;
  const subject = SUBJECTS.find((s) => s.id === subjectId);

  if (!subject) {
    return (
      <div className="min-h-[80dvh] flex flex-col items-center justify-center p-6 text-center space-y-4 font-mono">
        <div className="text-xs text-neutral-500">404 // SUBJECT NOT FOUND</div>
        <Link href="/" className="px-4 py-2 text-xs bg-[#111111] text-white">
          ← 정보 임용 연구소 홈으로
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0">
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-black/10 bg-white flex flex-col">
        <div className="px-4 py-3 border-b border-black/10 bg-[#FAFAFA] text-[11px] font-mono font-bold text-neutral-700 flex items-center justify-between">
          <span>{subject.code} // SYLLABUS</span>
          <span className="text-neutral-400">{subject.keyTopics.length} UNITS</span>
        </div>

        <div className="p-2.5 space-y-1">
          {subject.keyTopics.map((topic, idx) => (
            <div
              key={topic}
              className={`px-3 py-2 text-xs font-mono border flex items-center gap-2 ${
                idx === 0
                  ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                  : 'border-black/10 bg-white text-neutral-700'
              }`}
            >
              <span className={idx === 0 ? 'text-neutral-300' : 'text-neutral-400'}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="truncate">{topic}</span>
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 canvas-dot-grid p-6 md:p-10 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="border border-black/15 bg-white">
            <div className="px-5 py-2.5 border-b border-black/10 bg-[#FAFAFA] flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#111111]" />
                <span>
                  {subject.category} · {subject.engTitle}
                </span>
              </div>
              <span className="font-semibold text-[#111111]">{subject.weight}</span>
            </div>

            <div className="p-6 md:p-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                <BookOpen className="w-3.5 h-3.5 text-[#111111]" />
                <span>SUBJECT ARCHIVE // {subject.code}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111111]">
                {subject.title} 서브노트 &amp; 시뮬레이션
              </h1>
              <p className="text-sm text-neutral-600 leading-relaxed break-keep">
                {subject.description}
              </p>
            </div>
          </div>

          <div className="border border-black/15 bg-white">
            <div className="px-5 py-3 border-b border-black/10 bg-[#FAFAFA] flex items-center gap-2 text-xs font-mono font-bold text-[#111111]">
              <Layers className="w-3.5 h-3.5" />
              <span>CORE EXAM TOPICS // 임용 출제 핵심 단원 구성</span>
            </div>

            <div className="divide-y divide-black/10">
              {subject.keyTopics.map((topic, idx) => (
                <div
                  key={topic}
                  className="p-4 md:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 text-xs font-mono bg-[#111111] text-white">
                      UNIT {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold text-[#111111]">{topic}</span>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500">
                    서브노트 + 인라인 시뮬레이터 모듈 슬롯
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#111111] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-mono">
              <Cpu className="w-4 h-4 text-[#111111] shrink-0" />
              <span>
                현재 12개 전 과목 커리큘럼이 순차 업데이트 중입니다. 상단 내비게이션 또는 메인 허브에서 학습 가능한 과목을 바로 선택할 수 있습니다.
              </span>
            </div>
            <Link
              href="/"
              className="px-4 py-2 text-xs font-mono font-bold bg-[#111111] text-white hover:bg-neutral-800 transition-colors shrink-0 text-center"
            >
              전체 12과목 보기 →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function SubjectWorkspacePage({ params }: SubjectWorkspacePageProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#111111]">
      <GlobalCanvasHeader />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center font-mono text-xs text-neutral-400">
            LOADING MODULE...
          </div>
        }
      >
        <SubjectContent params={params} />
      </Suspense>
    </div>
  );
}