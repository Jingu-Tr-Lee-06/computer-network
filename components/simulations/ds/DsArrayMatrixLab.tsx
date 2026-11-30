'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsArrayMatrixLab({}: TopicLabProps) {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [targetI, setTargetI] = useState(1);
  const [targetJ, setTargetJ] = useState(2);
  const [order, setOrder] = useState<'row' | 'col'>('row');
  const baseAddr = 1000;
  const elemSize = 4; // int (4 bytes)

  const clampedI = Math.min(targetI, rows - 1);
  const clampedJ = Math.min(targetJ, cols - 1);
  const offset =
    order === 'row' ? clampedI * cols + clampedJ : clampedJ * rows + clampedI;
  const addr = baseAddr + offset * elemSize;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => setOrder('row')}
            className={`px-3 py-1.5 border ${
              order === 'row'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20 bg-white'
            }`}
          >
            행 우선 (Row-Major: C/Python)
          </button>
          <button
            type="button"
            onClick={() => setOrder('col')}
            className={`px-3 py-1.5 border ${
              order === 'col'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20 bg-white'
            }`}
          >
            열 우선 (Column-Major: Fortran/MATLAB)
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span>배열 크기:</span>
          {[
            [3, 4],
            [4, 5],
          ].map(([r, c]) => (
            <button
              key={`${r}x${c}`}
              type="button"
              onClick={() => {
                setRows(r);
                setCols(c);
              }}
              className={`px-2 py-1 border ${
                rows === r && cols === c
                  ? 'border-[#111111] bg-neutral-900 text-white'
                  : 'border-black/20'
              }`}
            >
              A[{r}][{c}]
            </button>
          ))}
        </div>
      </div>

      {/* 2차원 격자 셀 클릭 선택 */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono text-neutral-500">
          셀을 클릭해 A[i][j]의 1차원 선형 메모리 오프셋을 확인하세요 (Base = 1000, sizeof(int) = 4B)
        </div>
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const selected = r === clampedI && c === clampedJ;
              const cellOffset = order === 'row' ? r * cols + c : c * rows + r;
              const cellAddr = baseAddr + cellOffset * elemSize;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => {
                    setTargetI(r);
                    setTargetJ(c);
                  }}
                  className={`p-2 border text-left font-mono transition-colors ${
                    selected
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-black/15 bg-[#FAFAFA] hover:border-black'
                  }`}
                >
                  <div className="text-xs font-bold">
                    A[{r}][{c}]
                  </div>
                  <div className={`text-[10px] ${selected ? 'text-blue-300' : 'text-neutral-500'}`}>
                    +{cellOffset} ({cellAddr})
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* 산출 공식 결과 */}
      <div className="border border-blue-200 bg-blue-50/40 p-3 text-xs font-mono space-y-1">
        <div className="font-bold text-[#111111]">
          선택 원소: A[{clampedI}][{clampedJ}] → 물리 주소 = {addr}번지
        </div>
        <div className="text-blue-800">
          {order === 'row'
            ? `계산식: 1000 + (${clampedI} × ${cols} + ${clampedJ}) × 4 = 1000 + ${offset} × 4 = ${addr}`
            : `계산식: 1000 + (${clampedJ} × ${rows} + ${clampedI}) × 4 = 1000 + ${offset} × 4 = ${addr}`}
        </div>
      </div>
    </div>
  );
}