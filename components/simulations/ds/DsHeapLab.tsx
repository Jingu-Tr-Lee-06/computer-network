'use client';

import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

export default function DsHeapLab({}: TopicLabProps) {
  // 1-based 인덱스 배열 표현 (index 0은 미사용)
  const [heap, setHeap] = useState<number[]>([0, 9, 7, 6, 5, 4, 3, 2]);
  const [inputVal, setInputVal] = useState('8');
  const [log, setLog] = useState('초기 최대 힙 (1-based 배열: heap[1]=9가 루트 최댓값)');

  const insertMaxHeap = () => {
    const item = parseInt(inputVal, 10);
    if (Number.isNaN(item) || heap.length >= 15) return;
    const h = [...heap, item];
    let i = h.length - 1;
    while (i !== 1 && item > h[Math.floor(i / 2)]) {
      h[i] = h[Math.floor(i / 2)];
      i = Math.floor(i / 2);
    }
    h[i] = item;
    setHeap(h);
    setLog(`insert_max_heap(${item}): 말단에서 부모(i/2)와 비교하여 Up-Heap 후 index [${i}]에 안착`);
    setInputVal('');
  };

  const deleteMaxHeap = () => {
    if (heap.length <= 1) return;
    const h = [...heap];
    const maxItem = h[1];
    const temp = h.pop()!;
    if (h.length > 1) {
      let parent = 1;
      let child = 2;
      while (child <= h.length - 1) {
        if (child < h.length - 1 && h[child] < h[child + 1]) child++;
        if (temp >= h[child]) break;
        h[parent] = h[child];
        parent = child;
        child *= 2;
      }
      h[parent] = temp;
    }
    setHeap(h);
    setLog(`delete_max_heap() → 최댓값 ${maxItem} 반환, 말단 원소 ${temp}를 루트부터 Down-Heap 재배치`);
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-16 px-2 py-1 border border-black/25"
          />
          <button
            type="button"
            onClick={insertMaxHeap}
            className="px-2.5 py-1 bg-[#111111] text-white font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>insert_max_heap</span>
          </button>
          <button
            type="button"
            onClick={deleteMaxHeap}
            className="px-2.5 py-1 border border-rose-600 text-rose-700 font-semibold flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>delete_max_heap</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setHeap([0, 9, 7, 6, 5, 4, 3, 2]);
            setLog('초기 최대 힙 복원');
          }}
          className="p-1.5 border border-black/20 hover:border-black"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 1차원 배열 인덱스 매핑 시각화 */}
      <div className="space-y-1.5 font-mono text-xs">
        <div className="text-[11px] text-neutral-500">
          1차원 배열 저장 구조 (부모 = ⌊i/2⌋, 왼쪽 자식 = 2i, 오른쪽 자식 = 2i + 1)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {heap.slice(1).map((val, idx) => {
            const realIdx = idx + 1;
            return (
              <div
                key={realIdx}
                className={`border px-3 py-2 text-center ${
                  realIdx === 1 ? 'border-[#111111] bg-[#111111] text-white' : 'border-black/20 bg-[#FAFAFA]'
                }`}
              >
                <div className="text-[9px] opacity-70">heap[{realIdx}]</div>
                <div className="font-bold text-sm">{val}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono text-blue-800">
        {log}
      </div>
    </div>
  );
}