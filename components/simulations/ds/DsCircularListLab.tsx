'use client';

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

export default function DsCircularListLab({}: TopicLabProps) {
  // 배열의 마지막 원소가 head가 가리키는 tail 노드
  const [nodes, setNodes] = useState<number[]>([10, 20, 30]);
  const [nextVal, setNextVal] = useState(40);
  const [log, setLog] = useState('초기 원형 리스트: 10 → 20 → 30 → (다시 10), head 포인터 = 30(마지막 노드)');

  const insertFirst = () => {
    if (nodes.length >= 6) return;
    setNodes([nextVal, ...nodes]);
    setLog(`insert_first(${nextVal}): 새 노드 ${nextVal}를 head->link 앞에 삽입 (head는 여전히 마지막 노드 ${nodes[nodes.length - 1]} 유지)`);
    setNextVal((v) => v + 10);
  };

  const insertLast = () => {
    if (nodes.length >= 6) return;
    setNodes([...nodes, nextVal]);
    setLog(`insert_last(${nextVal}): 새 노드 ${nextVal} 삽입 후 head = node; 로 마지막 포인터 이동!`);
    setNextVal((v) => v + 10);
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">CIRCULAR LINKED LIST (head = 마지막 노드 가리킴 → 앞/뒤 모두 O(1))</span>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={insertFirst} className="px-2.5 py-1 border border-[#111111] font-semibold">
            insert_first({nextVal})
          </button>
          <button type="button" onClick={insertLast} className="px-2.5 py-1 bg-[#111111] text-white font-semibold">
            insert_last({nextVal})
          </button>
          <button
            type="button"
            onClick={() => {
              setNodes([10, 20, 30]);
              setNextVal(40);
              setLog('초기화 완료: 10 → 20 → 30 (head = 30)');
            }}
            className="p-1.5 border border-black/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto py-4 px-3 bg-[#FAFAFA] border border-black/10 font-mono text-xs">
        {nodes.map((val, idx) => {
          const isTail = idx === nodes.length - 1;
          const isFirst = idx === 0;
          return (
            <React.Fragment key={`${val}-${idx}`}>
              <div
                className={`border p-2.5 shrink-0 ${
                  isTail ? 'border-blue-600 bg-blue-50/50' : 'border-black/25 bg-white'
                }`}
              >
                <div className="text-[10px] font-bold h-4">
                  {isFirst && <span className="text-emerald-700 mr-1">head-&gt;link(첫노드)</span>}
                  {isTail && <span className="text-blue-700">head(끝노드)</span>}
                </div>
                <div className="font-bold text-sm">{val}</div>
              </div>
              <span className="text-neutral-400">→</span>
            </React.Fragment>
          );
        })}
        <div className="px-2.5 py-2 border border-dashed border-blue-500 text-blue-700 font-bold shrink-0">
          첫 노드({nodes[0]})로 순환
        </div>
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-800">
        {log}
      </div>
    </div>
  );
}