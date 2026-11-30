'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';

export default function GlobalCanvasHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-black/15 shrink-0">
      <div className="h-12 px-4 sm:px-6 flex items-center justify-between lg:justify-start gap-4">
        {/* 좌상단 브랜드 로고 (클릭 시 메인 랜딩 페이지 이동) */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2 group shrink-0"
          title="메인 랜딩 페이지로 이동"
        >
          <div className="w-2.5 h-2.5 bg-[#111111] group-hover:bg-blue-600 transition-colors shrink-0" />
          <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-[#111111]">
            정보 임용 연구소
          </span>
        </Link>

        <div className="hidden lg:block w-px h-4 bg-black/15 shrink-0" />

        {/* 데스크톱 1줄 통합 12과목 내비게이션 */}
        <nav
          aria-label="과목 빠른 이동"
          className="hidden lg:flex flex-1 items-center gap-1 overflow-x-auto no-scrollbar py-1"
        >
          <Link
            href="/"
            className={`px-2.5 py-1 text-[11px] font-mono shrink-0 border transition-colors ${
              pathname === '/'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-transparent text-neutral-600 hover:border-black/20 hover:bg-neutral-50'
            }`}
          >
            OVERVIEW
          </Link>

          {SUBJECTS.map((subj, idx) => {
            const active = pathname === subj.href;
            const shortNum = String(idx + 1).padStart(2, '0');
            return (
              <Link
                key={subj.id}
                href={subj.href}
                className={`px-2 py-1 text-[11px] font-mono shrink-0 border flex items-center gap-1 transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white font-bold'
                    : 'border-transparent text-neutral-700 hover:border-black/20 hover:bg-neutral-50'
                }`}
              >
                <span className={active ? 'text-neutral-300' : 'text-neutral-400'}>
                  {shortNum}
                </span>
                <span>{subj.shortTitle}</span>
              </Link>
            );
          })}
        </nav>

        {/* 모바일/태블릿 12과목 전체 보기 토글 버튼 */}
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="전체 과목 메뉴 열기"
          className="lg:hidden px-2.5 py-1.5 text-xs font-mono border border-black/20 text-[#111111] flex items-center gap-1.5"
        >
          {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          <span>12과목 메뉴</span>
        </button>
      </div>

      {/* 모바일/태블릿 드롭다운 2열 그리드 메뉴 */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 과목 메뉴"
          className="lg:hidden border-t border-black/10 bg-[#FAFAFA] p-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5"
        >
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`px-3 py-2 text-xs font-mono border ${
              pathname === '/'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/10 bg-white text-neutral-800'
            }`}
          >
            00. OVERVIEW
          </Link>
          {SUBJECTS.map((subj, idx) => {
            const active = pathname === subj.href;
            const shortNum = String(idx + 1).padStart(2, '0');
            return (
              <Link
                key={subj.id}
                href={subj.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 text-xs font-mono border truncate ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white font-bold'
                    : 'border-black/10 bg-white text-neutral-800'
                }`}
              >
                <span className={active ? 'text-neutral-300 mr-1.5' : 'text-neutral-400 mr-1.5'}>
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