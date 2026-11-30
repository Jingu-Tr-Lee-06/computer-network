'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsRecursionCallLab({}: TopicLabProps) {
  const [n, setN] = useState(5);

  // 피보나치 순환 호출 횟수: C(0)=1, C(1)=1, C(n)=C(n-1)+C(n-2)+1
  const fibCalls = (k: number): number => {
    if (k <= 1) return 1;
    return fibCalls(k - 1) + fibCalls(k - 2) + 1;
  };

  const fibVal = (k: number): number => {
    if (k === 0) return 0;
    if (k === 1) return 1;
    return fibVal(k - 1) + fibVal(k - 2);
  };

  const recCalls = fibCalls(n);
  const iterSteps = n <= 1 ? 1 : n - 1;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="text-xs font-mono font-bold">
          FIBONACCI RECURSION vs ITERATION // 중복 호출 폭발 비교
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span className="text-neutral-500">fib(n):</span>
          {[3, 4, 5, 6, 7, 8].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`px-2.5 py-1 border ${
                n === val
                  ? 'border-[#111111] bg-[#111111] text-white font-bold'
                  : 'border-black/20 bg-white'
              }`}
            >
              n={val}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-black/10 p-3 bg-neutral-50">
          <div className="text-[10px] text-neutral-400">결과값 fib({n})</div>
          <div className="text-lg font-bold mt-0.5">{fibVal(n)}</div>
        </div>
        <div className="border border-rose-200 p-3 bg-rose-50/40">
          <div className="text-[10px] text-rose-600">순환(Recursion) 함수 호출 수</div>
          <div className="text-lg font-bold text-rose-700 mt-0.5">{recCalls}회 (O(2ⁿ))</div>
        </div>
        <div className="border border-blue-200 p-3 bg-blue-50/40">
          <div className="text-[10px] text-blue-600">반복(Iteration) 루프 횟수</div>
          <div className="text-lg font-bold text-blue-800 mt-0.5">{iterSteps}회 (O(n))</div>
        </div>
      </div>

      {/* 콜 스택 프레임 시각화 (factorial(n) 기준) */}
      <div className="border border-black/10 bg-[#FAFAFA] p-3 space-y-2 font-mono text-xs">
        <div className="text-[11px] text-neutral-500">
          CALL STACK FRAMES // factorial({n}) 호출 시 시스템 스택 최대 깊이 = {n}
        </div>
        <div className="flex flex-wrap-reverse gap-1.5">
          {Array.from({ length: n }).map((_, idx) => {
            const arg = n - idx;
            return (
              <div
                key={arg}
                className={`px-3 py-1.5 border text-xs ${
                  arg === 1
                    ? 'border-blue-600 bg-blue-600 text-white font-bold'
                    : 'border-black/20 bg-white text-neutral-800'
                }`}
              >
                fact({arg}) {arg === 1 ? '← Base Case' : ''}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}