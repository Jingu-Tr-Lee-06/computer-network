'use client';

import React, { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

interface PushRecord {
  idx: number;
  capBefore: number;
  capAfter: number;
  actualCost: number;
  isResize: boolean;
}

export default function DsAmortizedLab({}: TopicLabProps) {
  const [records, setRecords] = useState<PushRecord[]>([
    { idx: 1, capBefore: 1, capAfter: 1, actualCost: 1, isResize: false },
    { idx: 2, capBefore: 1, capAfter: 2, actualCost: 2, isResize: true },
    { idx: 3, capBefore: 2, capAfter: 4, actualCost: 3, isResize: true },
    { idx: 4, capBefore: 4, capAfter: 4, actualCost: 1, isResize: false },
  ]);

  const handleAppend = () => {
    if (records.length >= 16) return;
    const nextIdx = records.length + 1;
    const prevCap = records[records.length - 1].capAfter;
    const isResize = records.length === prevCap;
    const nextCap = isResize ? prevCap * 2 : prevCap;
    const actualCost = isResize ? records.length + 1 : 1;

    setRecords((prev) => [
      ...prev,
      { idx: nextIdx, capBefore: prevCap, capAfter: nextCap, actualCost, isResize },
    ]);
  };

  const totalCost = records.reduce((acc, r) => acc + r.actualCost, 0);
  const amortized = (totalCost / records.length).toFixed(2);
  const currentCap = records[records.length - 1].capAfter;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="text-xs font-mono">
          <span className="font-bold text-[#111111]">DYNAMIC ARRAY DOUBLING</span>
          <span className="text-neutral-500 ml-2">
            크기: {records.length} / 용량(Capacity): {currentCap}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleAppend}
            disabled={records.length >= 16}
            className="px-3 py-1.5 text-xs font-mono bg-[#111111] text-white disabled:opacity-40 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>APPEND (+1)</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setRecords([{ idx: 1, capBefore: 1, capAfter: 1, actualCost: 1, isResize: false }])
            }
            className="p-1.5 border border-black/20 hover:border-black"
            title="초기화"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 상단 요약 수치 */}
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="border border-black/10 bg-neutral-50 p-2">
          <div className="text-[10px] text-neutral-400">총 연산 수 (N)</div>
          <div className="font-bold text-sm mt-0.5">{records.length}회</div>
        </div>
        <div className="border border-black/10 bg-neutral-50 p-2">
          <div className="text-[10px] text-neutral-400">누적 실제 비용 Σcᵢ</div>
          <div className="font-bold text-sm mt-0.5">{totalCost}</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/50 p-2">
          <div className="text-[10px] text-blue-600">분할 상환 평균 (Σcᵢ / N)</div>
          <div className="font-bold text-sm text-blue-900 mt-0.5">{amortized} ≤ 3 (O(1))</div>
        </div>
      </div>

      {/* 연산별 실제 비용 막대 */}
      <div className="grid grid-cols-8 sm:grid-cols-16 gap-1 pt-2">
        {Array.from({ length: 16 }).map((_, i) => {
          const rec = records[i];
          if (!rec) {
            return (
              <div
                key={i}
                className="h-24 border border-dashed border-black/10 bg-neutral-50/50 flex items-end justify-center pb-1 text-[10px] font-mono text-neutral-300"
              >
                {i + 1}
              </div>
            );
          }
          const hPct = Math.min(100, (rec.actualCost / 9) * 100);
          return (
            <div
              key={i}
              className="h-24 border border-black/15 bg-white flex flex-col justify-end items-center p-1 relative"
              title={`i=${rec.idx}: 실제비용=${rec.actualCost} (용량 ${rec.capBefore}→${rec.capAfter})`}
            >
              <span className="text-[10px] font-mono font-bold mb-0.5 text-neutral-700">
                {rec.actualCost}
              </span>
              <div
                className={`w-full ${rec.isResize ? 'bg-rose-600' : 'bg-[#111111]'}`}
                style={{ height: `${Math.max(12, hPct)}%` }}
              />
              <span className="text-[9px] font-mono text-neutral-400 mt-1">{rec.idx}</span>
            </div>
          );
        })}
      </div>
      <div className="text-[11px] font-mono text-neutral-500">
        ■ 검은색: 일반 O(1) 삽입 (비용 1) / ■ 붉은색: 2배 확장(2ᵏ+1번째) 복사 비용 발생
      </div>
    </div>
  );
}