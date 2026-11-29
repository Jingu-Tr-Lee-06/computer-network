'use client';

import React, { useState, useEffect } from 'react';

interface Props {
  step: number;
  isPlaying: boolean;
}

export default function Ch03FourierSim({ step, isPlaying }: Props) {
  const [harmonics, setHarmonics] = useState<number>(3);
  const [freq, setFreq] = useState<number>(1); // 기본 주파수 배율

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setHarmonics((h) => (h >= 15 ? 1 : h + 2));
    }, 1100);
    return () => clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    if (step > 0) {
      const oddValues = [1, 3, 5, 7, 9, 11, 13, 15];
      setHarmonics(oddValues[step % oddValues.length]);
    }
  }, [step]);

  // 시간 영역 파형 좌표 계산 (0 ~ 2π 구간)
  const width = 460;
  const height = 200;
  const midY = height / 2;
  const amp = 68;
  const samples = 240;

  const idealSquarePoints: string[] = [];
  const compositePoints: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * 2 * Math.PI * freq;
    const x = 20 + (i / samples) * (width - 40);

    // 이상적 구형파
    const sqVal = Math.sin(t) >= 0 ? 1 : -1;
    idealSquarePoints.push(`${x},${midY - sqVal * amp}`);

    // 푸리에 급수 합: (4/π) * Σ (1/n) * sin(n*t) for odd n
    let sum = 0;
    for (let n = 1; n <= harmonics; n += 2) {
      sum += (1 / n) * Math.sin(n * t);
    }
    const y = midY - (4 / Math.PI) * sum * amp;
    compositePoints.push(`${x},${y}`);
  }

  const oddList = [1, 3, 5, 7, 9, 11, 13, 15];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 3.21 — Composite Signal & Bandwidth Harmonics
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              푸리에 고조파(Odd Harmonics) 합성을 통한 디지털 신호 복원
            </h3>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-neutral-500">MAX HARMONIC:</span>
            <select
              value={harmonics}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setHarmonics(Number(e.target.value))}
              className="px-2.5 py-1 border border-neutral-300 bg-neutral-50 text-neutral-900 focus:outline-none focus:border-neutral-900"
            >
              {oddList.map((n) => (
                <option key={n} value={n}>
                  {n === 1 ? '1st (f only)' : `Up to ${n}f`}
                </option>
              ))}
            </select>

            <span className="text-neutral-500 ml-2">CYCLES:</span>
            {[1, 2].map((f) => (
              <button
                key={f}
                onClick={() => setFreq(f)}
                className={`w-6 h-6 border ${
                  freq === f
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 시간 영역 파형 비교 (Time Domain) */}
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-1">
              <span>TIME DOMAIN (Composite Waveform)</span>
              <span className="text-blue-600">BLUE: Synthesized · DASHED: Ideal Digital</span>
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              <line x1="20" y1={midY} x2={width - 20} y2={midY} stroke="#A1A1AA" strokeWidth="1" />
              {/* 이상적 디지털 구형파 */}
              <polyline
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                points={idealSquarePoints.join(' ')}
              />
              {/* 합성된 아날로그 고조파 파형 */}
              <polyline
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.2"
                points={compositePoints.join(' ')}
              />
            </svg>
          </div>

          {/* 우측: 주파수 영역 스펙트럼 (Frequency Domain) */}
          <div className="lg:col-span-4 border border-neutral-200 bg-[#FCFCFD] p-3 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-neutral-500">
              FREQUENCY DOMAIN (Amplitude = 1/n)
            </div>
            <svg viewBox="0 0 240 165" className="w-full h-auto my-auto">
              <line x1="20" y1="140" x2="225" y2="140" stroke="#71717A" strokeWidth="1.2" />
              {oddList.map((n, idx) => {
                const x = 32 + idx * 24;
                const barH = (1 / n) * 105;
                const active = n <= harmonics;
                return (
                  <g key={n}>
                    <line
                      x1={x}
                      y1="140"
                      x2={x}
                      y2={140 - barH}
                      stroke={active ? '#18181B' : '#E4E4E7'}
                      strokeWidth="4"
                    />
                    <circle
                      cx={x}
                      cy={140 - barH}
                      r="3"
                      fill={active ? '#2563EB' : '#D4D4D8'}
                    />
                    <text
                      x={x}
                      y="154"
                      textAnchor="middle"
                      className={`text-[9px] font-mono ${
                        active ? 'fill-neutral-900 font-semibold' : 'fill-neutral-400'
                      }`}
                    >
                      {n}f
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="text-[11px] font-mono text-neutral-600 border-t border-neutral-200 pt-2">
              필요 대역폭 B = {harmonics}f − f = {harmonics === 1 ? '0 (단일 주파수)' : `${harmonics - 1}f`}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-neutral-600">
          디지털 신호는 무한한 대역폭을 갖는 복합 아날로그 신호입니다. 전송 매체의 대역폭이 넓어 더 높은 홀수 고조파(3f, 5f, 7f...)를 통과시킬수록 수신 파형이 원래의 구형파에 가까워집니다.
        </p>
      </div>
    </div>
  );
}