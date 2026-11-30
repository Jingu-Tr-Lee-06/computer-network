'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const THREADED_SEQ = [
  { key: 'A', isThread: true, next: 'B', desc: 'A의 right가 NULL이므로 스레드(is_thread=TRUE)가 중위 후속자 B를 직접 가리킴' },
  { key: 'B', isThread: false, next: 'C', desc: 'B는 오른쪽 자식이 있으므로 오른쪽 서브트리의 가장 왼쪽 노드 C로 이동' },
  { key: 'C', isThread: true, next: 'D', desc: 'C의 right 스레드가 루트 D를 직접 가리킴' },
  { key: 'D', isThread: false, next: 'E', desc: 'D의 오른쪽 자식 E로 이동 (E의 왼쪽 자식 없음)' },
  { key: 'E', isThread: true, next: 'NULL', desc: 'E의 right 스레드가 NULL이므로 중위 순회 종료' },
];

export default function DsThreadedTreeLab({}: TopicLabProps) {
  const [idx, setIdx] = useState(0);
  const curr = THREADED_SEQ[idx];

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">THREADED BINARY TREE // 스택/순환 없는 중위 순회 (find_successor)</span>
        <div className="flex gap-1.5">
          {THREADED_SEQ.map((item, i) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 border ${
                idx === i
                  ? 'border-[#111111] bg-[#111111] text-white font-bold'
                  : 'border-black/20 bg-white'
              }`}
            >
              노드 {item.key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 font-mono text-xs text-center">
        {THREADED_SEQ.map((item, i) => (
          <div
            key={item.key}
            className={`border p-2.5 ${
              i === idx ? 'border-blue-600 bg-blue-50/50' : 'border-black/15 bg-[#FAFAFA]'
            }`}
          >
            <div className="font-bold text-sm">{item.key}</div>
            <div className="text-[10px] mt-1 text-neutral-500">
              is_thread: <strong className={item.isThread ? 'text-blue-700' : 'text-neutral-800'}>{item.isThread ? 'TRUE' : 'FALSE'}</strong>
            </div>
            <div className="text-[11px] font-bold mt-1 text-emerald-700">next → {item.next}</div>
          </div>
        ))}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-800">
        [현재 노드 {curr.key}] {curr.desc}
      </div>
    </div>
  );
}