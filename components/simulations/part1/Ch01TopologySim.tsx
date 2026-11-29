'use client';

import React, { useState, useEffect } from 'react';

type TopologyType = 'MESH' | 'STAR' | 'BUS' | 'RING';
type DuplexMode = 'SIMPLEX' | 'HALF_DUPLEX' | 'FULL_DUPLEX';

interface Props {
  step: number;
  isPlaying: boolean;
}

export default function Ch01TopologySim({ step, isPlaying }: Props) {
  const [topology, setTopology] = useState<TopologyType>('MESH');
  const [nodeCount, setNodeCount] = useState<number>(5);
  const [brokenLinks, setBrokenLinks] = useState<string[]>([]);
  const [duplex, setDuplex] = useState<DuplexMode>('FULL_DUPLEX');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(step);
  }, [step]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setTick((t) => t + 1), 1200);
    return () => clearInterval(id);
  }, [isPlaying]);

  const handleTopologyChange = (next: TopologyType) => {
    setTopology(next);
    setBrokenLinks([]);
  };

  const toggleLinkFault = (linkId: string) => {
    setBrokenLinks((prev) =>
      prev.includes(linkId) ? prev.filter((id) => id !== linkId) : [...prev, linkId]
    );
  };

  // 원형 배치 좌표 계산
  const cx = 230;
  const cy = 145;
  const radius = 95;
  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    return {
      id: i,
      label: `N${i + 1}`,
      x: topology === 'BUS' ? 75 + (i * 310) / Math.max(1, nodeCount - 1) : cx + radius * Math.cos(angle),
      y: topology === 'BUS' ? (i % 2 === 0 ? 90 : 200) : cy + radius * Math.sin(angle),
    };
  });

  // 링크 목록 및 교재 공식 기반 메트릭 계산
  const links: { id: string; x1: number; y1: number; x2: number; y2: number; isBackbone?: boolean }[] = [];
  if (topology === 'MESH') {
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        links.push({
          id: `m-${i}-${j}`,
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[j].x,
          y2: nodes[j].y,
        });
      }
    }
  } else if (topology === 'STAR') {
    nodes.forEach((n, i) => {
      links.push({ id: `s-${i}`, x1: cx, y1: cy, x2: n.x, y2: n.y });
    });
  } else if (topology === 'RING') {
    nodes.forEach((n, i) => {
      const next = nodes[(i + 1) % nodeCount];
      links.push({ id: `r-${i}`, x1: n.x, y1: n.y, x2: next.x, y2: next.y });
    });
  } else if (topology === 'BUS') {
    links.push({ id: 'bus-backbone', x1: 45, y1: 145, x2: 415, y2: 145, isBackbone: true });
    nodes.forEach((n, i) => {
      links.push({ id: `b-drop-${i}`, x1: n.x, y1: n.y, x2: n.x, y2: 145 });
    });
  }

  const cableFormula =
    topology === 'MESH'
      ? `${(nodeCount * (nodeCount - 1)) / 2}개  [n(n-1)/2]`
      : topology === 'STAR'
      ? `${nodeCount}개  [Hub 연결]`
      : topology === 'RING'
      ? `${nodeCount}개  [단방향 링]`
      : `1개 백본 + ${nodeCount}개 드롭선`;

  const portPerDevice = topology === 'MESH' ? `${nodeCount - 1}개 (I/O)` : '1개';

  const faultImpact = () => {
    if (brokenLinks.length === 0) return '정상 가동 (단선 없음 — 링크를 클릭해 결함 주입 가능)';
    if (topology === 'MESH')
      return `결함 ${brokenLinks.length}건 발생 — 우회 경로 존재로 전체 네트워크 정상 유지`;
    if (topology === 'STAR')
      return `결함 ${brokenLinks.length}건 발생 — 해당 단말만 격리 (중앙 허브 장애 시 전체 마비)`;
    if (topology === 'RING')
      return `단일 링 단선 — 단방향 루프 붕괴로 전체 통신 중단 (이중 링 필요)`;
    return brokenLinks.includes('bus-backbone')
      ? '백본 케이블 단선 — 반사파 발생 및 전체 버스 네트워크 마비'
      : '드롭 라인 단선 — 해당 노드만 통신 불가, 백본 정상';
  };

  const phase = tick % 2;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        {/* 상단 헤더 & 토폴로지 선택 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 01 — Physical Topologies & Data Flow
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              기본 네트워크 접속형태 및 전송 방식 시뮬레이터
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <span className="text-neutral-500">NODES(n):</span>
              {[4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    setNodeCount(n);
                    setBrokenLinks([]);
                  }}
                  className={`w-6 h-6 border ${
                    nodeCount === n
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 토폴로지 탭 */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {(['MESH', 'STAR', 'BUS', 'RING'] as TopologyType[]).map((t) => (
            <button
              key={t}
              onClick={() => handleTopologyChange(t)}
              className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                topology === t
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {t} TOPOLOGY
            </button>
          ))}
        </div>

        {/* 메인 2열 그리드: 좌측 토폴로지 SVG / 우측 데이터 흐름 & 수식 패널 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 토폴로지 인터랙티브 캔버스 */}
          <div className="lg:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 px-1">
              <span>CLICK ANY LINK TO SIMULATE CABLE CUT</span>
              {brokenLinks.length > 0 && (
                <button
                  onClick={() => setBrokenLinks([])}
                  className="text-red-600 underline hover:text-red-800"
                >
                  REPAIR ALL ({brokenLinks.length})
                </button>
              )}
            </div>

            <svg viewBox="0 0 460 285" className="w-full h-auto">
              {/* 링크 렌더링 */}
              {links.map((l) => {
                const isBroken = brokenLinks.includes(l.id);
                const midX = (l.x1 + l.x2) / 2;
                const midY = (l.y1 + l.y2) / 2;
                return (
                  <g
                    key={l.id}
                    onClick={() => toggleLinkFault(l.id)}
                    className="cursor-pointer group"
                  >
                    {/* 클릭 판정용 투명 굵은 선 */}
                    <line
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke="transparent"
                      strokeWidth="12"
                    />
                    <line
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke={isBroken ? '#DC2626' : l.isBackbone ? '#18181B' : '#A1A1AA'}
                      strokeWidth={l.isBackbone ? '3' : '1.6'}
                      strokeDasharray={isBroken ? '5 4' : undefined}
                    />
                    {isBroken && (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <circle r="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
                        <text
                          y="3.5"
                          textAnchor="middle"
                          className="fill-red-600 text-[10px] font-mono font-bold"
                        >
                          ×
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Star 중앙 허브 */}
              {topology === 'STAR' && (
                <g transform={`translate(${cx - 24}, ${cy - 16})`}>
                  <rect width="48" height="32" rx="2" fill="#18181B" />
                  <text
                    x="24"
                    y="20"
                    textAnchor="middle"
                    className="fill-white text-[10px] font-mono font-semibold"
                  >
                    HUB
                  </text>
                </g>
              )}

              {/* Bus 양 끝 터미네이터 */}
              {topology === 'BUS' && (
                <>
                  <rect x="37" y="137" width="8" height="16" fill="#18181B" />
                  <rect x="415" y="137" width="8" height="16" fill="#18181B" />
                </>
              )}

              {/* 호스트 노드 */}
              {nodes.map((n) => (
                <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                  <circle r="17" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
                  <text
                    y="4"
                    textAnchor="middle"
                    className="fill-neutral-900 text-[11px] font-mono font-semibold"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>

            <div
              className={`px-2.5 py-1.5 text-[11px] font-mono border ${
                brokenLinks.length > 0
                  ? 'border-red-200 bg-red-50/70 text-red-700'
                  : 'border-neutral-200 bg-white text-neutral-700'
              }`}
            >
              {faultImpact()}
            </div>
          </div>

          {/* 우측: 공식 지표 & 통신 방향(Duplex) 시뮬레이터 */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="border border-neutral-200 p-3.5 space-y-2.5">
              <div className="text-[10px] font-mono text-neutral-400">
                TOPOLOGY METRICS (n = {nodeCount})
              </div>
              <div className="flex justify-between text-xs border-b border-neutral-100 pb-1.5">
                <span className="text-neutral-500">필요 물리 링크 수</span>
                <span className="font-mono font-semibold text-neutral-900">{cableFormula}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-neutral-500">장치당 필요 포트 수</span>
                <span className="font-mono font-semibold text-neutral-900">{portPerDevice}</span>
              </div>
            </div>

            {/* 데이터 흐름 방향 (Simplex / Half-Duplex / Full-Duplex) */}
            <div className="border border-neutral-200 p-3.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-neutral-400 mb-2">
                  DATA FLOW DIRECTION (TICK: {tick})
                </div>
                <div className="grid grid-cols-3 gap-1 mb-3">
                  {(['SIMPLEX', 'HALF_DUPLEX', 'FULL_DUPLEX'] as DuplexMode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setDuplex(m)}
                      className={`py-1 text-[10px] font-mono border ${
                        duplex === m
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                      }`}
                    >
                      {m.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <svg viewBox="0 0 300 95" className="w-full h-auto border border-neutral-100 bg-neutral-50/50">
                <rect x="14" y="25" width="56" height="44" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <text x="42" y="51" textAnchor="middle" className="fill-neutral-900 text-[10px] font-mono font-semibold">
                  Station A
                </text>

                <rect x="230" y="25" width="56" height="44" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                <text x="258" y="51" textAnchor="middle" className="fill-neutral-900 text-[10px] font-mono font-semibold">
                  Station B
                </text>

                {/* 채널 라인 */}
                <line x1="70" y1="40" x2="230" y2="40" stroke="#A1A1AA" strokeWidth="1.2" />
                {duplex === 'FULL_DUPLEX' && (
                  <line x1="70" y1="56" x2="230" y2="56" stroke="#A1A1AA" strokeWidth="1.2" />
                )}

                {/* 패킷 애니메이션 */}
                {(duplex === 'SIMPLEX' ||
                  (duplex === 'HALF_DUPLEX' && phase === 0) ||
                  duplex === 'FULL_DUPLEX') && (
                  <g
                    style={{
                      transform: `translateX(${phase === 0 ? 15 : 105}px)`,
                      transition: 'transform 0.6s ease-in-out',
                    }}
                  >
                    <rect x="75" y="34" width="28" height="12" fill="#2563EB" />
                    <text x="89" y="43" textAnchor="middle" className="fill-white text-[8px] font-mono">
                      A→B
                    </text>
                  </g>
                )}

                {((duplex === 'HALF_DUPLEX' && phase === 1) || duplex === 'FULL_DUPLEX') && (
                  <g
                    style={{
                      transform: `translateX(${phase === 0 ? 105 : 15}px)`,
                      transition: 'transform 0.6s ease-in-out',
                    }}
                  >
                    <rect
                      x="75"
                      y={duplex === 'FULL_DUPLEX' ? '50' : '34'}
                      width="28"
                      height="12"
                      fill="#18181B"
                    />
                    <text
                      x="89"
                      y={duplex === 'FULL_DUPLEX' ? '59' : '43'}
                      textAnchor="middle"
                      className="fill-white text-[8px] font-mono"
                    >
                      B→A
                    </text>
                  </g>
                )}
              </svg>

              <p className="text-[11px] text-neutral-600 mt-2">
                {duplex === 'SIMPLEX' && '단방향: 한쪽은 송신만, 다른 쪽은 수신만 수행합니다 (예: 모니터).'}
                {duplex === 'HALF_DUPLEX' && '반이중: 양방향 가능하나 동일 시점에는 한 방향만 채널 전체를 점유합니다.'}
                {duplex === 'FULL_DUPLEX' && '전이중: 양쪽 지국이 동시에 송수신을 수행합니다 (예: 현대 스위치 LAN).'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}