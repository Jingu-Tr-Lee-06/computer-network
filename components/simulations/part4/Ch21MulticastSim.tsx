'use client';

import React, { useState } from 'react';

export default function Ch21MulticastSim() {
  const [prunedR3, setPrunedR3] = useState<boolean>(true);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 21 — Multicast Routing (RPF & Pruning Tree)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              역방향 경로 포워딩(RPF) 루프 방지 및 비가입 서브넷 가지치기(Pruning)
            </h3>
          </div>

          <button
            onClick={() => setPrunedR3((p) => !p)}
            className={`px-3 py-1.5 text-xs font-mono border ${
              prunedR3
                ? 'border-neutral-900 bg-neutral-900 text-white'
                : 'border-neutral-300 bg-neutral-50 text-neutral-800'
            }`}
          >
            {prunedR3 ? 'PRUNING (R3): ACTIVE' : 'PRUNING (R3): OFF (RPB FLOODING)'}
          </button>
        </div>

        <div className="border border-neutral-200 bg-[#FCFCFD] p-3">
          <svg viewBox="0 0 640 220" className="w-full h-auto">
            {/* Links */}
            <line x1="90" y1="110" x2="230" y2="110" stroke="#2563EB" strokeWidth="2.5" />
            <line x1="230" y1="110" x2="400" y2="55" stroke="#2563EB" strokeWidth="2.5" />
            <line
              x1="230"
              y1="110"
              x2="400"
              y2="165"
              stroke={prunedR3 ? '#DC2626' : '#2563EB'}
              strokeWidth="2"
              strokeDasharray={prunedR3 ? '5 4' : undefined}
            />
            {/* R2 <-> R3 비최단 횡단 링크 (RPF 폐기 대상) */}
            <line x1="400" y1="55" x2="400" y2="165" stroke="#D4D4D8" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="412" y="114" className="fill-red-600 text-[9px] font-mono font-bold">
              RPF DROP (Non-Shortest Interface)
            </text>

            {/* Nodes */}
            <g transform="translate(30, 88)">
              <rect width="75" height="44" fill="#18181B" />
              <text x="37" y="26" textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">Source S</text>
            </g>

            <g transform="translate(195, 88)">
              <rect width="75" height="44" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
              <text x="37" y="26" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">R1</text>
            </g>

            <g transform="translate(362, 33)">
              <rect width="75" height="44" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
              <text x="37" y="26" textAnchor="middle" className="fill-blue-900 text-xs font-mono font-bold">R2</text>
            </g>

            <g transform="translate(362, 143)">
              <rect width="75" height="44" fill="#FFFFFF" stroke={prunedR3 ? '#DC2626' : '#2563EB'} strokeWidth="1.5" />
              <text x="37" y="26" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">R3</text>
            </g>

            {/* Destinations */}
            <line x1="437" y1="55" x2="520" y2="55" stroke="#059669" strokeWidth="2.5" />
            <rect x="520" y="37" width="95" height="36" fill="#ECFDF5" stroke="#059669" />
            <text x="567" y="59" textAnchor="middle" className="fill-emerald-900 text-[10px] font-mono font-bold">
              Group G Members
            </text>

            <rect x="520" y="147" width="95" height="36" fill="#F4F4F5" stroke="#A1A1AA" />
            <text x="567" y="169" textAnchor="middle" className="fill-neutral-500 text-[10px] font-mono">
              No Members (Pruned)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}