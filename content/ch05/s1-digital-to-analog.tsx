'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

type ModType = 'ASK' | 'FSK' | 'PSK' | 'QAM16';

function DigitalModulationLab() {
  const [mod, setMod] = useState<ModType>('QAM16');
  const [bits, setBits] = useState('10110010');

  const cleanBits = bits.replace(/[^01]/g, '').padEnd(8, '0').slice(0, 8);
  const width = 460;
  const height = 175;
  const midY = height / 2;
  const slotW = (width - 40) / 8;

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
        const amp = bit === '1' ? 56 : 10;
        y = midY - amp * Math.sin(2 * localT);
      } else if (mod === 'FSK') {
        const freqMult = bit === '1' ? 3 : 1;
        y = midY - 50 * Math.sin(freqMult * localT);
      } else if (mod === 'PSK') {
        const phase = bit === '1' ? 0 : Math.PI;
        y = midY - 50 * Math.sin(2 * localT + phase);
      } else {
        const symIdx = bitIdx < 4 ? 0 : 1;
        const nibble = parseInt(cleanBits.slice(symIdx * 4, symIdx * 4 + 4), 2);
        const iVal = ((nibble >> 2) - 1.5) / 1.5;
        const qVal = ((nibble & 3) - 1.5) / 1.5;
        const symT = (ratio * 2 - symIdx) * 2 * Math.PI * 3;
        y = midY - 36 * (iVal * Math.cos(symT) + qVal * Math.sin(symT));
      }
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  };

  const points =
    mod === 'ASK'
      ? [{ x: 0, y: 0, label: '0 (A0)' }, { x: 1, y: 0, label: '1 (A1)' }]
      : mod === 'PSK'
      ? [{ x: -1, y: 0, label: '0 (180°)' }, { x: 1, y: 0, label: '1 (0°)' }]
      : mod === 'FSK'
      ? [{ x: 0, y: 1, label: '0 (f1)' }, { x: 1, y: 0, label: '1 (f2)' }]
      : [-1, -0.33, 0.33, 1].flatMap((ix) =>
          [-1, -0.33, 0.33, 1].map((qy) => ({ x: ix, y: qy, label: '' }))
        );

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 5.1] CARRIER MODULATION & I-Q CONSTELLATION ANALYZER
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500">8-BIT INPUT:</span>
          <input
            type="text"
            value={bits}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBits(e.target.value.replace(/[^01]/g, '').slice(0, 8))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-28 select-text"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1 font-mono text-xs">
        {(['ASK', 'FSK', 'PSK', 'QAM16'] as ModType[]).map((m) => (
          <button
            key={m}
            onClick={() => setMod(m)}
            className={`px-2.5 py-1 border ${
              mod === m ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            {m === 'QAM16' ? '16-QAM (4 bits/baud)' : `${m} (1 bit/baud)`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-2.5">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
            <line x1="20" y1={midY} x2={width - 20} y2={midY} stroke="#A1A1AA" />
            {cleanBits.split('').map((b, idx) => {
              const x = 20 + idx * slotW;
              return (
                <g key={idx}>
                  <line x1={x} y1="18" x2={x} y2="160" stroke="#E4E4E7" />
                  <text x={x + slotW / 2} y="14" textAnchor="middle" className="fill-neutral-900 text-[11px] font-mono font-bold">
                    {b}
                  </text>
                </g>
              );
            })}
            <polyline fill="none" stroke="#2563EB" strokeWidth="2" points={buildCarrierPoints()} />
          </svg>
        </div>

        <div className="md:col-span-4 border border-neutral-200 bg-[#FCFCFD] p-2.5 flex flex-col items-center justify-between">
          <div className="w-full text-[10px] font-mono text-neutral-500">CONSTELLATION (I/Q)</div>
          <svg viewBox="0 0 170 170" className="w-36 h-36">
            <line x1="15" y1="85" x2="155" y2="85" stroke="#A1A1AA" />
            <line x1="85" y1="15" x2="85" y2="155" stroke="#A1A1AA" />
            {points.map((pt, i) => (
              <g key={i} transform={`translate(${85 + pt.x * 48}, ${85 - pt.y * 48})`}>
                <circle r="4" fill="#2563EB" />
                {pt.label && (
                  <text y="-7" textAnchor="middle" className="fill-neutral-700 text-[8px] font-mono">
                    {pt.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
          <div className="w-full text-[10px] font-mono text-neutral-600 border-t border-neutral-200 pt-1.5">
            {mod === 'QAM16' ? 'L = 16 states → r = 4 bits/baud' : 'L = 2 states → r = 1 bit/baud'}
          </div>
        </div>
      </div>
    </div>
  );
}

export const s5_1: SectionModule = {
  id: '5.1',
  sectionNum: '5.1',
  title: '디지털-대-아날로그 변환 (ASK · FSK · PSK · QAM)',
  lead: '띠대역-통과(Bandpass) 채널을 통해 디지털 데이터를 전송하려면, 디지털 정보를 기반으로 고주파 아날로그 반송파(Carrier Signal)의 진폭·주파수·위상을 변조해야 합니다.',
  subsections: [
    {
      subNum: '5.1.1',
      title: '디지털-대-아날로그 변환의 기초: 비트율(N)과 보드율(S)',
      paragraphs: [
        '데이터 요소(비트)의 전송 속도는 비트율(N, bps)이고, 변조된 아날로그 신호 요소(심볼)의 전송 속도는 신호율 또는 보드율(S, baud)입니다. 한 신호 요소가 r개의 비트를 운반할 때 S = N / r (baud)의 관계가 성립하며, L개의 서로 다른 신호 상태를 사용하면 r = log₂(L)입니다.',
      ],
      formula: '신호율(Baud Rate): S = N / r = N / log₂(L)   |   반송파(Carrier): 송신기가 생성하는 고주파 기본 신호',
    },
    {
      subNum: '5.1.2 ~ 5.1.5',
      title: '4가지 핵심 변조 방식 (ASK, FSK, PSK, QAM) 비교',
      paragraphs: [
        '반송파의 세 가지 속성 중 진폭만 바꾸면 ASK, 주파수만 바꾸면 FSK, 위상만 바꾸면 PSK가 됩니다. 현대 고속 통신(Wi-Fi, LTE/5G, 케이블 모뎀)에서는 대역폭 효율을 극대화하기 위해 진폭과 위상을 동시에 변조하는 QAM(구상 진폭 변조)을 사용합니다.',
      ],
      table: {
        headers: ['변조 기법', '변화 속성', '필요 최소 대역폭 (B)', '장단점 및 특징'],
        rows: [
          ['ASK (진폭 편이 변조)', '진폭 (Amplitude)', 'B = (1 + d) × S', '구현이 단순하나 잡음 및 간섭에 매우 취약함 (광섬유 OOK에 활용)'],
          ['FSK (주파수 편이 변조)', '주파수 (Frequency)', 'B = (1 + d) × S + 2Δf', '진폭 잡음에 강하나 2개의 반송 주파수 간격(2Δf)만큼 대역폭을 더 소모함'],
          ['PSK (위상 편이 변조)', '위상 (Phase)', 'B = (1 + d) × S', 'ASK보다 잡음에 강하고 FSK보다 대역폭 효율이 높음 (BPSK, QPSK)'],
          ['QAM (구상 진폭 변조)', '진폭 + 위상 동시 결합', 'B = (1 + d) × S', 'L = 16, 64, 256 등 고밀도 성좌도 구현 가능. 동일 대역폭에서 최고 비트율 달성'],
        ],
      },
    },
  ],
  examples: [
    {
      title: '예제 5.1 — 보드율(Baud Rate)과 비트율(Bit Rate) 계산',
      problem: '어떤 아날로그 신호가 1개 신호 요소당 4비트를 운반한다(r = 4). 만약 초당 1,000개의 신호 요소가 전송된다면(S = 1,000 baud), 비트율(N)은 얼마인가?',
      solutionSteps: [
        '한 심볼당 비트 수 r = 4 bits/baud, 신호율 S = 1,000 baud입니다.',
        '비트율 N = S × r = 1,000 × 4 = 4,000 bps입니다(16-QAM 등 L = 2^4 = 16 상태 사용).',
      ],
      answer: '비트율 N = 4,000 bps (4 kbps)입니다.',
    },
  ],
  problems: [
    {
      code: 'P-14',
      question: '가용 대역폭이 100 kHz인 띠대역-통과 채널에서 d = 1인 16-QAM 변조를 사용할 때, 달성 가능한 최대 비트율(N)은 얼마인가?',
      solution: 'B = (1 + d) × S → 100 kHz = (1 + 1) × S → S = 50 kbaud입니다. 16-QAM은 r = log₂(16) = 4 bits/baud이므로 N = 50 kbaud × 4 = 200 kbps입니다.',
    },
  ],
  LabComponent: DigitalModulationLab,
};