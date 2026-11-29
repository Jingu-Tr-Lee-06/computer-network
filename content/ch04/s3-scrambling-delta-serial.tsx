'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function ScramblingLab() {
  const [scheme, setScheme] = useState<'B8ZS' | 'HDB3'>('B8ZS');
  const [lastPulse, setLastPulse] = useState<'+' | '-'>('+');
  const [nonzeroPulses, setNonzeroPulses] = useState<'ODD' | 'EVEN'>('ODD');

  // B8ZS: 8개 연속 0 치환 (직전 펄스 + -> 000+-0-+, 직전 펄스 - -> 000-+0+-)
  const b8zsResult =
    lastPulse === '+'
      ? ['0', '0', '0', '+ (V)', '- (B)', '0', '- (V)', '+ (B)']
      : ['0', '0', '0', '- (V)', '+ (B)', '0', '+ (V)', '- (B)'];

  // HDB3: 4개 연속 0 치환
  const hdb3Result =
    nonzeroPulses === 'ODD'
      ? lastPulse === '+'
        ? ['0', '0', '0', '+ (V)']
        : ['0', '0', '0', '- (V)']
      : lastPulse === '+'
      ? ['- (B)', '0', '0', '- (V)']
      : ['+ (B)', '0', '0', '+ (V)'];

  const activePattern = scheme === 'B8ZS' ? b8zsResult : hdb3Result;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 4.1.3] BIPOLAR SCRAMBLING (B8ZS & HDB3) VIOLATION PATTERN GENERATOR
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button
            onClick={() => setScheme('B8ZS')}
            className={`px-2.5 py-1 border ${
              scheme === 'B8ZS' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            B8ZS (북미 T1, 8연속 0)
          </button>
          <button
            onClick={() => setScheme('HDB3')}
            className={`px-2.5 py-1 border ${
              scheme === 'HDB3' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            HDB3 (유럽 E1, 4연속 0)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 font-mono text-xs bg-neutral-50 p-3 border border-neutral-200">
        <div className="flex items-center gap-2">
          <span className="text-neutral-500">직전 0이 아닌 펄스 극성:</span>
          {(['+', '-'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setLastPulse(p)}
              className={`px-2.5 py-0.5 border font-bold ${
                lastPulse === p ? 'border-blue-600 bg-blue-600 text-white' : 'border-neutral-300 bg-white'
              }`}
            >
              {p}V
            </button>
          ))}
        </div>

        {scheme === 'HDB3' && (
          <div className="flex items-center gap-2">
            <span className="text-neutral-500">마지막 치환 이후 0이 아닌 펄스 개수:</span>
            {(['ODD', 'EVEN'] as const).map((cnt) => (
              <button
                key={cnt}
                onClick={() => setNonzeroPulses(cnt)}
                className={`px-2.5 py-0.5 border font-bold ${
                  nonzeroPulses === cnt ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 bg-white'
                }`}
              >
                {cnt === 'ODD' ? '홀수 개 (000V)' : '짝수 개 (B00V)'}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="font-mono text-xs">
        <div className="text-[10px] text-neutral-400 mb-1.5">
          치환된 출력 신호 시퀀스 (V: 양극성 위반 Violation, B: 정상 양극성 펄스 Bipolar)
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 text-center">
          {activePattern.map((tok, i) => (
            <div
              key={i}
              className={`py-2 border font-bold ${
                tok.includes('V')
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : tok.includes('B')
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : 'border-neutral-200 bg-white text-neutral-500'
              }`}
            >
              {tok}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const s4_3: SectionModule = {
  id: '4.3',
  sectionNum: '4.1.3 & 4.2.2',
  title: '스크램블링 (B8ZS · HDB3) 및 델타 변조 (Delta Modulation)',
  lead: '대역폭 증가 없이 양극형(AMI) 신호의 긴 0 연속 구간에서 동기화를 유지하는 스크램블링 규칙과, PCM보다 구현이 단순한 델타 변조(DM)를 학습합니다.',
  subsections: [
    {
      subNum: '4.1.3',
      title: 'B8ZS 및 HDB3 스크램블링 치환 규칙',
      paragraphs: [
        '양극형 AMI는 0을 0V로 표현하므로 0이 길게 연속되면 수신측 클록이 동기화를 잃습니다. 스크램블링은 연속된 0의 블록을 고의적인 양극성 위반(V: 직전 펄스와 같은 극성)이 포함된 특수 패턴으로 치환하여 수신측이 이를 스크램블링 패턴으로 인식하고 원래의 0들로 복원하게 합니다.',
      ],
      table: {
        headers: ['기법', '치환 대상', '치환 규칙 (직전 극성 기준)'],
        rows: [
          ['B8ZS (Bipolar with 8-Zero Substitution)', '연속된 8개의 0 (00000000)', '직전 펄스가 +이면 000+-0-+, 직전 펄스가 -이면 000-+0+- (항상 000VB0VB 패턴)'],
          ['HDB3 (High-Density Bipolar 3-Zero)', '연속된 4개의 0 (0000)', '마지막 치환 이후 0이 아닌 펄스 수가 홀수이면 000V, 짝수이면 B00V로 치환하여 DC 성분을 0으로 유지'],
        ],
      },
    },
    {
      subNum: '4.2.2',
      title: '델타 변조 (DM: Delta Modulation)',
      paragraphs: [
        'PCM이 매 표본마다 진폭 전체 값을 n_b비트로 부호화하는 반면, 델타 변조(DM)는 직전 표본 값과 현재 표본 값의 차이(Δ)만을 1비트(상승이면 1, 하강이면 0)로 표현하는 계단 근사 기법입니다.',
        '변조기(비교기+지연기+계단 생성기) 구조가 매우 단순하지만, 입력 아날로그 신호가 너무 급격히 변할 때 계단이 따라가지 못하는 경사 과부하 왜곡(Slope Overload Distortion)과 신호가 평탄할 때 계단이 위아래로 진동하는 입자 잡음(Granular Noise)이 발생할 수 있습니다.',
      ],
    },
  ],
  LabComponent: ScramblingLab,
};