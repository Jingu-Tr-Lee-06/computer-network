'use client';

import React, { useState, useEffect } from 'react';

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
}

const ITERATIVE_STEPS = [
  {
    label: 'Step 1: Host → Local DNS Resolver (Recursive Query)',
    from: 'HOST',
    to: 'LOCAL',
    msg: 'Query: www.forouzan.edu (A Record)',
    desc: '호스트가 자신의 캐시에 IP가 없음을 확인하고 로컬 DNS 리졸버에게 재귀적 질의를 보냅니다.',
  },
  {
    label: 'Step 2: Local DNS → Root DNS Server (Iterative)',
    from: 'LOCAL',
    to: 'ROOT',
    msg: 'Query: www.forouzan.edu?',
    desc: '로컬 DNS가 최상위 Root 서버(.)에게 질의합니다. Root는 전체 도메인은 모르지만 .edu TLD 서버 주소를 알고 있습니다.',
  },
  {
    label: 'Step 3: Root DNS → Local DNS (Referral to .edu TLD)',
    from: 'ROOT',
    to: 'LOCAL',
    msg: 'Referral: Ask .edu TLD (192.5.6.30)',
    desc: 'Root 서버가 .edu 최상위 도메인(TLD) 네임서버의 IP 주소를 반환합니다.',
  },
  {
    label: 'Step 4: Local DNS → .edu TLD Server',
    from: 'LOCAL',
    to: 'TLD',
    msg: 'Query: www.forouzan.edu?',
    desc: '로컬 DNS가 안내받은 .edu TLD 서버에게 다시 질의를 전송합니다.',
  },
  {
    label: 'Step 5: .edu TLD → Local DNS (Referral to Authoritative)',
    from: 'TLD',
    to: 'LOCAL',
    msg: 'Referral: Ask ns1.forouzan.edu (198.51.100.2)',
    desc: 'TLD 서버가 forouzan.edu 도메인을 관리하는 책임(Authoritative) 네임서버 주소를 반환합니다.',
  },
  {
    label: 'Step 6: Local DNS → Authoritative DNS Server',
    from: 'LOCAL',
    to: 'AUTH',
    msg: 'Query: www.forouzan.edu?',
    desc: '로컬 DNS가 최종 책임 네임서버에게 A 레코드를 요청합니다.',
  },
  {
    label: 'Step 7: Authoritative DNS → Local DNS (Final IP Answer)',
    from: 'AUTH',
    to: 'LOCAL',
    msg: 'Answer: 93.184.216.34 (TTL: 3600s)',
    desc: '책임 네임서버가 실제 IP 주소(93.184.216.34)를 응답하고, 로컬 DNS는 TTL 동안 이를 캐시에 저장합니다.',
  },
  {
    label: 'Step 8: Local DNS → Host (Resolution Complete)',
    from: 'LOCAL',
    to: 'HOST',
    msg: 'Response: 93.184.216.34',
    desc: '로컬 DNS가 요청 호스트에게 최종 IP 주소를 전달하며 이름 해석을 완료합니다.',
  },
];

const NODES: Record<string, { label: string; sub: string; x: number; y: number }> = {
  HOST: { label: 'Client Host', sub: 'Stub Resolver', x: 80, y: 210 },
  LOCAL: { label: 'Local DNS', sub: 'ISP Resolver (Cache)', x: 260, y: 210 },
  ROOT: { label: 'Root DNS (.)', sub: '13 Root Clusters', x: 470, y: 55 },
  TLD: { label: '.edu TLD DNS', sub: 'Top-Level Domain', x: 470, y: 155 },
  AUTH: { label: 'Authoritative DNS', sub: 'ns1.forouzan.edu', x: 470, y: 255 },
};

export default function Ch26DnsSim({ step, setStep, isPlaying }: Props) {
  const [cacheHit, setCacheHit] = useState(false);

  const steps = cacheHit
    ? [
        ITERATIVE_STEPS[0],
        {
          label: 'Step 2: Local DNS Cache Hit → Immediate Response',
          from: 'LOCAL',
          to: 'HOST',
          msg: 'Cached Answer: 93.184.216.34 (TTL remaining: 2940s)',
          desc: '로컬 DNS 캐시에 유효한 레코드가 남아 있어 Root/TLD/Authoritative 질의를 생략하고 1 RTT 만에 즉시 응답합니다.',
        },
      ]
    : ITERATIVE_STEPS;

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % steps.length);
    }, 1500);
    return () => clearInterval(id);
  }, [isPlaying, setStep, steps.length]);

  const activeIdx = step % steps.length;
  const current = steps[activeIdx];
  const fromNode = NODES[current.from];
  const toNode = NODES[current.to];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 26 — Domain Name System (Iterative Resolution & Caching)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">{current.label}</h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => {
                setCacheHit((c) => !c);
                setStep(0);
              }}
              className={`px-3 py-1 border ${
                cacheHit
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-neutral-300 bg-neutral-50 text-neutral-700'
              }`}
            >
              {cacheHit ? 'CACHE: HIT (2 STEPS)' : 'CACHE: MISS (8 STEPS)'}
            </button>
          </div>
        </div>

        <div className="border border-neutral-200 bg-[#FCFCFD] p-3">
          <svg viewBox="0 0 600 300" className="w-full h-auto">
            {/* 기본 연결 점선 */}
            {[
              ['HOST', 'LOCAL'],
              ['LOCAL', 'ROOT'],
              ['LOCAL', 'TLD'],
              ['LOCAL', 'AUTH'],
            ].map(([a, b], i) => (
              <line
                key={i}
                x1={NODES[a].x}
                y1={NODES[a].y}
                x2={NODES[b].x}
                y2={NODES[b].y}
                stroke="#E4E4E7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            ))}

            {/* 활성 질의/응답 화살표 */}
            <line
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="#2563EB"
              strokeWidth="2.5"
            />
            <circle cx={toNode.x} cy={toNode.y} r="6" fill="#2563EB" />

            {/* 메시지 라벨 박스 */}
            <g
              transform={`translate(${(fromNode.x + toNode.x) / 2 - 105}, ${
                (fromNode.y + toNode.y) / 2 - 14
              })`}
            >
              <rect width="210" height="24" rx="2" fill="#18181B" />
              <text
                x="105"
                y="15"
                textAnchor="middle"
                className="fill-white text-[10px] font-mono"
              >
                {current.msg}
              </text>
            </g>

            {/* DNS 노드 렌더링 */}
            {Object.entries(NODES).map(([key, n]) => {
              const isEndpoint = current.from === key || current.to === key;
              return (
                <g key={key} transform={`translate(${n.x - 62}, ${n.y - 24})`}>
                  <rect
                    width="124"
                    height="48"
                    rx="2"
                    fill="#FFFFFF"
                    stroke={isEndpoint ? '#2563EB' : '#A1A1AA'}
                    strokeWidth={isEndpoint ? '2' : '1.2'}
                  />
                  <text
                    x="62"
                    y="20"
                    textAnchor="middle"
                    className="fill-neutral-900 text-[11px] font-semibold"
                  >
                    {n.label}
                  </text>
                  <text
                    x="62"
                    y="36"
                    textAnchor="middle"
                    className="fill-neutral-500 text-[9px] font-mono"
                  >
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-between gap-4">
          <p className="text-xs text-neutral-700">{current.desc}</p>
          <span className="text-xs font-mono text-neutral-500 shrink-0">
            STEP {activeIdx + 1} / {steps.length}
          </span>
        </div>
      </div>
    </div>
  );
}