'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';
import DsHuffmanLab from './DsHuffmanLab';

const SORT_STEPS = [
  { step: 0, arr: [5, 3, 8, 4, 9, 1], desc: '초기 입력 배열: [5, 3, 8, 4, 9, 1]' },
  { step: 1, arr: [9, 8, 5, 3, 4, 1], desc: '1단계(Build Max-Heap): 모든 원소를 최대 힙에 삽입 → 루트 heap[1] = 9' },
  { step: 2, arr: [8, 4, 5, 3, 1, 9], desc: 'delete_max_heap() → 9를 맨 뒤 a[5]에 확정, 남은 5개 원소 재정렬' },
  { step: 3, arr: [5, 4, 1, 3, 8, 9], desc: 'delete_max_heap() → 8을 a[4]에 확정' },
  { step: 4, arr: [4, 3, 1, 5, 8, 9], desc: 'delete_max_heap() → 5를 a[3]에 확정' },
  { step: 5, arr: [1, 3, 4, 5, 8, 9], desc: '나머지 원소 순차 삭제 후 배열 뒤에서부터 배치 → 오름차순 정렬 완료! O(n log₂ n)' },
];

export default function DsHeapSortLab(props: TopicLabProps) {
  const [tab, setTab] = useState<'heapsort' | 'huffman'>('heapsort');
  const [sIdx, setSIdx] = useState(0);
  const curr = SORT_STEPS[sIdx];

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5 font-mono text-xs">
        <button
          type="button"
          onClick={() => setTab('heapsort')}
          className={`px-3 py-1.5 border ${
            tab === 'heapsort' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'bg-white border-black/20'
          }`}
        >
          1. 힙 정렬 (Heap Sort) 추적기
        </button>
        <button
          type="button"
          onClick={() => setTab('huffman')}
          className={`px-3 py-1.5 border ${
            tab === 'huffman' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'bg-white border-black/20'
          }`}
        >
          2. 허프만 코드 (Huffman Codes) 트리
        </button>
      </div>

      {tab === 'heapsort' ? (
        <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
            <span className="font-bold">HEAP SORT // 최대 힙 삭제 원소를 배열 끝(n-1 → 0)부터 채우기</span>
            <div className="flex gap-1">
              {SORT_STEPS.map((st) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setSIdx(st.step)}
                  className={`px-2 py-1 border ${
                    sIdx === st.step ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
                  }`}
                >
                  Step {st.step}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2 font-mono text-xs text-center">
            {curr.arr.map((val, idx) => {
              const isFixed = sIdx >= 2 && idx >= 6 - (sIdx - 1);
              return (
                <div
                  key={idx}
                  className={`p-3 border ${
                    isFixed ? 'border-emerald-500 bg-emerald-50/60 font-bold text-emerald-900' : 'border-black/20 bg-[#FAFAFA]'
                  }`}
                >
                  <div className="text-[10px] text-neutral-400">a[{idx}]</div>
                  <div className="text-base font-bold mt-0.5">{val}</div>
                </div>
              );
            })}
          </div>

          <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-800">
            {curr.desc}
          </div>
        </div>
      ) : (
        <DsHuffmanLab {...props} />
      )}
    </div>
  );
}