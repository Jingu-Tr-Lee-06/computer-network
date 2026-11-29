'use client';

import React from 'react';
import { ChapterItem } from '@/data/curriculum';

export default function GenericPlaceholder({ chapter }: { chapter: ChapterItem }) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6">
      <div className="w-full max-w-3xl border border-dashed border-neutral-300 bg-white p-10 text-center">
        <span className="inline-block px-2 py-0.5 text-[11px] font-mono border border-neutral-300 bg-neutral-50 text-neutral-600 mb-3">
          {chapter.num} · {chapter.tag}
        </span>
        <h3 className="text-base font-semibold text-neutral-900">{chapter.title}</h3>
        <p className="text-xs text-neutral-500 mt-2 max-w-md mx-auto leading-relaxed">
          이 챕터의 인터랙티브 다이어그램 모듈이 연결될 캔버스 영역입니다. 상단 컨트롤 바의 재생/스텝 제어와 하단 인스펙터 패널이 자동으로 바인딩됩니다.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 max-w-lg mx-auto text-left">
          <div className="border border-neutral-200 p-3 bg-neutral-50/50">
            <div className="text-[10px] font-mono text-neutral-400">STAGE 01</div>
            <div className="text-xs font-medium text-neutral-800 mt-1">파라미터 입력</div>
          </div>
          <div className="border border-neutral-200 p-3 bg-neutral-50/50">
            <div className="text-[10px] font-mono text-neutral-400">STAGE 02</div>
            <div className="text-xs font-medium text-neutral-800 mt-1">SVG/Canvas 렌더링</div>
          </div>
          <div className="border border-neutral-200 p-3 bg-neutral-50/50">
            <div className="text-[10px] font-mono text-neutral-400">STAGE 03</div>
            <div className="text-xs font-medium text-neutral-800 mt-1">상태/비트 인스펙션</div>
          </div>
        </div>
      </div>
    </div>
  );
}