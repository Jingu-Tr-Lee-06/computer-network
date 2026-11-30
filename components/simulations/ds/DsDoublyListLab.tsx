'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsDoublyListLab({}: TopicLabProps) {
  const [nodes, setNodes] = useState<number[]>([10, 20, 30]);
  const [newVal, setNewVal] = useState(15);

  const insertAfterFirst = () => {
    if (nodes.length >= 6) return;
    const next = [...nodes];
    next.splice(1, 0, newVal);
    setNodes(next);
    setNewVal((v) => v + 5);
  };

  const deleteSecond = () => {
    if (nodes.length <= 1) return;
    setNodes(nodes.filter((_, idx) => idx !== 1));
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">DOUBLY LINKED LIST (헤드 노드 phead 기준 양방향 링크)</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={insertAfterFirst}
            className="px-2.5 py-1 bg-[#111111] text-white font-semibold"
          >
            dinsert(before, {newVal})
          </button>
          <button
            type="button"
            onClick={deleteSecond}
            className="px-2.5 py-1 border border-rose-600 text-rose-700 font-semibold"
          >
            ddelete(head, removed)
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto py-4 px-3 bg-[#FAFAFA] border border-black/10 font-mono text-xs">
        <div className="px-2.5 py-2 bg-[#111111] text-white font-bold shrink-0">
          phead (더미)
        </div>
        <span className="text-blue-600 font-bold">⇄</span>

        {nodes.map((val, idx) => (
          <React.Fragment key={`${val}-${idx}`}>
            <div className="border border-black/25 bg-white flex items-center shrink-0">
              <span className="px-2 py-2 bg-neutral-100 text-[10px] text-neutral-500 border-r border-black/15">
                llink
              </span>
              <span className="px-3 py-2 font-bold">{val}</span>
              <span className="px-2 py-2 bg-neutral-100 text-[10px] text-blue-700 border-l border-black/15">
                rlink
              </span>
            </div>
            <span className="text-blue-600 font-bold">⇄</span>
          </React.Fragment>
        ))}

        <div className="px-2 py-2 border border-dashed border-neutral-400 text-[11px] text-neutral-500 shrink-0">
          (phead로 순환 연결)
        </div>
      </div>

      <div className="p-2.5 bg-blue-50/40 border border-blue-200 text-xs font-mono text-blue-950">
        삽입 4단계: newnode-&gt;llink = before; newnode-&gt;rlink = before-&gt;rlink; before-&gt;rlink-&gt;llink = newnode; before-&gt;rlink = newnode;
      </div>
    </div>
  );
}