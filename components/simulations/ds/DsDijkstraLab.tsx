'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

// 천인국 교재 Dijkstra 대표 예제 그래프 (정점 0~4, 시작 정점 0)
const ROUNDS = [
  { step: 0, chosen: '-', found: '[]', dist: ['0', '3', '∞', '7', '∞'], note: '초기화: 시작 정점 0의 인접 간선 가중치로 distance[] 초기화' },
  { step: 1, chosen: '1 (dist=3)', found: '[0, 1]', dist: ['0', '3', '7', '5', '∞'], note: '최소 거리 정점 1 선택 → 경유 갱신: dist[2]=3+4=7, dist[3]=min(7, 3+2)=5' },
  { step: 2, chosen: '3 (dist=5)', found: '[0, 1, 3]', dist: ['0', '3', '6', '5', '9'], note: '최소 거리 정점 3 선택 → 경유 갱신: dist[2]=min(7, 5+1)=6, dist[4]=5+4=9' },
  { step: 3, chosen: '2 (dist=6)', found: '[0, 1, 3, 2]', dist: ['0', '3', '6', '5', '8'], note: '최소 거리 정점 2 선택 → 경유 갱신: dist[4]=min(9, 6+2)=8' },
  { step: 4, chosen: '4 (dist=8)', found: '[0, 1, 3, 2, 4]', dist: ['0', '3', '6', '5', '8'], note: '모든 정점 방문 완료: 시작 정점 0으로부터의 최단 경로 확정' },
];

export default function DsDijkstraLab({}: TopicLabProps) {
  const [rIdx, setRIdx] = useState(0);
  const curr = ROUNDS[rIdx];

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">DIJKSTRA SHORTEST PATH (시작 정점 = 0)</span>
        <div className="flex gap-1">
          {ROUNDS.map((r) => (
            <button
              key={r.step}
              type="button"
              onClick={() => setRIdx(r.step)}
              className={`px-2.5 py-1 border ${
                rIdx === r.step ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
              }`}
            >
              Step {r.step}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 font-mono text-xs text-center">
        {curr.dist.map((d, v) => (
          <div key={v} className="border border-black/15 p-2.5 bg-[#FAFAFA]">
            <div className="text-[10px] text-neutral-400">distance[{v}]</div>
            <div className="text-base font-bold mt-0.5 text-blue-800">{d}</div>
          </div>
        ))}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono space-y-1">
        <div>
          선택 정점 u: <strong>{curr.chosen}</strong> | 확정 집합 S: <strong>{curr.found}</strong>
        </div>
        <div className="text-neutral-700 font-sans">{curr.note}</div>
      </div>
    </div>
  );
}