'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsBigOLab({}: TopicLabProps) {
  const [n, setN] = useState(12);

  const items = [
    { label: 'O(1)', desc: '상수 시간', val: 1, color: 'bg-emerald-600' },
    { label: 'O(log₂ N)', desc: '이진 탐색', val: Math.max(1, Math.round(Math.log2(n) * 10) / 10), color: 'bg-blue-600' },
    { label: 'O(N)', desc: '선형 탐색', val: n, color: 'bg-neutral-800' },
    { label: 'O(N log₂ N)', desc: '병합·힙 정렬', val: Math.round(n * Math.log2(n) * 10) / 10, color: 'bg-indigo-600' },
    { label: 'O(N²)', desc: '버블·삽입 정렬', val: n * n, color: 'bg-amber-600' },
    { label: 'O(2ⁿ)', desc: '하노이·피보나치', val: Math.pow(2, n), color: 'bg-rose-600' },
  ];

  const maxVal = Math.max(...items.map((i) => i.val));

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-3">
        <div>
          <div className="text-xs font-mono font-bold text-[#111111]">
            ASYMPTOTIC GROWTH RATE // 입력 크기(N)에 따른 연산 횟수 비교
          </div>
          <div className="text-[11px] text-neutral-500 mt-0.5">
            슬라이더로 N을 키우며 다항 시간(O(N²))과 지수 시간(O(2ⁿ))의 격차를 확인하세요.
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="font-bold bg-[#111111] text-white px-2.5 py-1">N = {n}</span>
          <input
            type="range"
            min={2}
            max={20}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-32 sm:w-44 accent-[#111111]"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const pct = Math.max(2, Math.min(100, (item.val / maxVal) * 100));
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="font-bold text-[#111111] mr-2">{item.label}</span>
                  <span className="text-neutral-400 text-[11px]">({item.desc})</span>
                </div>
                <span className="font-bold text-neutral-900">
                  {item.val.toLocaleString()} ops
                </span>
              </div>
              <div className="w-full h-3 bg-neutral-100 border border-black/10 overflow-hidden">
                <div
                  className={`h-full ${item.color} transition-all duration-200`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}