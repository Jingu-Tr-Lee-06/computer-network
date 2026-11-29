'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function FourierLab({ step, isPlaying }: TopicLabProps) {
  const [harmonics, setHarmonics] = useState<number>(3);
  const [cycles, setCycles] = useState<number>(1);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setHarmonics((h) => (h >= 15 ? 1 : h + 2));
    }, 1000);
    return () => clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    if (step > 0) {
      const odds = [1, 3, 5, 7, 9, 11, 13, 15];
      setHarmonics(odds[step % odds.length]);
    }
  }, [step]);

  const width = 460;
  const height = 185;
  const midY = height / 2;
  const amp = 62;
  const samples = 220;

  const idealPts: string[] = [];
  const synthPts: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * 2 * Math.PI * cycles;
    const x = 20 + (i / samples) * (width - 40);
    const sq = Math.sin(t) >= 0 ? 1 : -1;
    idealPts.push(`${x},${midY - sq * amp}`);

    let sum = 0;
    for (let n = 1; n <= harmonics; n += 2) {
      sum += (1 / n) * Math.sin(n * t);
    }
    synthPts.push(`${x},${midY - (4 / Math.PI) * sum * amp}`);
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 3.2.4] FOURIER COMPOSITE SIGNAL & BANDWIDTH SYNTHESIZER
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500">HARMONICS:</span>
          <select
            value={harmonics}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setHarmonics(Number(e.target.value))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50"
          >
            {[1, 3, 5, 7, 9, 11, 13, 15].map((n) => (
              <option key={n} value={n}>
                {n === 1 ? '1st (f)' : `1f ~ ${n}f`}
              </option>
            ))}
          </select>
          {[1, 2].map((c) => (
            <button
              key={c}
              onClick={() => setCycles(c)}
              className={`px-2 py-1 border ${
                cycles === c ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              {c} 주기
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
        <line x1="20" y1={midY} x2={width - 20} y2={midY} stroke="#A1A1AA" />
        <polyline fill="none" stroke="#D4D4D8" strokeWidth="1.5" strokeDasharray="4 3" points={idealPts.join(' ')} />
        <polyline fill="none" stroke="#2563EB" strokeWidth="2.2" points={synthPts.join(' ')} />
      </svg>

      <div className="text-xs font-mono text-neutral-600 flex justify-between">
        <span>합성된 홀수 고조파 개수: {(harmonics + 1) / 2}개</span>
        <span className="text-blue-600 font-bold">
          점유 대역폭 B = {harmonics}f − f = {harmonics - 1}f Hz
        </span>
      </div>
    </div>
  );
}

export const s3_1: SectionModule = {
  id: '3.1',
  sectionNum: '3.1 ~ 3.3',
  title: '아날로그·디지털 신호, 복합 신호 및 비트율',
  lead: '물리층의 핵심 임무는 데이터를 전자기 신호(Electromagnetic Signals) 형태로 변환해 전송 매체로 실어 보내는 것입니다. 아날로그와 디지털 신호의 수학적 요소와 대역폭 관계를 학습합니다.',
  subsections: [
    {
      subNum: '3.1 ~ 3.2',
      title: '주기 정현파의 3대 요소와 복합 신호의 대역폭(Bandwidth)',
      paragraphs: [
        '단순 주기 아날로그 신호인 정현파(Sine Wave)는 최대 진폭(Peak Amplitude, A), 주파수(Frequency, f = 1/T), 위상(Phase, φ)이라는 세 가지 파라미터로 완전히 정의됩니다.',
        '푸리에 분석(Fourier Analysis)에 따르면, 어떤 복합 주기 신호라도 서로 다른 주파수, 진폭, 위상을 갖는 단순 정현파들의 합으로 분해할 수 있습니다. 복합 신호의 대역폭(Bandwidth, B)은 신호에 포함된 최고 주파수와 최저 주파수의 차이(B = f_high - f_low)로 정의됩니다.',
      ],
      formula: '주기와 주파수: f = 1 / T (Hz)   |   대역폭: B = f_max - f_min   |   파장: λ = c / f',
    },
    {
      subNum: '3.3',
      title: '디지털 신호: 비트율(Bit Rate), 비트 길이(Bit Length) 및 무한 대역폭',
      paragraphs: [
        '대부분의 디지털 신호는 비주기적이므로 주기(T)와 주파수(f) 대신 비트율(Bit Rate: 1초당 전송되는 비트 수, bps)과 비트 간격(Bit Interval = 1 / Bit Rate)을 사용합니다.',
        '디지털 신호의 한 비트가 전송 매체 위에서 차지하는 물리적 거리를 비트 길이(Bit Length)라고 합니다. 또한 수직으로 급격히 변하는 디지털 펄스를 완벽히 재현하려면 무한대의 홀수 고조파가 필요하므로, 디지털 신호는 이론상 무한 대역폭을 갖는 복합 아날로그 신호입니다.',
      ],
      formula: '비트 길이 (Bit Length) = 전파 속도 (Propagation Speed) × 비트 지속 시간 (Bit Duration)',
    },
  ],
  examples: [
    {
      title: '예제 3.5 — 정현파의 주기와 주파수 단위 변환',
      problem: '전원 전압의 주파수는 60 Hz이다. 이 정현파의 주기(T)를 밀리초(ms) 단위로 구하시오.',
      solutionSteps: [
        '주기는 주파수의 역수이므로 T = 1 / f = 1 / 60 s ≈ 0.01667 s입니다.',
        '초(s)를 밀리초(ms)로 변환하기 위해 10^3을 곱합니다: 0.01667 × 1000 = 16.67 ms.',
      ],
      answer: '주기 T = 16.67 ms입니다.',
    },
  ],
  problems: [
    {
      code: 'P-13',
      question: '100 Hz부터 500 Hz까지 주파수 성분을 갖는 주기 복합 신호의 대역폭(Bandwidth)은 얼마인가?',
      solution: '대역폭 B = 최고 주파수 - 최저 주파수 = 500 Hz - 100 Hz = 400 Hz입니다.',
    },
  ],
  LabComponent: FourierLab,
};