'use client';

import React, { useState, useEffect } from 'react';
import { TopicLabProps } from '@/content/types';

// 정점 0~5 무방향 그래프 인접 리스트 (오름차순)
const ADJ: Record<number, number[]> = {
  0: [1, 2, 4],
  1: [0, 2],
  2: [0, 1, 3, 4],
  3: [2, 5],
  4: [0, 2, 5],
  5: [3, 4],
};

const POS: Record<number, { x: number; y: number }> = {
  0: { x: 90, y: 95 },
  1: { x: 200, y: 35 },
  2: { x: 220, y: 155 },
  3: { x: 350, y: 155 },
  4: { x: 340, y: 35 },
  5: { x: 460, y: 95 },
};

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 4],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 5],
  [4, 5],
];

function computeTraversal(mode: 'dfs' | 'bfs') {
  const visited = new Set<number>();
  const steps: { current: number; order: number[]; container: number[] }[] = [];

  if (mode === 'dfs') {
    const stack: number[] = [0];
    while (stack.length > 0) {
      const v = stack.pop()!;
      if (!visited.has(v)) {
        visited.add(v);
        const neighbors = [...ADJ[v]].reverse();
        for (const w of neighbors) {
          if (!visited.has(w)) stack.push(w);
        }
        steps.push({ current: v, order: Array.from(visited), container: [...stack] });
      }
    }
  } else {
    const queue: number[] = [0];
    visited.add(0);
    steps.push({ current: 0, order: [0], container: [0] });
    while (queue.length > 0) {
      const v = queue.shift()!;
      for (const w of ADJ[v]) {
        if (!visited.has(w)) {
          visited.add(w);
          queue.push(w);
          steps.push({ current: w, order: Array.from(visited), container: [...queue] });
        }
      }
    }
  }
  return steps;
}

export default function DsGraphTraversalLab({
  step,
  setStep,
  isPlaying,
  setIsPlaying,
}: TopicLabProps) {
  const [mode, setMode] = useState<'dfs' | 'bfs'>('dfs');
  const trace = computeTraversal(mode);
  const clampedStep = Math.min(step, trace.length);
  const currState = clampedStep > 0 ? trace[clampedStep - 1] : null;

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedStep >= trace.length) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 700);
    return () => clearTimeout(timer);
  }, [isPlaying, clampedStep, trace.length, setStep, setIsPlaying]);

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setMode('dfs');
              setStep(0);
              setIsPlaying(false);
            }}
            className={`px-3 py-1 border ${
              mode === 'dfs' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            DFS (깊이 우선 · 스택/순환)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('bfs');
              setStep(0);
              setIsPlaying(false);
            }}
            className={`px-3 py-1 border ${
              mode === 'bfs' ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
            }`}
          >
            BFS (너비 우선 · 큐)
          </button>
        </div>
        <span className="font-bold text-blue-700">
          단계: {clampedStep} / {trace.length}
        </span>
      </div>

      <div className="border border-black/10 bg-[#FAFAFA] overflow-x-auto">
        <svg viewBox="0 0 550 195" className="w-full min-w-[440px] h-44">
          {EDGES.map(([u, v]) => (
            <line
              key={`${u}-${v}`}
              x1={POS[u].x}
              y1={POS[u].y}
              x2={POS[v].x}
              y2={POS[v].y}
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
          ))}
          {Object.keys(POS).map((k) => {
            const id = Number(k);
            const isCurr = currState?.current === id;
            const isVis = currState?.order.includes(id);
            return (
              <g key={id}>
                <circle
                  cx={POS[id].x}
                  cy={POS[id].y}
                  r={18}
                  fill={isCurr ? '#2563eb' : isVis ? '#111111' : '#ffffff'}
                  stroke={isCurr ? '#2563eb' : '#111111'}
                  strokeWidth="2"
                />
                <text
                  x={POS[id].x}
                  y={POS[id].y + 4}
                  textAnchor="middle"
                  fill={isCurr || isVis ? '#ffffff' : '#111111'}
                  className="text-xs font-mono font-bold"
                >
                  {id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono">
        <div className="p-2.5 bg-neutral-50 border border-black/10">
          <span className="text-neutral-500 block text-[10px]">방문 순서 (visited order)</span>
          <span className="font-bold text-[#111111]">
            {currState ? currState.order.join(' → ') : '(RUN 또는 STEP 버튼으로 시작)'}
          </span>
        </div>
        <div className="p-2.5 bg-blue-50/40 border border-blue-200">
          <span className="text-blue-600 block text-[10px]">
            {mode === 'dfs' ? '스택 (Stack 대기 정점)' : '큐 (Queue 대기 정점)'}
          </span>
          <span className="font-bold text-blue-900">
            [{currState ? currState.container.join(', ') : ''}]
          </span>
        </div>
      </div>
    </div>
  );
}