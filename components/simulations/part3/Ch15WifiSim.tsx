'use client';

import React, { useState } from 'react';

export default function Ch15WifiSim() {
  const [useRtsCts, setUseRtsCts] = useState<boolean>(true);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 15 — IEEE 802.11 Wireless LAN (CSMA/CA & Hidden Station Problem)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              무선 LAN CSMA/CA 매체 접근 및 RTS/CTS NAV 예약 메커니즘
            </h3>
          </div>

          <button
            onClick={() => setUseRtsCts((v) => !v)}
            className={`px-3 py-1.5 text-xs font-mono border ${
              useRtsCts
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-neutral-300 bg-neutral-50 text-neutral-800'
            }`}
          >
            {useRtsCts ? 'RTS/CTS HANDSHAKE: ON' : 'RTS/CTS HANDSHAKE: OFF (COLLISION RISK)'}
          </button>
        </div>

        {/* 타임라인 다이어그램 (Sender A, AP, Hidden Station B) */}
        <div className="border border-neutral-200 bg-[#FCFCFD] p-4">
          <svg viewBox="0 0 760 210" className="w-full h-auto">
            {[
              { name: 'Station A (Sender)', y: 45 },
              { name: 'Access Point (AP)', y: 110 },
              { name: 'Station B (Hidden)', y: 175 },
            ].map((row) => (
              <g key={row.name}>
                <text x="125" y={row.y + 4} textAnchor="end" className="fill-neutral-900 text-[11px] font-mono font-semibold">
                  {row.name}
                </text>
                <line x1="135" y1={row.y} x2="735" y2={row.y} stroke="#A1A1AA" strokeWidth="1.2" />
              </g>
            ))}

            {useRtsCts ? (
              <>
                {/* DIFS + Contention */}
                <rect x="145" y="33" width="45" height="22" fill="#F4F4F5" stroke="#71717A" />
                <text x="167" y="47" textAnchor="middle" className="fill-neutral-700 text-[9px] font-mono">DIFS</text>

                {/* RTS (A -> AP) */}
                <rect x="195" y="33" width="55" height="22" fill="#18181B" />
                <text x="222" y="47" textAnchor="middle" className="fill-white text-[10px] font-mono">RTS</text>
                <line x1="222" y1="55" x2="245" y2="98" stroke="#18181B" strokeWidth="1.4" />

                {/* SIFS + CTS (AP -> A & B) */}
                <rect x="265" y="98" width="55" height="22" fill="#2563EB" />
                <text x="292" y="112" textAnchor="middle" className="fill-white text-[10px] font-mono">CTS</text>
                <line x1="292" y1="98" x2="315" y2="55" stroke="#2563EB" strokeWidth="1.4" />
                <line x1="292" y1="120" x2="315" y2="163" stroke="#2563EB" strokeWidth="1.4" />

                {/* Station B NAV 대기 구간 */}
                <rect x="315" y="163" width="395" height="22" fill="#FEF3C7" stroke="#D97706" />
                <text x="512" y="177" textAnchor="middle" className="fill-amber-900 text-[10px] font-mono font-bold">
                  NAV (Network Allocation Vector) — Station B 전송 연기 (충돌 방지)
                </text>

                {/* DATA (A -> AP) */}
                <rect x="340" y="33" width="240" height="22" fill="#059669" />
                <text x="460" y="47" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">
                  DATA FRAME (SIFS 간격 후 안전 전송)
                </text>

                {/* ACK (AP -> A) */}
                <rect x="615" y="98" width="55" height="22" fill="#18181B" />
                <text x="642" y="112" textAnchor="middle" className="fill-white text-[10px] font-mono">ACK</text>
              </>
            ) : (
              <>
                <rect x="180" y="33" width="220" height="22" fill="#2563EB" />
                <text x="290" y="47" textAnchor="middle" className="fill-white text-[10px] font-mono">Station A: DATA</text>

                <rect x="260" y="163" width="220" height="22" fill="#DC2626" />
                <text x="370" y="177" textAnchor="middle" className="fill-white text-[10px] font-mono">Station B: DATA (A 신호 감지 못함)</text>

                <rect x="260" y="96" width="140" height="28" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
                <text x="330" y="114" textAnchor="middle" className="fill-red-600 text-[10px] font-mono font-bold">
                  COLLISION AT AP ×
                </text>
              </>
            )}
          </svg>
        </div>

        <p className="text-xs text-neutral-600">
          전파 감쇠로 인해 Station A와 Station B가 서로의 신호를 감지하지 못하는 <strong>숨겨진 터미널(Hidden Station)</strong> 상황에서, AP가 브로드캐스트하는 <strong>CTS 프레임</strong>을 수신한 Station B는 NAV 타이머 동안 전송을 유보하여 AP에서의 프레임 충돌을 방지합니다.
        </p>
      </div>
    </div>
  );
}