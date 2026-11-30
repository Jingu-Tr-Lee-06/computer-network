'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const RADIX_DATA = [28, 93, 39, 81, 62, 72, 38, 26];

export default function DsQuickRadixLab({}: TopicLabProps) {
  const [mode, setMode] = useState<'quick' | 'radix'>('quick');
  const [radixPass, setRadixPass] = useState<0 | 1 | 2>(0);

  // 기수 정렬 패스 계산
  const afterOnes = [81, 62, 72, 93, 26, 28, 38, 39];
  const afterTens = [26, 28, 38, 39, 62, 72, 81, 93];
  const radixDisplay = radixPass === 0 ? RADIX_DATA : radixPass === 1 ? afterOnes : afterTens;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('quick')}
            className={`px-3 py-1 border ${
              mode === 'quick' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            퀵 정렬 (Quick Sort 피벗 분할)
          </button>
          <button
            type="button"
            onClick={() => setMode('radix')}
            className={`px-3 py-1 border ${
              mode === 'radix' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            기수 정렬 (LSD Radix Sort)
          </button>
        </div>

        {mode === 'radix' && (
          <div className="flex gap-1">
            {[0, 1, 2].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRadixPass(p as 0 | 1 | 2)}
                className={`px-2 py-1 border ${
                  radixPass === p ? 'bg-blue-600 text-white border-blue-600 font-bold' : 'border-black/20'
                }`}
              >
                {p === 0 ? '초기 입력' : p === 1 ? '1차 (1의 자리)' : '2차 (10의 자리)'}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'quick' ? (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-3 bg-[#FAFAFA] border border-black/10 space-y-2">
            <div className="text-[11px] text-neutral-500">
              천인국 교재 partition(list, 0, 8) 추적 — pivot = list[0] = 5
            </div>
            <div className="grid grid-cols-9 gap-1 text-center">
              {[5, 3, 8, 4, 9, 1, 6, 2, 7].map((v, i) => (
                <div
                  key={i}
                  className={`p-2 border ${
                    i === 0
                      ? 'border-blue-600 bg-blue-600 text-white font-bold'
                      : v < 5
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-rose-300 bg-rose-50/40'
                  }`}
                >
                  <div className="text-[9px] opacity-70">{i === 0 ? 'PIVOT' : `[${i}]`}</div>
                  <div className="font-bold">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-blue-50/40 border border-blue-200 space-y-1">
            <div className="font-bold text-blue-950">
              low/high 포인터 교차 완료 후 pivot(5) ↔ list[high](1) 교환 결과:
            </div>
            <div className="text-neutral-900 font-bold">
              [ 1, 3, 2, 4 ]  ← (pivot 5 확정: index 4) →  [ 9, 6, 8, 7 ]
            </div>
            <div className="text-[11px] text-neutral-600 font-sans">
              왼쪽 부분 배열은 모두 5보다 작고, 오른쪽 부분 배열은 모두 5보다 큽니다. 이후 재귀 호출 quick_sort(0, 3)과 quick_sort(5, 8)을 수행합니다.
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 font-mono text-xs">
          <div className="flex flex-wrap gap-2 justify-center p-3 bg-[#FAFAFA] border border-black/10">
            {radixDisplay.map((num, idx) => (
              <div key={idx} className="px-3 py-2 border border-black/25 bg-white font-bold text-sm">
                {num}
              </div>
            ))}
          </div>
          <div className="p-2.5 bg-neutral-50 border border-black/10 text-neutral-700">
            {radixPass === 0 && '초기 입력: 2자리 정수 8개 (비교 연산 없이 10개의 큐 버킷 0~9에 분배)'}
            {radixPass === 1 && '1차 분배(1의 자리 기준): 버킷 1(81) → 2(62,72) → 3(93) → 6(26) → 8(28,38) → 9(39) 순으로 수거'}
            {radixPass === 2 && '2차 분배(10의 자리 기준): 버킷 2(26,28) → 3(38,39) → 6(62) → 7(72) → 8(81) → 9(93) 수거로 정렬 완료! O(d·n)'}
          </div>
        </div>
      )}
    </div>
  );
}