'use client';

import React, { useState } from 'react';

type ModType = 'ASK' | 'FSK' | 'PSK' | 'QAM16';

export default function Ch05ModulationSim() {
  const [mod, setMod] = useState<ModType>('PSK');
  const [bits, setBits] = useState('10110010');

  const cleanBits = bits.replace(/[^01]/g, '').padEnd(8, '0').slice(0, 8);
  const width = 460;
  const height = 180;
  const midY = height / 2;
  const slotW = (width - 40) / 8;

  // 반송파 변조 파형 생성
  const buildCarrierPoints = () => {
    const pts: string[] = [];
    const totalSamples = 320;
    for (let i = 0; i <= totalSamples; i++) {
      const ratio = i / totalSamples;
      const bitIdx = Math.min(7, Math.floor(ratio * 8));
      const bit = cleanBits[bitIdx];
      const localT = (ratio * 8 - bitIdx) * 2 * Math.PI;
      const x = 20 + ratio * (width - 40);

      let y = midY;
      if (mod === 'ASK') {
        const amp = bit === '1' ? 58 : 12;
        y = midY - amp * Math.sin(2 * localT);
      } else if (mod === 'FSK') {
        const freqMult = bit === '1' ? 3 : 1;
        y = midY - 52 * Math.sin(freqMult * localT);
      } else if (mod === 'PSK') {
        const phase = bit === '1' ? 0 : Math.PI;
        y = midY - 52 * Math.sin(2 * localT + phase);
      } else if (mod === 'QAM16') {
        // 4비트씩 묶어 2심볼(16-QAM) 표현
        const symIdx = bitIdx < 4 ? 0 : 1;
        const nibble = parseInt(cleanBits.slice(symIdx * 4, symIdx * 4 + 4), 2);
        const iVal = ((nibble >> 2) - 1.5) / 1.5;
        const qVal = ((nibble & 3) - 1.5) / 1.5;
        const symT = ((ratio * 2 - symIdx) * 2 * Math.PI) * 3;
        y = midY - 38 * (iVal * Math.cos(symT) + qVal * Math.sin(symT));
      }
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  };

  // 성좌도 포인트 정의
  const constellationPoints =
    mod === 'ASK'
      ? [{ x: 0, y: 0, label: '0' }, { x: 1, y: 0, label: '1' }]
      : mod === 'PSK'
      ? [{ x: -1, y: 0, label: '0 (180°)' }, { x: 1, y: 0, label: '1 (0°)' }]
      : mod === 'FSK'
      ? [{ x: 0, y: 1, label: 'f1 (0)' }, { x: 1, y: 0, label: 'f2 (1)' }]
      : [-1, -0.33, 0.33, 1].flatMap((ix) =>
          [-1, -0.33, 0.33, 1].map((qy) => ({ x: ix, y: qy, label: '' }))
        );

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 5.2 ~ 5.14 — Digital-to-Analog Modulation & Constellation
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              반송파 변조 ({mod}) 파형 및 성좌도(Constellation) 분석
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neutral-500">8-BIT DATA:</span>
            <input
              type="text"
              value={bits}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setBits(e.target.value.replace(/[^01]/g, '').slice(0, 8))}
              className="px-2.5 py-1 text-xs font-mono tracking-widest border border-neutral-300 bg-neutral-50 w-28 select-text focus:outline-none focus:border-neutral-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {(['ASK', 'FSK', 'PSK', 'QAM16'] as ModType[]).map((m) => (
            <button
              key={m}
              onClick={() => setMod(m)}
              className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                mod === m
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {m === 'QAM16' ? '16-QAM (4 bits/baud)' : `${m} (1 bit/baud)`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 변조된 아날로그 반송파 */}
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <div className="text-[10px] font-mono text-neutral-500 mb-1">
              MODULATED CARRIER SIGNAL
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              <line x1="20" y1={midY} x2={width - 20} y2={midY} stroke="#A1A1AA" strokeWidth="1" />
              {cleanBits.split('').map((b, idx) => {
                const x = 20 + idx * slotW;
                return (
                  <g key={idx}>
                    <line x1={x} y1="18" x2={x} y2="165" stroke="#E4E4E7" />
                    <text
                      x={x + slotW / 2}
                      y="14"
                      textAnchor="middle"
                      className="fill-neutral-900 text-[11px] font-mono font-semibold"
                    >
                      {b}
                    </text>
                  </g>
                );
              })}
              <polyline fill="none" stroke="#2563EB" strokeWidth="2" points={buildCarrierPoints()} />
            </svg>
          </div>

          {/* 우측: I-Q 성좌도 */}
          <div className="lg:col-span-4 border border-neutral-200 bg-[#FCFCFD] p-3 flex flex-col items-center justify-between">
            <div className="w-full text-left text-[10px] font-mono text-neutral-500">
              CONSTELLATION DIAGRAM (I / Q)
            </div>
            <svg viewBox="0 0 180 180" className="w-40 h-40">
              <line x1="15" y1="90" x2="165" y2="90" stroke="#A1A1AA" strokeWidth="1" />
              <line x1="90" y1="15" x2="90" y2="165" stroke="#A1A1AA" strokeWidth="1" />
              <text x="160" y="84" textAnchor="end" className="fill-neutral-400 text-[9px] font-mono">I</text>
              <text x="96" y="22" className="fill-neutral-400 text-[9px] font-mono">Q</text>

              {constellationPoints.map((pt, i) => (
                <g key={i} transform={`translate(${90 + pt.x * 52}, ${90 - pt.y * 52})`}>
                  <circle r="4.5" fill="#2563EB" />
                  {pt.label && (
                    <text y="-8" textAnchor="middle" className="fill-neutral-700 text-[9px] font-mono">
                      {pt.label}
                    </text>
                  )}
                </g>
              ))}
            </svg>
            <div className="w-full text-[11px] font-mono text-neutral-600 border-t border-neutral-200 pt-2">
              {mod === 'QAM16' ? 'r = 4 bits/symbol (16 States)' : 'r = 1 bit/symbol (2 States)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}