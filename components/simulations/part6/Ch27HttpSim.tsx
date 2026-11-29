'use client';

import React, { useState } from 'react';

export default function Ch27HttpSim() {
  const [objects, setObjects] = useState<number>(3);
  const [mode, setMode] = useState<'NON_PERSISTENT' | 'PERSISTENT' | 'PIPELINED'>('NON_PERSISTENT');

  const nonPersistentRtt = 2 * (1 + objects);
  const persistentRtt = 2 + objects;
  const pipelinedRtt = 3; // 1 TCP Handshake + 1 HTML RTT + 1 Pipelined Batch RTT

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 27 — HTTP Connection Models (Non-Persistent vs. Persistent)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              웹 페이지(HTML + {objects}개 이미지 객체) 전송 소요 RTT 비교
            </h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-neutral-500">EMBEDDED OBJECTS:</span>
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setObjects(n)}
                className={`w-6 h-6 border ${
                  objects === n
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-xs">
          {[
            { id: 'NON_PERSISTENT', label: `Non-Persistent (${nonPersistentRtt} RTT)` },
            { id: 'PERSISTENT', label: `Persistent Sequential (${persistentRtt} RTT)` },
            { id: 'PIPELINED', label: `Persistent Pipelined (${pipelinedRtt} RTT)` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id as typeof mode)}
              className={`px-3 py-1.5 border transition-colors ${
                mode === tab.id
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox="0 0 480 230" className="w-full h-auto">
              <text x="80" y="16" textAnchor="middle" className="fill-neutral-900 text-[11px] font-mono font-bold">
                CLIENT
              </text>
              <line x1="80" y1="22" x2="80" y2="218" stroke="#71717A" strokeWidth="1.4" />

              <text x="380" y="16" textAnchor="middle" className="fill-neutral-900 text-[11px] font-mono font-bold">
                HTTP SERVER
              </text>
              <line x1="380" y1="22" x2="380" y2="218" stroke="#71717A" strokeWidth="1.4" />

              {mode === 'NON_PERSISTENT' &&
                Array.from({ length: 1 + objects }, (_, idx) => {
                  const baseY = 28 + idx * (185 / (1 + objects));
                  const stepH = 150 / (1 + objects);
                  return (
                    <g key={idx}>
                      {/* TCP Handshake */}
                      <line
                        x1="80"
                        y1={baseY}
                        x2="380"
                        y2={baseY + stepH * 0.4}
                        stroke="#A1A1AA"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                      />
                      <text x="230" y={baseY + 8} textAnchor="middle" className="fill-neutral-500 text-[9px] font-mono">
                        TCP SYN/ACK (1 RTT)
                      </text>
                      {/* HTTP GET / Response */}
                      <line
                        x1="80"
                        y1={baseY + stepH * 0.45}
                        x2="380"
                        y2={baseY + stepH * 0.9}
                        stroke="#2563EB"
                        strokeWidth="2"
                      />
                      <text x="230" y={baseY + stepH * 0.85} textAnchor="middle" className="fill-blue-700 text-[9px] font-mono font-semibold">
                        {idx === 0 ? 'GET index.html (1 RTT)' : `GET img_${idx}.png (1 RTT)`}
                      </text>
                    </g>
                  );
                })}

              {mode === 'PERSISTENT' && (
                <g>
                  <line x1="80" y1="32" x2="380" y2="54" stroke="#18181B" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x="230" y="40" textAnchor="middle" className="fill-neutral-700 text-[10px] font-mono">
                    Single TCP Handshake (1 RTT)
                  </text>

                  {Array.from({ length: 1 + objects }, (_, idx) => {
                    const y = 66 + idx * 30;
                    return (
                      <g key={idx}>
                        <line x1="80" y1={y} x2="380" y2={y + 20} stroke="#2563EB" strokeWidth="2" />
                        <text x="230" y={y + 8} textAnchor="middle" className="fill-blue-700 text-[10px] font-mono font-semibold">
                          {idx === 0 ? 'GET index.html (1 RTT)' : `GET img_${idx}.png (1 RTT)`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {mode === 'PIPELINED' && (
                <g>
                  <line x1="80" y1="35" x2="380" y2="65" stroke="#18181B" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x="230" y="46" textAnchor="middle" className="fill-neutral-700 text-[10px] font-mono">
                    1. Single TCP Handshake (1 RTT)
                  </text>

                  <line x1="80" y1="80" x2="380" y2="110" stroke="#2563EB" strokeWidth="2.2" />
                  <text x="230" y="90" textAnchor="middle" className="fill-blue-700 text-[10px] font-mono font-semibold">
                    2. GET index.html (1 RTT)
                  </text>

                  <line x1="80" y1="130" x2="380" y2="175" stroke="#059669" strokeWidth="3" />
                  <text x="230" y="148" textAnchor="middle" className="fill-emerald-700 text-[10px] font-mono font-bold">
                    3. Pipelined Batch: GET img_1..{objects} (1 RTT)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-3 font-mono text-xs">
            <div className="border border-neutral-200 p-3">
              <div className="text-[10px] text-neutral-400">NON-PERSISTENT (HTTP/1.0)</div>
              <div className="text-base font-bold text-neutral-900 mt-0.5">
                2 × (1 + {objects}) = {nonPersistentRtt} RTT
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">객체마다 TCP 연결/해제 반복</div>
            </div>

            <div className="border border-blue-200 bg-blue-50/40 p-3">
              <div className="text-[10px] text-blue-700">PERSISTENT (HTTP/1.1)</div>
              <div className="text-base font-bold text-neutral-900 mt-0.5">
                2 + {objects} = {persistentRtt} RTT
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">초기 1회 TCP 연결 후 순차 요청</div>
            </div>

            <div className="border border-emerald-200 bg-emerald-50/40 p-3">
              <div className="text-[10px] text-emerald-700">PIPELINED PERSISTENT</div>
              <div className="text-base font-bold text-neutral-900 mt-0.5">
                {pipelinedRtt} RTT (Constant)
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">응답 대기 없이 연속 파이프라인 요청</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}