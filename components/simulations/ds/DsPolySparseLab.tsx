'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

interface SparseTerm {
  row: number;
  col: number;
  val: number;
}

const SAMPLE_MATRIX = [
  [0, 0, 3, 0],
  [0, 0, 0, 7],
  [5, 0, 0, 0],
  [0, 2, 0, 0],
];

export default function DsPolySparseLab({}: TopicLabProps) {
  const [mode, setMode] = useState<'sparse' | 'poly'>('sparse');
  const [transposed, setTransposed] = useState(false);

  const terms: SparseTerm[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (SAMPLE_MATRIX[r][c] !== 0) {
        terms.push(
          transposed
            ? { row: c, col: r, val: SAMPLE_MATRIX[r][c] }
            : { row: r, col: c, val: SAMPLE_MATRIX[r][c] }
        );
      }
    }
  }
  if (transposed) {
    terms.sort((a, b) => (a.row !== b.row ? a.row - b.row : a.col - b.col));
  }

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => setMode('sparse')}
            className={`px-3 py-1.5 border ${
              mode === 'sparse'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20 bg-white'
            }`}
          >
            희소 행렬 (Sparse Matrix)
          </button>
          <button
            type="button"
            onClick={() => setMode('poly')}
            className={`px-3 py-1.5 border ${
              mode === 'poly'
                ? 'border-[#111111] bg-[#111111] text-white font-bold'
                : 'border-black/20 bg-white'
            }`}
          >
            다항식 (Polynomial) 표현 비교
          </button>
        </div>

        {mode === 'sparse' && (
          <button
            type="button"
            onClick={() => setTransposed((t) => !t)}
            className="px-3 py-1.5 text-xs font-mono bg-blue-600 text-white font-semibold hover:bg-blue-700"
          >
            {transposed ? '원본 행렬(A) 보기' : '전치 행렬(Aᵀ) 실행'}
          </button>
        )}
      </div>

      {mode === 'sparse' ? (
        <div className="grid sm:grid-cols-2 gap-4 font-mono text-xs">
          {/* 2차원 4x4 행렬 */}
          <div className="border border-black/10 p-3 bg-[#FAFAFA]">
            <div className="text-[11px] text-neutral-500 mb-2">
              2차원 배열 표현 (4×4 = 16칸 사용)
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const v = transposed ? SAMPLE_MATRIX[c][r] : SAMPLE_MATRIX[r][c];
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`p-2 text-center border ${
                        v !== 0
                          ? 'border-[#111111] bg-[#111111] text-white font-bold'
                          : 'border-black/10 bg-white text-neutral-400'
                      }`}
                    >
                      {v}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* 3원소(row, col, value) 압축 표현 */}
          <div className="border border-black/10 p-3 bg-[#FAFAFA]">
            <div className="text-[11px] text-blue-700 font-bold mb-2">
              3원소 쌍(row, col, val) 압축 배열 ({terms.length}개 항만 저장)
            </div>
            <table className="w-full text-left border-collapse border border-black/15 bg-white">
              <thead className="bg-neutral-100 border-b border-black/15">
                <tr>
                  <th className="p-1.5">인덱스</th>
                  <th className="p-1.5">row</th>
                  <th className="p-1.5">col</th>
                  <th className="p-1.5">value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {terms.map((t, idx) => (
                  <tr key={idx}>
                    <td className="p-1.5 text-neutral-400">[{idx}]</td>
                    <td className="p-1.5 font-bold">{t.row}</td>
                    <td className="p-1.5 font-bold">{t.col}</td>
                    <td className="p-1.5 text-blue-700 font-bold">{t.val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-3 border border-black/10 bg-neutral-50">
            대상 다항식: <strong>A(x) = 10x⁵ + 6x¹ + 3</strong> (최고차항 차수 = 5, 0이 아닌 항 = 3개)
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="border border-black/15 p-3">
              <div className="font-bold text-[#111111] mb-1">방법 1: 모든 차수의 계수 저장 (크기 degree+1)</div>
              <div className="text-[11px] text-neutral-500 mb-2">
                coef[0..5] = [10, 0, 0, 0, 6, 3] → 지수 계산은 쉽지만 0 계수 낭비 심각
              </div>
              <div className="grid grid-cols-6 gap-1 text-center">
                {[10, 0, 0, 0, 6, 3].map((v, i) => (
                  <div key={i} className="border border-black/15 p-1.5 bg-white">
                    <div className="text-[9px] text-neutral-400">x^{5 - i}</div>
                    <div className="font-bold">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-blue-200 p-3 bg-blue-50/30">
              <div className="font-bold text-blue-900 mb-1">방법 2: (계수, 지수) 쌍만 저장 (크기 terms)</div>
              <div className="text-[11px] text-neutral-600 mb-2">
                terms[0..2] = [(10,5), (6,1), (3,0)] → 희소 다항식에서 메모리 극대화 절약
              </div>
              <div className="grid grid-cols-3 gap-1 text-center">
                {[
                  [10, 5],
                  [6, 1],
                  [3, 0],
                ].map(([c, e], i) => (
                  <div key={i} className="border border-blue-300 p-1.5 bg-white">
                    <div className="text-[9px] text-blue-600">(coef, expon)</div>
                    <div className="font-bold">
                      ({c}, {e})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}