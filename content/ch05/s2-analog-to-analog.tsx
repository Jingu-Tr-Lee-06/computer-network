'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function AnalogModulationCalcLab() {
  const [audioBwKhz, setAudioBwKhz] = useState(5); // 변조 신호 대역폭 B (kHz)
  const [beta, setBeta] = useState(4);             // FM 변조 지수 β

  const amBandwidth = 2 * audioBwKhz;
  const fmBandwidth = 2 * (1 + beta) * audioBwKhz;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="text-xs font-mono font-bold text-neutral-900 border-b border-neutral-200 pb-2">
        [LAB 5.2] AM vs. FM BANDWIDTH REQUIREMENT CALCULATOR
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-neutral-50">
          <div className="text-[10px] text-neutral-500">원본 아날로그 신호 대역폭 B (kHz)</div>
          <input
            type="number"
            min={1}
            max={50}
            value={audioBwKhz}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setAudioBwKhz(Math.max(1, Number(e.target.value)))}
            className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
          />
        </div>
        <div className="border border-neutral-200 p-3 bg-neutral-50">
          <div className="text-[10px] text-neutral-500">FM 변조 지수 (β)</div>
          <input
            type="number"
            min={1}
            max={10}
            value={beta}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBeta(Math.max(1, Number(e.target.value)))}
            className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">AM 필요 대역폭 (B_AM = 2B)</div>
          <div className="text-sm font-bold text-neutral-900 mt-1">{amBandwidth} kHz</div>
          <div className="text-[10px] text-neutral-500 mt-0.5">표준 AM 라디오 채널 할당폭: 10 kHz</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400 font-bold">FM 필요 대역폭 (B_FM = 2(1 + β)B)</div>
          <div className="text-sm font-bold text-emerald-400 mt-1">{fmBandwidth} kHz</div>
          <div className="text-[10px] text-neutral-300 mt-0.5">표준 FM 스테레오 방송 할당폭: 200 kHz</div>
        </div>
      </div>
    </div>
  );
}

export const s5_2: SectionModule = {
  id: '5.2',
  sectionNum: '5.2',
  title: '아날로그-대-아날로그 변환 (AM · FM · PM)',
  lead: '라디오 방송처럼 저대역-통과 아날로그 음성/음악 신호를 정부 기관(FCC 등)이 할당한 고주파 띠대역-통과 채널에 실어 보내기 위해 반송파를 변조하는 기법입니다.',
  subsections: [
    {
      subNum: '5.2.1 ~ 5.2.3',
      title: '진폭 변조(AM), 주파수 변조(FM), 위상 변조(PM)',
      paragraphs: [
        '아날로그-대-아날로그 변조는 변조 신호(원본 정보 신호)의 순간 전압 진폭에 비례하여 고주파 반송파의 진폭(AM), 주파수(FM), 또는 위상(PM)을 연속적으로 변화시킵니다.',
      ],
      table: {
        headers: ['기법', '변조 원리', '필요 대역폭 공식', '표준 방송 규격 및 특징'],
        rows: [
          ['AM (Amplitude Modulation)', '변조 신호의 전압에 따라 반송파의 진폭(포락선)을 변화', 'B_AM = 2 × B', '530 ~ 1700 kHz 대역 사용, 방송국당 10 kHz 할당. 잡음에 취약'],
          ['FM (Frequency Modulation)', '변조 신호의 전압에 따라 반송파의 순시 주파수를 변화', 'B_FM = 2 × (1 + β) × B', '88 ~ 108 MHz 대역 사용, 방송국당 200 kHz 할당(보통 β = 4). 고음질·잡음 강인성'],
          ['PM (Phase Modulation)', '변조 신호의 전압에 따라 반송파의 위상을 직접 변화', 'B_PM = 2 × (1 + β) × B', 'FM과 수학적으로 밀접하며 구현이 단순해 일부 무선 시스템에 활용'],
        ],
      },
      formula: 'B_AM = 2B   |   B_FM = 2(1 + β)B   (B: 원본 변조 신호의 대역폭, β: 변조 지수)',
    },
  ],
  problems: [
    {
      code: 'P-18',
      question: '대역폭이 5 kHz인 음성 신호를 FM 변조(β = 4)로 방송하고자 한다. 필요한 최소 대역폭은 얼마인가?',
      solution: 'B_FM = 2 × (1 + 4) × 5 kHz = 10 × 5 kHz = 50 kHz입니다.',
    },
  ],
  LabComponent: AnalogModulationCalcLab,
};