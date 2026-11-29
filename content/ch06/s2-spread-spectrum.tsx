'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SpreadSpectrumLab() {
  const [dsssBit, setDsssBit] = useState<'1' | '0'>('1');
  // 11-chip Barker Sequence (IEEE 802.11 DSSS 표준)
  const barker11 = [1, -1, 1, 1, -1, 1, 1, 1, -1, -1, -1];
  const dataPolarity = dsssBit === '1' ? 1 : -1;
  const spreadChips = barker11.map((c) => c * dataPolarity);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 6.2.2] DSSS (DIRECT SEQUENCE SPREAD SPECTRUM) — 11-CHIP BARKER CODE
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          {(['1', '0'] as const).map((b) => (
            <button
              key={b}
              onClick={() => setDsssBit(b)}
              className={`px-3 py-1 border ${
                dsssBit === b ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              INPUT DATA BIT = {b} ({b === '1' ? '+1' : '-1'})
            </button>
          ))}
        </div>
      </div>

      <div className="font-mono text-xs space-y-2">
        <div className="text-[10px] text-neutral-400">
          11-CHIP SPREAD OUTPUT (1 Data Bit → 11 Chips, 대역폭 11배 확장)
        </div>
        <div className="grid grid-cols-11 gap-1 text-center">
          {spreadChips.map((chip, idx) => (
            <div
              key={idx}
              className={`py-2 border font-bold ${
                chip === 1
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-neutral-800 bg-neutral-900 text-white'
              }`}
            >
              {chip === 1 ? '+1' : '-1'}
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-neutral-600">
        원래 데이터 1비트(저속)를 11개의 고속 칩(Chip)으로 곱해 전송함으로써 신호 전력 스펙트럼을 11배 넓은 대역으로 분산시켜 협대역 방해전파(Jamming)와 도청을 방지합니다.
      </p>
    </div>
  );
}

export const s6_2: SectionModule = {
  id: '6.2',
  sectionNum: '6.2',
  title: '확산 대역 방식 (Spread Spectrum: FHSS · DSSS)',
  lead: '다중화가 대역폭 효율성을 목표로 한다면, 확산 대역(Spread Spectrum)은 도청 방지(사생활 보호)와 방해전파(Jamming) 회피를 위해 의도적으로 여분의 잉여 신호를 삽입해 대역폭을 넓히는 기술입니다.',
  subsections: [
    {
      subNum: '6.2.1 ~ 6.2.2',
      title: '주파수 뛰기(FHSS) 대 직접 순열 확산(DSSS)',
      paragraphs: [
        '확산 대역에서는 각 지국이 원래 필요한 대역폭 B보다 훨씬 넓은 대역폭 B_ss로 신호를 확장합니다.',
      ],
      bullets: [
        {
          label: '주파수 뛰기 대역 확산 (FHSS: Frequency Hopping Spread Spectrum)',
          text: '송신기가 의사난수 코드 생성기(PN Generator)에서 만든 k비트 패턴에 따라 2^k개의 서로 다른 반송파 주파수 중 하나를 선택해 짧은 도약 주기(Hopping Period)마다 주파수를 계속 건너뛰며 전송합니다(블루투스가 대표적).',
        },
        {
          label: '직접 순열 확산 방식 (DSSS: Direct Sequence Spread Spectrum)',
          text: '원래 신호의 각 데이터 비트를 훨씬 짧은 주기를 갖는 n개의 칩(Chip) 시퀀스(예: 11-chip Barker Sequence)로 치환하여 전송합니다. 결과적으로 신호율은 n배 빨라지고 점유 대역폭도 n배 확장됩니다(IEEE 802.11b Wi-Fi에 사용).',
        },
      ],
      formula: 'FHSS 채널 수 = 2^k (k: PN 순열 비트 수)   |   DSSS 확산 대역폭 B_ss = n × B (n: 비트당 칩 수)',
    },
  ],
  problems: [
    {
      code: 'P-6',
      question: '어느 FHSS 시스템이 4비트 PN 순열을 사용한다. PN의 비트율이 매초 64비트라면 (a) 가능한 채널의 총 개수는 얼마이며, (b) PN의 한 사이클을 완성하는 데 소요되는 시간은 얼마인가?',
      solution: '(a) 4비트 PN 순열이므로 가능한 채널의 총 개수는 2^4 = 16개입니다. (b) 초당 64비트를 생성하고 한 주파수 도약마다 4비트를 소비하므로 초당 64 / 4 = 16번 도약합니다. 16개 채널의 한 사이클을 모두 도는 데는 16 / 16 = 1초가 소요됩니다.',
    },
    {
      code: 'P-9',
      question: '채널 대역폭 B = 8 kHz이고 확산 대역폭 B_ss = 100 kHz인 FHSS를 사용한다면 PN 순열의 최소 비트 수(k)는 얼마인가?',
      solution: '필요한 최소 채널 수 = B_ss / B = 100 / 8 = 12.5 → 최소 13개 채널이 필요합니다. 2^k ≥ 13을 만족하는 최소 정수 k = 4비트(2^4 = 16채널)입니다.',
    },
  ],
  LabComponent: SpreadSpectrumLab,
};