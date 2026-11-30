'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const SORTED_LIST = [3, 9, 15, 22, 31, 55, 67, 88, 91];

export default function DsSearchLab({}: TopicLabProps) {
  const [key, setKey] = useState(55);

  // 이진 탐색 1단계 중앙 위치
  const low = 0;
  const high = SORTED_LIST.length - 1;
  const binMid = Math.floor((low + high) / 2);

  // 보간 탐색 1단계 비례 위치
  const interpPos = Math.max(
    low,
    Math.min(
      high,
      Math.floor(
        ((key - SORTED_LIST[low]) / (SORTED_LIST[high] - SORTED_LIST[low])) * (high - low) + low
      )
    )
  );

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">BINARY SEARCH vs INTERPOLATION SEARCH (첫 번째 탐색 위치 비교)</span>
        <div className="flex items-center gap-1.5">
          <span>탐색 키(key):</span>
          {[9, 31, 55, 88].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKey(k)}
              className={`px-2.5 py-1 border ${
                key === k ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-9 gap-1 font-mono text-xs text-center">
        {SORTED_LIST.map((val, idx) => {
          const isBin = idx === binMid;
          const isInterp = idx === interpPos;
          return (
            <div
              key={idx}
              className={`p-2 border ${
                isInterp
                  ? 'border-blue-600 bg-blue-50/70'
                  : isBin
                  ? 'border-[#111111] bg-neutral-100'
                  : 'border-black/15 bg-white'
              }`}
            >
              <div className="text-[9px] text-neutral-400">[{idx}]</div>
              <div className="font-bold text-sm my-0.5">{val}</div>
              <div className="text-[9px] font-bold h-3">
                {isInterp && <span className="text-blue-700">보간</span>}
                {isBin && !isInterp && <span className="text-neutral-700">이진</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div className="p-2.5 bg-neutral-50 border border-black/10">
          <strong>이진 탐색 첫 위치:</strong> (0 + 8) / 2 = <strong>index [{binMid}] (값 {SORTED_LIST[binMid]})</strong>
        </div>
        <div className="p-2.5 bg-blue-50/40 border border-blue-200 text-blue-950">
          <strong>보간 탐색 첫 위치:</strong> ⌊(({key}-3)/(91-3))×8⌋ = <strong>index [{interpPos}] (값 {SORTED_LIST[interpPos]})</strong>
        </div>
      </div>
    </div>
  );
}