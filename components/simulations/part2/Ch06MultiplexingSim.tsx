'use client';

import React, { useState } from 'react';

type MuxMode = 'TDM' | 'FDM' | 'CDMA';

export default function Ch06MultiplexingSim() {
  const [mode, setMode] = useState<MuxMode>('TDM');
  const [cdmaData, setCdmaData] = useState<[number, number, number, number]>([1, -1, 0, 1]); // +1(bit 1), -1(bit 0), 0(silent)

  // Walsh 직교 코드 (4-chip)
  const chips = [
    [1, 1, 1, 1],
    [1, -1, 1, -1],
    [1, 1, -1, -1],
    [1, -1, -1, 1],
  ];

  // 합성 채널 벡터 S = Σ d_i * c_i
  const compositeChannel = [0, 1, 2, 3].map((idx) =>
    cdmaData.reduce((acc, d, stationIdx) => acc + d * chips[stationIdx][idx], 0)
  );

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 06 — Multiplexing & Spread Spectrum
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              대역폭 공유 및 다중화 ({mode}) 인터랙티브 실험실
            </h3>
          </div>

          <div className="flex gap-1.5">
            {(['TDM', 'FDM', 'CDMA'] as MuxMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 text-xs font-mono border ${
                  mode === m
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {mode === 'TDM' && (
          <div className="space-y-4">
            <p className="text-xs text-neutral-600">
              <strong>동기식 시분할 다중화(Synchronous TDM):</strong> 각 입력 라인에 고정된 타임슬롯이 할당되므로, 데이터가 없는 라인(B의 2번째 슬롯)도 프레임 내 빈 슬롯을 차지합니다.
            </p>
            <svg viewBox="0 0 760 190" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD] p-2">
              {/* 3개 입력 소스 */}
              {[
                { label: 'Input A', items: ['A2', 'A1'], y: 35, color: '#2563EB' },
                { label: 'Input B', items: ['--', 'B1'], y: 95, color: '#18181B' },
                { label: 'Input C', items: ['C2', 'C1'], y: 155, color: '#059669' },
              ].map((row, idx) => (
                <g key={idx}>
                  <text x="15" y={row.y + 4} className="fill-neutral-800 text-xs font-mono font-semibold">
                    {row.label}
                  </text>
                  <rect x="85" y={row.y - 12} width="36" height="22" fill="#FFFFFF" stroke="#A1A1AA" />
                  <text x="103" y={row.y + 3} textAnchor="middle" className="fill-neutral-800 text-[11px] font-mono">
                    {row.items[0]}
                  </text>
                  <rect x="125" y={row.y - 12} width="36" height="22" fill="#FFFFFF" stroke="#A1A1AA" />
                  <text x="143" y={row.y + 3} textAnchor="middle" className="fill-neutral-800 text-[11px] font-mono">
                    {row.items[1]}
                  </text>
                  <line x1="168" y1={row.y} x2="225" y2="95" stroke="#A1A1AA" />
                </g>
              ))}

              {/* MUX 박스 */}
              <polygon points="225,45 275,65 275,125 225,145" fill="#18181B" />
              <text x="250" y="99" textAnchor="middle" className="fill-white text-xs font-mono font-bold">
                MUX
              </text>

              {/* 다중화 프레임 출력 */}
              <line x1="275" y1="95" x2="310" y2="95" stroke="#18181B" strokeWidth="1.5" />
              <g transform="translate(310, 72)">
                <text x="0" y="-8" className="fill-neutral-500 text-[10px] font-mono">
                  FRAME 2 (3 Slots)
                </text>
                {['C2', '--', 'A2'].map((slot, i) => (
                  <g key={i} transform={`translate(${i * 55}, 0)`}>
                    <rect
                      width="55"
                      height="44"
                      fill={slot === '--' ? '#F4F4F5' : '#FFFFFF'}
                      stroke="#18181B"
                      strokeWidth="1.2"
                    />
                    <text
                      x="27.5"
                      y="26"
                      textAnchor="middle"
                      className={`text-xs font-mono font-bold ${
                        slot === '--' ? 'fill-neutral-400' : 'fill-blue-600'
                      }`}
                    >
                      {slot}
                    </text>
                  </g>
                ))}
              </g>

              <g transform="translate(505, 72)">
                <text x="0" y="-8" className="fill-neutral-500 text-[10px] font-mono">
                  FRAME 1 (3 Slots)
                </text>
                {['C1', 'B1', 'A1'].map((slot, i) => (
                  <g key={i} transform={`translate(${i * 55}, 0)`}>
                    <rect width="55" height="44" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.2" />
                    <text x="27.5" y="26" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">
                      {slot}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        )}

        {mode === 'FDM' && (
          <div className="space-y-4">
            <p className="text-xs text-neutral-600">
              <strong>주파수 분할 다중화(FDM):</strong> 각 음성/데이터 채널을 서로 다른 반송파 주파수(f1, f2, f3)로 변조한 뒤, 간섭 방지를 위한 보호 대역(Guard Band)을 두고 단일 광대역 링크로 동시 전송합니다.
            </p>
            <svg viewBox="0 0 700 180" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD] p-3">
              <line x1="60" y1="145" x2="650" y2="145" stroke="#18181B" strokeWidth="1.5" />
              <text x="650" y="162" textAnchor="end" className="fill-neutral-600 text-[11px] font-mono">
                Frequency (Hz) →
              </text>
              {[
                { label: 'Channel 1 (f1)', x: 110, color: '#2563EB' },
                { label: 'Channel 2 (f2)', x: 290, color: '#18181B' },
                { label: 'Channel 3 (f3)', x: 470, color: '#059669' },
              ].map((ch, idx) => (
                <g key={idx}>
                  <path
                    d={`M ${ch.x} 145 Q ${ch.x + 65} 35 ${ch.x + 130} 145`}
                    fill={ch.color}
                    fillOpacity="0.12"
                    stroke={ch.color}
                    strokeWidth="2"
                  />
                  <text
                    x={ch.x + 65}
                    y="75"
                    textAnchor="middle"
                    className="fill-neutral-900 text-xs font-mono font-semibold"
                  >
                    {ch.label}
                  </text>
                  {idx < 2 && (
                    <text
                      x={ch.x + 155}
                      y="135"
                      textAnchor="middle"
                      className="fill-red-500 text-[9px] font-mono"
                    >
                      Guard Band
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>
        )}

        {mode === 'CDMA' && (
          <div className="space-y-4">
            <p className="text-xs text-neutral-600">
              <strong>CDMA 직교 칩 시퀀스(Orthogonal Chip Sequence):</strong> 4개 지국의 전송 비트(+1: 비트 1, -1: 비트 0, 0: 침묵)를 클릭해 바꾸면 합성 신호 S와 수신측 내적 복원 결과를 실시간으로 검증합니다.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="border border-neutral-200 p-3 space-y-2">
                <div className="text-[10px] text-neutral-400">1. STATION DATA & WALSH CHIPS</div>
                {chips.map((chip, idx) => {
                  const val = cdmaData[idx];
                  const nextVal = val === 1 ? -1 : val === -1 ? 0 : 1;
                  return (
                    <div key={idx} className="flex items-center justify-between border-b border-neutral-100 pb-1.5">
                      <span>
                        Station {idx + 1} <span className="text-neutral-400">[{chip.join(', ')}]</span>
                      </span>
                      <button
                        onClick={() => {
                          const copy = [...cdmaData] as [number, number, number, number];
                          copy[idx] = nextVal;
                          setCdmaData(copy);
                        }}
                        className={`px-2.5 py-0.5 border font-semibold ${
                          val === 1
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : val === -1
                            ? 'border-neutral-900 bg-neutral-900 text-white'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-400'
                        }`}
                      >
                        d{idx + 1} = {val === 1 ? '+1 (Bit 1)' : val === -1 ? '-1 (Bit 0)' : '0 (Silent)'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="border border-neutral-200 p-3 flex flex-col justify-between bg-[#FCFCFD]">
                <div>
                  <div className="text-[10px] text-neutral-400 mb-1">2. COMPOSITE CHANNEL VECTOR (S)</div>
                  <div className="p-2 bg-neutral-900 text-emerald-400 text-center font-bold tracking-wider">
                    S = [{compositeChannel.join(', ')}]
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <div className="text-[10px] text-neutral-400">3. RECEIVER INNER PRODUCT (S · c_i / 4)</div>
                  {chips.map((chip, idx) => {
                    const dot = compositeChannel.reduce((s, v, k) => s + v * chip[k], 0) / 4;
                    return (
                      <div key={idx} className="flex justify-between text-[11px]">
                        <span>Recovered d{idx + 1}:</span>
                        <span className="font-bold text-blue-600">
                          {dot === 1 ? '+1 → Bit 1' : dot === -1 ? '-1 → Bit 0' : '0 → Silent'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}