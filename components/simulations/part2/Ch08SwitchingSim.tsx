'use client';

import React, { useState } from 'react';

export default function Ch08SwitchingSim() {
  const [packets, setPackets] = useState<number>(3);

  // 각 구간 지연 시간 단위 (T)
  const setupDelay = 2;
  const packetTx = 1;
  const hops = 3; // A -> S1 -> S2 -> B (3링크)

  const circuitTotalTime = setupDelay + packets * packetTx + 1; // Setup + 연속전송 + Teardown
  const packetTotalTime = packets * packetTx + (hops - 1) * packetTx; // 파이프라이닝 전송

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 8.7 & 8.13 — Circuit Switching vs. Packet Switching Delay
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              교환 방식별 종단간 전송 지연(End-to-End Delay) 타임라인 비교
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-neutral-500">DATA UNITS:</span>
            {[2, 3, 4, 5].map((p) => (
              <button
                key={p}
                onClick={() => setPackets(p)}
                className={`w-6 h-6 border ${
                  packets === p
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 좌측: 회선 교환 (Circuit-Switched) */}
          <div className="border border-neutral-200 bg-[#FCFCFD] p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono font-bold text-neutral-900">
                1. CIRCUIT-SWITCHED NETWORK
              </span>
              <span className="px-2 py-0.5 text-[11px] font-mono bg-neutral-200 text-neutral-800">
                Total: {circuitTotalTime}T
              </span>
            </div>

            <svg viewBox="0 0 340 210" className="w-full h-auto">
              {['Host A', 'Switch 1', 'Switch 2', 'Host B'].map((name, i) => {
                const x = 40 + i * 86;
                return (
                  <g key={name}>
                    <text x={x} y="15" textAnchor="middle" className="fill-neutral-800 text-[10px] font-mono font-semibold">
                      {name}
                    </text>
                    <line x1={x} y1="22" x2={x} y2="195" stroke="#A1A1AA" strokeWidth="1.2" />
                  </g>
                );
              })}

              {/* Setup Phase */}
              <line x1="40" y1="30" x2="298" y2="55" stroke="#DC2626" strokeWidth="1.5" />
              <line x1="298" y1="55" x2="40" y2="80" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="170" y="38" textAnchor="middle" className="fill-red-600 text-[9px] font-mono">
                Setup Request / ACK (2T)
              </text>

              {/* Continuous Data Transfer */}
              <polygon
                points={`40,85 298,100 298,${100 + packets * 13} 40,${85 + packets * 13}`}
                fill="#2563EB"
                fillOpacity="0.2"
                stroke="#2563EB"
                strokeWidth="1.2"
              />
              <text x="170" y={98 + packets * 6} textAnchor="middle" className="fill-blue-900 text-[10px] font-mono font-semibold">
                Dedicated Channel ({packets}T)
              </text>

              {/* Teardown */}
              <line
                x1="40"
                y1={92 + packets * 13}
                x2="298"
                y2={112 + packets * 13}
                stroke="#52525B"
                strokeWidth="1.5"
              />
              <text x="170" y={122 + packets * 13} textAnchor="middle" className="fill-neutral-600 text-[9px] font-mono">
                Teardown (1T)
              </text>
            </svg>
          </div>

          {/* 우측: 데이터그램 패킷 교환 (Packet-Switched) */}
          <div className="border border-neutral-200 bg-[#FCFCFD] p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono font-bold text-neutral-900">
                2. PACKET-SWITCHED (DATAGRAM)
              </span>
              <span className="px-2 py-0.5 text-[11px] font-mono bg-blue-600 text-white">
                Total: {packetTotalTime}T
              </span>
            </div>

            <svg viewBox="0 0 340 210" className="w-full h-auto">
              {['Host A', 'Switch 1', 'Switch 2', 'Host B'].map((name, i) => {
                const x = 40 + i * 86;
                return (
                  <g key={name}>
                    <text x={x} y="15" textAnchor="middle" className="fill-neutral-800 text-[10px] font-mono font-semibold">
                      {name}
                    </text>
                    <line x1={x} y1="22" x2={x} y2="195" stroke="#A1A1AA" strokeWidth="1.2" />
                  </g>
                );
              })}

              {/* Setup 없음 표시 */}
              <text x="170" y="34" textAnchor="middle" className="fill-emerald-600 text-[9px] font-mono font-semibold">
                No Setup / Teardown (Store & Forward Pipelining)
              </text>

              {/* 패킷 파이프라이닝 */}
              {Array.from({ length: packets }, (_, pIdx) => {
                const baseY = 46 + pIdx * 22;
                return (
                  <g key={pIdx}>
                    <line x1="40" y1={baseY} x2="126" y2={baseY + 18} stroke="#2563EB" strokeWidth="2.5" />
                    <line x1="126" y1={baseY + 18} x2="212" y2={baseY + 36} stroke="#18181B" strokeWidth="2.5" />
                    <line x1="212" y1={baseY + 36} x2="298" y2={baseY + 54} stroke="#059669" strokeWidth="2.5" />
                    <text x="28" y={baseY + 4} textAnchor="end" className="fill-neutral-700 text-[9px] font-mono">
                      P{pIdx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}