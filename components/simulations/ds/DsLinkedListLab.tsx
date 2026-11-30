'use client';

import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw, ArrowRightLeft } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

export default function DsLinkedListLab({}: TopicLabProps) {
  const [nodes, setNodes] = useState<number[]>([10, 20, 30, 40]);
  const [valInput, setValInput] = useState('25');
  const [idxInput, setIdxInput] = useState(2);

  const handleInsert = () => {
    const num = parseInt(valInput, 10);
    if (Number.isNaN(num) || nodes.length >= 7) return;
    const pos = Math.max(0, Math.min(idxInput, nodes.length));
    const next = [...nodes];
    next.splice(pos, 0, num);
    setNodes(next);
  };

  const handleDelete = (idx: number) => {
    if (nodes.length === 0) return;
    setNodes(nodes.filter((_, i) => i !== idx));
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          <span className="text-neutral-500">data:</span>
          <input
            type="number"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            className="w-16 px-2 py-1 border border-black/25"
          />
          <span className="text-neutral-500 ml-1">pos(0~{nodes.length}):</span>
          <input
            type="number"
            min={0}
            max={nodes.length}
            value={idxInput}
            onChange={(e) => setIdxInput(Number(e.target.value))}
            className="w-14 px-2 py-1 border border-black/25"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="px-3 py-1 bg-[#111111] text-white font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>insert()</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setNodes((prev) => [...prev].reverse())}
            className="px-2.5 py-1 border border-black/20 hover:border-black flex items-center gap-1"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>reverse()</span>
          </button>
          <button
            type="button"
            onClick={() => setNodes([10, 20, 30, 40])}
            className="p-1.5 border border-black/20 hover:border-black"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto py-4 px-3 bg-[#FAFAFA] border border-black/10 font-mono">
        <div className="px-2.5 py-2 bg-[#111111] text-white text-xs font-bold shrink-0">
          head
        </div>
        <span className="text-neutral-400">→</span>

        {nodes.map((val, idx) => (
          <React.Fragment key={`${val}-${idx}`}>
            <div className="border border-black/25 bg-white flex items-stretch shrink-0">
              <div className="px-3 py-2 text-xs font-bold border-r border-black/15">
                {val}
                <span className="block text-[9px] font-normal text-neutral-400">pos:{idx}</span>
              </div>
              <div className="px-2 py-2 bg-neutral-50 text-[10px] text-blue-700 flex flex-col justify-between items-center">
                <span>link</span>
                <button
                  type="button"
                  onClick={() => handleDelete(idx)}
                  title="delete(head, pre)"
                  className="text-rose-600 hover:text-rose-800 mt-1"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
            <span className="text-neutral-400">→</span>
          </React.Fragment>
        ))}

        <div className="px-2.5 py-2 border border-dashed border-neutral-400 text-xs text-neutral-500 shrink-0">
          NULL
        </div>
      </div>
    </div>
  );
}