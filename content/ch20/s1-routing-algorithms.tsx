'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function DijkstraLab({ step, setStep, isPlaying }: TopicLabProps) {
  const [weights, setWeights] = useState<Record<string, number>>({
    'A-B': 2, 'A-C': 5, 'A-D': 1,
    'B-C': 3, 'B-D': 2,
    'C-D': 3, 'C-E': 1, 'C-F': 5,
    'D-E': 1, 'E-F': 2,
  });

  const nodes = ['A', 'B', 'C', 'D', 'E', 'F'];
  const coords: Record<string, { x: number; y: number }> = {
    A: { x: 60, y: 120 }, B: { x: 185, y: 42 }, D: { x: 185, y: 198 },
    C: { x: 335, y: 42 }, E: { x: 335, y: 198 }, F: { x: 465, y: 120 },
  };
  const edges = [
    ['A', 'B'], ['A', 'C'], ['A', 'D'],
    ['B', 'C'], ['B', 'D'],
    ['C', 'D'], ['C', 'E'], ['C', 'F'],
    ['D', 'E'], ['E', 'F'],
  ];

  const getW = (u: string, v: string) => weights[`${u}-${v}`] ?? weights[`${v}-${u}`] ?? 1;

  const computeSteps = () => {
    const dist: Record<string, number> = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    const prev: Record<string, string | null> = { A: null, B: null, C: null, D: null, E: null, F: null };
    const visited = new Set<string>();
    const history: { visited: string[]; dist: Record<string, number>; prev: Record<string, string | null>; current: string }[] = [];

    while (visited.size < nodes.length) {
      let u = '';
      let best = Infinity;
      for (const n of nodes) {
        if (!visited.has(n) && dist[n] < best) {
          best = dist[n];
          u = n;
        }
      }
      if (!u) break;
      visited.add(u);
      for (const v of nodes) {
        if (visited.has(v)) continue;
        const isAdj = edges.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
        if (!isAdj) continue;
        const alt = dist[u] + getW(u, v);
        if (alt < dist[v]) {
          dist[v] = alt;
          prev[v] = u;
        }
      }
      history.push({ visited: Array.from(visited), dist: { ...dist }, prev: { ...prev }, current: u });
    }
    return history;
  };

  const history = computeSteps();
  const idx = step % history.length;
  const cur = history[idx];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % history.length), 1500);
    return () => clearInterval(id);
  }, [isPlaying, setStep, history.length]);

  const isTreeEdge = (u: string, v: string) => cur.prev[v] === u || cur.prev[u] === v;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 20.2.2] DIJKSTRA SHORTEST PATH TREE (SPT) — STEP {idx + 1}/6 (확정 노드: {cur.current})
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {history.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`w-6 h-6 border ${
                idx === i ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-2">
          <svg viewBox="0 0 530 240" className="w-full h-auto">
            {edges.map(([u, v]) => {
              const p1 = coords[u];
              const p2 = coords[v];
              const inSpt = isTreeEdge(u, v);
              const w = getW(u, v);
              return (
                <g
                  key={`${u}-${v}`}
                  onClick={() => {
                    const key = weights[`${u}-${v}`] !== undefined ? `${u}-${v}` : `${v}-${u}`;
                    setWeights((prev) => ({ ...prev, [key]: prev[key] >= 9 ? 1 : prev[key] + 1 }));
                  }}
                  className="cursor-pointer"
                >
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={inSpt ? '#2563EB' : '#D4D4D8'} strokeWidth={inSpt ? '2.5' : '1.4'} />
                  <rect x={(p1.x + p2.x) / 2 - 9} y={(p1.y + p2.y) / 2 - 9} width="18" height="18" fill="#FFFFFF" stroke={inSpt ? '#2563EB' : '#A1A1AA'} />
                  <text x={(p1.x + p2.x) / 2} y={(p1.y + p2.y) / 2 + 4} textAnchor="middle" className="fill-neutral-900 text-[10px] font-mono font-bold">
                    {w}
                  </text>
                </g>
              );
            })}
            {nodes.map((n) => {
              const pos = coords[n];
              const isPerm = cur.visited.includes(n);
              return (
                <g key={n} transform={`translate(${pos.x}, ${pos.y})`}>
                  <circle r="16" fill={isPerm ? '#18181B' : '#FFFFFF'} stroke="#18181B" strokeWidth="1.6" />
                  <text y="4" textAnchor="middle" className={`text-xs font-mono font-bold ${isPerm ? 'fill-white' : 'fill-neutral-900'}`}>
                    {n}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-5 border border-neutral-200 p-3 font-mono text-xs">
          <div className="text-[10px] text-neutral-400 mb-1.5">SHORTEST DISTANCE FROM A</div>
          {nodes.map((n) => (
            <div key={n} className="flex justify-between py-1 border-b border-neutral-100">
              <span>Node {n} ({cur.visited.includes(n) ? '확정' : '후보'})</span>
              <strong className="text-blue-600">{cur.dist[n] === Infinity ? '∞' : cur.dist[n]}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const s20_1: SectionModule = {
  id: '20.1',
  sectionNum: '20.1 ~ 20.2',
  title: '라우팅 알고리즘 (거리 벡터 · 링크 상태 · 경로 벡터)',
  lead: '유니캐스트 라우팅은 한 발신지에서 한 목적지까지의 최소 비용 경로를 찾는 문제입니다. 대표적 3대 라우팅 알고리즘의 수학적 원리와 장단점을 학습합니다.',
  subsections: [
    {
      subNum: '20.2.1 ~ 20.2.3',
      title: '거리 벡터(Bellman-Ford) vs. 링크 상태(Dijkstra) vs. 경로 벡터(Path Vector)',
      paragraphs: [
        '거리 벡터 라우팅은 이웃 간에 거리 벡터만 교환하며 벨만-포드 방정식 D_x(y) = min_v { c(x,v) + D_v(y) }로 갱신합니다. 구현이 단순하나 링크 단선 시 무한 카운트(Count-to-Infinity) 루프가 생기며, 이를 완화하기 위해 수평 분할(Split Horizon: 학습한 인터페이스로 해당 경로 재전송 금지)과 포이즌 리버스(Poison Reverse: 학습한 인터페이스로 비용을 ∞로 표기해 회신)를 사용합니다.',
        '링크 상태 라우팅은 모든 라우터가 LSP 플러딩을 통해 전체 네트워크 지도(LSDB)를 공유한 뒤 각자 독립적으로 다익스트라(Dijkstra) 알고리즘을 실행해 최단 경로 트리(SPT)를 만듭니다.',
        '경로 벡터 라우팅(Path-Vector)은 거리가 아닌 "목적지까지 거쳐 가는 전체 경로 목록(AS Path)"을 광고함으로써 경로 목록에 자신의 번호가 포함되어 있으면 즉시 루프를 탐지·차단하고, 비용 외에 정치적·보안적 정책(Policy) 기반 라우팅을 가능하게 합니다.',
      ],
      formula: 'Bellman-Ford 방정식: D_x(y) = min_v { c(x, v) + D_v(y) }',
    },
  ],
  LabComponent: DijkstraLab,
};