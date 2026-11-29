'use client';

import React, { useState, useEffect } from 'react';

interface Edge {
  id: string;
  u: string;
  v: string;
  cost: number;
}

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
}

const NODE_POS: Record<string, { x: number; y: number }> = {
  A: { x: 65, y: 120 },
  B: { x: 185, y: 45 },
  C: { x: 185, y: 195 },
  D: { x: 315, y: 45 },
  E: { x: 315, y: 195 },
};

export default function Ch20RoutingSim({ step, setStep, isPlaying }: Props) {
  const [edges, setEdges] = useState<Edge[]>([
    { id: 'AB', u: 'A', v: 'B', cost: 2 },
    { id: 'AC', u: 'A', v: 'C', cost: 5 },
    { id: 'BC', u: 'B', v: 'C', cost: 2 },
    { id: 'BD', u: 'B', v: 'D', cost: 6 },
    { id: 'CD', u: 'C', v: 'D', cost: 1 },
    { id: 'CE', u: 'C', v: 'E', cost: 4 },
    { id: 'DE', u: 'D', v: 'E', cost: 2 },
  ]);

  const nodes = ['A', 'B', 'C', 'D', 'E'];

  // Dijkstra 단계별 실행 계산 (시작 노드: A)
  const runDijkstraSteps = () => {
    const dist: Record<string, number> = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity };
    const prev: Record<string, string | null> = { A: null, B: null, C: null, D: null, E: null };
    const visited = new Set<string>();
    const snapshots: {
      visited: string[];
      dist: Record<string, number>;
      prev: Record<string, string | null>;
      current: string;
    }[] = [];

    for (let i = 0; i < nodes.length; i++) {
      let u: string | null = null;
      let best = Infinity;
      for (const n of nodes) {
        if (!visited.has(n) && dist[n] < best) {
          best = dist[n];
          u = n;
        }
      }
      if (!u) break;
      visited.add(u);

      for (const e of edges) {
        const neighbor = e.u === u ? e.v : e.v === u ? e.u : null;
        if (neighbor && !visited.has(neighbor)) {
          const alt = dist[u] + e.cost;
          if (alt < dist[neighbor]) {
            dist[neighbor] = alt;
            prev[neighbor] = u;
          }
        }
      }

      snapshots.push({
        visited: Array.from(visited),
        dist: { ...dist },
        prev: { ...prev },
        current: u,
      });
    }
    return snapshots;
  };

  const snapshots = runDijkstraSteps();
  const activeIdx = step % snapshots.length;
  const snap = snapshots[activeIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % snapshots.length);
    }, 1500);
    return () => clearInterval(id);
  }, [isPlaying, setStep, snapshots.length]);

  const cycleEdgeCost = (id: string) => {
    setEdges((prev) =>
      prev.map((e) => (e.id === id ? { ...e, cost: e.cost >= 9 ? 1 : e.cost + 1 } : e))
    );
  };

  // 현재 스냅샷의 최단 경로 트리(SPT) 간선 집합
  const sptEdgeKeys = new Set<string>();
  Object.entries(snap.prev).forEach(([node, parent]) => {
    if (parent) {
      sptEdgeKeys.add([node, parent].sort().join(''));
    }
  });

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Section 20.2.2 — Link State Routing (Dijkstra Shortest Path Tree)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              최소 비용 라우팅 알고리즘 (Step {activeIdx + 1}/{snapshots.length}: 노드 {snap.current} 확정)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-neutral-500">
            CLICK LINK COST TO MODIFY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 네트워크 그래프 및 최단 경로 트리 */}
          <div className="lg:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox="0 0 380 245" className="w-full h-auto">
              {edges.map((e) => {
                const p1 = NODE_POS[e.u];
                const p2 = NODE_POS[e.v];
                const key = [e.u, e.v].sort().join('');
                const inSpt = sptEdgeKeys.has(key);
                const mx = (p1.x + p2.x) / 2;
                const my = (p1.y + p2.y) / 2;
                return (
                  <g
                    key={e.id}
                    onClick={() => cycleEdgeCost(e.id)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={inSpt ? '#2563EB' : '#D4D4D8'}
                      strokeWidth={inSpt ? '3' : '1.5'}
                    />
                    <rect
                      x={mx - 11}
                      y={my - 10}
                      width="22"
                      height="20"
                      fill="#FFFFFF"
                      stroke={inSpt ? '#2563EB' : '#A1A1AA'}
                    />
                    <text
                      x={mx}
                      y={my + 4}
                      textAnchor="middle"
                      className={`text-[11px] font-mono font-bold ${
                        inSpt ? 'fill-blue-600' : 'fill-neutral-700'
                      }`}
                    >
                      {e.cost}
                    </text>
                  </g>
                );
              })}

              {nodes.map((n) => {
                const pos = NODE_POS[n];
                const isPermanent = snap.visited.includes(n);
                const isCurrent = snap.current === n;
                return (
                  <g key={n} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle
                      r="19"
                      fill={isCurrent ? '#18181B' : isPermanent ? '#EFF6FF' : '#FFFFFF'}
                      stroke={isCurrent ? '#18181B' : isPermanent ? '#2563EB' : '#71717A'}
                      strokeWidth="1.8"
                    />
                    <text
                      y="4"
                      textAnchor="middle"
                      className={`text-xs font-mono font-bold ${
                        isCurrent ? 'fill-white' : 'fill-neutral-900'
                      }`}
                    >
                      {n}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 우측: 라우터 A의 최단 거리 & 라우팅 테이블 */}
          <div className="lg:col-span-5 border border-neutral-200 p-3.5 font-mono text-xs flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">
                ROUTER A — SHORTEST PATH TABLE
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] text-neutral-500">
                    <th className="py-1.5">DEST</th>
                    <th className="py-1.5">COST</th>
                    <th className="py-1.5">PREV</th>
                    <th className="py-1.5">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {nodes.map((n) => {
                    const isPerm = snap.visited.includes(n);
                    return (
                      <tr key={n} className={snap.current === n ? 'bg-blue-50 font-semibold' : ''}>
                        <td className="py-1.5 font-bold">{n}</td>
                        <td className="py-1.5">
                          {snap.dist[n] === Infinity ? '∞' : snap.dist[n]}
                        </td>
                        <td className="py-1.5 text-neutral-500">{snap.prev[n] ?? '—'}</td>
                        <td className="py-1.5">
                          <span
                            className={`text-[10px] px-1.5 py-0.5 ${
                              isPerm
                                ? 'bg-neutral-900 text-white'
                                : 'bg-neutral-100 text-neutral-500'
                            }`}
                          >
                            {isPerm ? 'PERM' : 'TENT'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-2.5 bg-neutral-50 border border-neutral-200 font-sans text-[11px] text-neutral-700 leading-relaxed">
              파란색 실선은 현재 단계까지 확정된 <strong>최단 경로 트리(SPT)</strong>를 나타냅니다. 간선 위의 숫자(Cost)를 클릭해 가중치를 변경하면 경로가 즉시 재계산됩니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}