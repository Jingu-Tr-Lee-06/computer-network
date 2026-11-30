'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const VERTICES = [0, 1, 2, 3];
const INITIAL_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [2, 3],
];

export default function DsGraphReprLab({}: TopicLabProps) {
  const [directed, setDirected] = useState(false);
  const [edges, setEdges] = useState<[number, number][]>(INITIAL_EDGES);

  const toggleEdge = (u: number, v: number) => {
    if (u === v) return;
    const exists = edges.some(([a, b]) =>
      directed ? a === u && b === v : (a === u && b === v) || (a === v && b === u)
    );
    if (exists) {
      setEdges(
        edges.filter(([a, b]) =>
          directed ? !(a === u && b === v) : !((a === u && b === v) || (a === v && b === u))
        )
      );
    } else {
      setEdges([...edges, [u, v]]);
    }
  };

  const matrix = VERTICES.map((r) =>
    VERTICES.map((c) =>
      edges.some(([a, b]) =>
        directed ? a === r && b === c : (a === r && b === c) || (a === c && b === r)
      )
        ? 1
        : 0
    )
  );

  const adjList = VERTICES.map((u) => {
    const neighbors: number[] = [];
    edges.forEach(([a, b]) => {
      if (a === u) neighbors.push(b);
      else if (!directed && b === u) neighbors.push(a);
    });
    return neighbors.sort((x, y) => x - y);
  });

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDirected(false)}
            className={`px-2.5 py-1 border ${
              !directed ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            무방향 그래프 (대칭 행렬)
          </button>
          <button
            type="button"
            onClick={() => setDirected(true)}
            className={`px-2.5 py-1 border ${
              directed ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            방향 그래프 (비대칭 행렬)
          </button>
        </div>
        <span className="text-[11px] text-neutral-500">
          행렬 셀(0/1)을 클릭해 간선 추가/제거
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 font-mono text-xs">
        {/* 인접 행렬 */}
        <div className="border border-black/10 p-3 bg-[#FAFAFA]">
          <div className="font-bold mb-2 text-neutral-700">
            1. 인접 행렬 (adj_mat[4][4]) — 공간 O(n²)
          </div>
          <table className="w-full text-center border-collapse border border-black/15 bg-white">
            <thead>
              <tr className="bg-neutral-100 border-b border-black/15">
                <th className="p-1.5">v</th>
                {VERTICES.map((v) => (
                  <th key={v} className="p-1.5">
                    {v}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {VERTICES.map((r) => (
                <tr key={r}>
                  <td className="p-1.5 bg-neutral-100 font-bold">{r}</td>
                  {VERTICES.map((c) => (
                    <td key={c} className="p-1">
                      <button
                        type="button"
                        onClick={() => toggleEdge(r, c)}
                        disabled={r === c}
                        className={`w-full py-1 font-bold ${
                          matrix[r][c] === 1
                            ? 'bg-[#111111] text-white'
                            : 'bg-white text-neutral-400 hover:bg-neutral-100'
                        }`}
                      >
                        {matrix[r][c]}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 인접 리스트 */}
        <div className="border border-black/10 p-3 bg-[#FAFAFA] space-y-1.5">
          <div className="font-bold mb-2 text-blue-800">
            2. 인접 리스트 (adj_list[4]) — 공간 O(n + e)
          </div>
          {VERTICES.map((u) => (
            <div key={u} className="flex items-center gap-1.5">
              <span className="px-2.5 py-1 bg-[#111111] text-white font-bold">
                [{u}]
              </span>
              <span className="text-neutral-400">→</span>
              {adjList[u].map((v) => (
                <React.Fragment key={v}>
                  <span className="px-2 py-1 border border-black/20 bg-white font-bold">
                    {v}
                  </span>
                  <span className="text-neutral-400">→</span>
                </React.Fragment>
              ))}
              <span className="text-neutral-400 text-[11px]">NULL</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}