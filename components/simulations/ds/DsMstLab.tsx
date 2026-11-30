'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

interface WeightedEdge {
  u: number;
  v: number;
  w: number;
}

const SORTED_EDGES: WeightedEdge[] = [
  { u: 0, v: 5, w: 10 },
  { u: 2, v: 3, w: 12 },
  { u: 1, v: 6, w: 14 },
  { u: 1, v: 2, w: 16 },
  { u: 3, v: 6, w: 18 },
  { u: 3, v: 4, w: 22 },
  { u: 4, v: 6, w: 24 },
  { u: 4, v: 5, w: 25 },
  { u: 0, v: 1, w: 29 },
];

export default function DsMstLab({}: TopicLabProps) {
  const [checkedCount, setCheckedCount] = useState(5);

  const parent = [0, 1, 2, 3, 4, 5, 6];
  const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  const evaluated = SORTED_EDGES.slice(0, checkedCount).map((edge) => {
    const ru = find(edge.u);
    const rv = find(edge.v);
    if (ru !== rv) {
      parent[rv] = ru;
      return { ...edge, accepted: true, reason: `find(${edge.u})=${ru} ≠ find(${edge.v})=${rv} → MST 간선 채택 (Union)` };
    }
    return { ...edge, accepted: false, reason: `find(${edge.u}) == find(${edge.v}) == ${ru} → 사이클 발생! 간선 기각` };
  });

  const mstWeight = evaluated.filter((e) => e.accepted).reduce((acc, e) => acc + e.w, 0);
  const mstEdgesCount = evaluated.filter((e) => e.accepted).length;

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">KRUSKAL MST (정점 7개 → 간선 6개 선택 시 종료)</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCheckedCount((c) => Math.max(1, c - 1))}
            className="px-2.5 py-1 border border-black/25"
          >
            이전 간선
          </button>
          <button
            type="button"
            onClick={() => setCheckedCount((c) => Math.min(SORTED_EDGES.length, c + 1))}
            className="px-2.5 py-1 bg-[#111111] text-white font-semibold"
          >
            다음 간선 검사 ({checkedCount}/{SORTED_EDGES.length})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border border-black/10">
        <table className="w-full text-xs font-mono text-left border-collapse">
          <thead className="bg-neutral-100 border-b border-black/15">
            <tr>
              <th className="p-2">정렬 순서</th>
              <th className="p-2">간선 (u, v)</th>
              <th className="p-2">가중치</th>
              <th className="p-2">Union-Find 판정 결과</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {evaluated.map((e, i) => (
              <tr key={i} className={e.accepted ? 'bg-emerald-50/40' : 'bg-rose-50/30'}>
                <td className="p-2">#{i + 1}</td>
                <td className="p-2 font-bold">({e.u}, {e.v})</td>
                <td className="p-2 font-bold">{e.w}</td>
                <td className={`p-2 font-sans ${e.accepted ? 'text-emerald-800 font-semibold' : 'text-rose-700'}`}>
                  {e.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono flex justify-between">
        <span>선택된 MST 간선 수: {mstEdgesCount} / 6개</span>
        <span className="font-bold text-blue-800">누적 최소 신장 트리 비용: {mstWeight}</span>
      </div>
    </div>
  );
}