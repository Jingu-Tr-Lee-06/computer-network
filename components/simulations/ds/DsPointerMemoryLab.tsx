'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsPointerMemoryLab({}: TopicLabProps) {
  const [a, setA] = useState(10);
  const [b, setB] = useState(20);
  const [ptrTarget, setPtrTarget] = useState<'a' | 'b'>('a');
  const [heapAllocated, setHeapAllocated] = useState(true);
  const [heapVal, setHeapVal] = useState(99);

  const derefVal = ptrTarget === 'a' ? a : b;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <span>포인터 p 대상:</span>
          <button
            type="button"
            onClick={() => setPtrTarget('a')}
            className={`px-2.5 py-1 border ${
              ptrTarget === 'a'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20'
            }`}
          >
            p = &amp;a;
          </button>
          <button
            type="button"
            onClick={() => setPtrTarget('b')}
            className={`px-2.5 py-1 border ${
              ptrTarget === 'b'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20'
            }`}
          >
            p = &amp;b;
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (ptrTarget === 'a') setA((v) => v + 5);
              else setB((v) => v + 5);
            }}
            className="px-2.5 py-1 bg-blue-600 text-white font-semibold"
          >
            *p += 5 실행
          </button>
          <button
            type="button"
            onClick={() => setHeapAllocated((h) => !h)}
            className="px-2.5 py-1 border border-black/25 hover:border-black"
          >
            {heapAllocated ? 'free(hp) 해제' : 'hp = malloc(sizeof(int))'}
          </button>
        </div>
      </div>

      {/* 스택 영역 vs 힙 영역 메모리 맵 */}
      <div className="grid sm:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-black/15 p-3 bg-[#FAFAFA] space-y-2">
          <div className="text-[11px] font-bold text-neutral-500">STACK FRAME (지역 변수 &amp; 포인터)</div>
          <div className="p-2 border border-black/15 bg-white flex justify-between">
            <span>int a (0x1000)</span>
            <span className="font-bold">{a}</span>
          </div>
          <div className="p-2 border border-black/15 bg-white flex justify-between">
            <span>int b (0x1004)</span>
            <span className="font-bold">{b}</span>
          </div>
          <div className="p-2 border border-blue-400 bg-blue-50/50 flex justify-between">
            <span>int *p (0x1008)</span>
            <span className="font-bold text-blue-800">
              {ptrTarget === 'a' ? '0x1000 (&a)' : '0x1004 (&b)'} → *p = {derefVal}
            </span>
          </div>
        </div>

        <div className="border border-black/15 p-3 bg-[#FAFAFA] space-y-2">
          <div className="text-[11px] font-bold text-neutral-500">HEAP MEMORY (동적 할당 영역)</div>
          <div className="p-2 border border-black/15 bg-white flex justify-between">
            <span>int *hp (Stack)</span>
            <span className="font-bold">
              {heapAllocated ? '0x5000 (유효 주소)' : 'NULL (댕글링 포인터 방지)'}
            </span>
          </div>
          {heapAllocated ? (
            <div className="p-2.5 border border-emerald-500 bg-emerald-50/40 flex items-center justify-between">
              <span>Heap [0x5000]: *hp = {heapVal}</span>
              <button
                type="button"
                onClick={() => setHeapVal((v) => v + 1)}
                className="px-2 py-0.5 bg-[#111111] text-white text-[11px]"
              >
                (*hp)++
              </button>
            </div>
          ) : (
            <div className="p-2.5 border border-dashed border-rose-300 bg-rose-50/30 text-rose-700 text-[11px]">
              free(hp) 완료: 해제 후 *hp 역참조 시 Dangling Pointer 오류 발생
            </div>
          )}
        </div>
      </div>
    </div>
  );
}