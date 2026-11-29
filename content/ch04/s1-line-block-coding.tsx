'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function LineCodingLab() {
  const [bits, setBits] = useState('01001110');
  const [scheme, setScheme] = useState('MANCHESTER');

  const schemes = [
    { id: 'NRZ_L', name: 'NRZ-L', desc: '0은 +V, 1은 -V로 매핑. 연속된 동일 비트 시 기준선 표류 및 동기화 상실 발생.' },
    { id: 'NRZ_I', name: 'NRZ-I', desc: '비트 1을 만날 때만 전압 반전. 1의 연속에는 동기화되나 0의 연속에는 여전히 취약.' },
    { id: 'RZ', name: 'Polar RZ', desc: '매 비트 중간에 0V로 복귀해 자기 동기화 보장. 단, 신호 변화가 많아 대역폭이 2배 필요.' },
    { id: 'MANCHESTER', name: 'Manchester', desc: '중앙 전이 필수: 0은 High→Low, 1은 Low→High. 이더넷(10BASE-T)에 사용.' },
    { id: 'DIFF_MANCHESTER', name: 'Diff. Manchester', desc: '항상 중앙 전이 발생 + 비트 0일 때 시작점에서 추가 반전. 토큰 링(Token Ring)에 사용.' },
    { id: 'AMI', name: 'Bipolar AMI', desc: '0은 0V, 1은 +V와 -V를 교대 사용하여 직류(DC) 성분을 완벽히 제거.' },
  ];

  const cleanBits = bits.replace(/[^01]/g, '').slice(0, 14) || '0';
  const bitWidth = 52;
  const svgWidth = cleanBits.length * bitWidth + 80;

  const buildPolyline = () => {
    const pts: string[] = [];
    let curLvl = -1;
    let amiPol = -1;
    const toY = (l: number) => (l === -1 ? 45 : l === 0 ? 95 : 145);

    cleanBits.split('').forEach((bit, idx) => {
      const xs = 50 + idx * bitWidth;
      const xm = xs + bitWidth / 2;
      const xe = xs + bitWidth;

      if (scheme === 'NRZ_L') {
        const l = bit === '0' ? -1 : 1;
        pts.push(`${xs},${toY(l)}`, `${xe},${toY(l)}`);
      } else if (scheme === 'NRZ_I') {
        if (bit === '1') curLvl = curLvl === -1 ? 1 : -1;
        pts.push(`${xs},${toY(curLvl)}`, `${xe},${toY(curLvl)}`);
      } else if (scheme === 'RZ') {
        const y = bit === '1' ? 45 : 145;
        pts.push(`${xs},${y}`, `${xm},${y}`, `${xm},95`, `${xe},95`);
      } else if (scheme === 'MANCHESTER') {
        if (bit === '0') pts.push(`${xs},45`, `${xm},45`, `${xm},145`, `${xe},145`);
        else pts.push(`${xs},145`, `${xm},145`, `${xm},45`, `${xe},45`);
      } else if (scheme === 'DIFF_MANCHESTER') {
        if (bit === '0') curLvl = curLvl === -1 ? 1 : -1;
        const y1 = toY(curLvl);
        curLvl = curLvl === -1 ? 1 : -1;
        const y2 = toY(curLvl);
        pts.push(`${xs},${y1}`, `${xm},${y1}`, `${xm},${y2}`, `${xe},${y2}`);
      } else {
        if (bit === '0') pts.push(`${xs},95`, `${xe},95`);
        else {
          const y = toY(amiPol);
          amiPol = amiPol === -1 ? 1 : -1;
          pts.push(`${xs},${y}`, `${xe},${y}`);
        }
      }
    });
    return pts.join(' ');
  };

  const active = schemes.find((s) => s.id === scheme);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 4.1.1] LINE CODING WAVEFORM OSCILLOSCOPE
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500">BITS:</span>
          <input
            type="text"
            value={bits}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBits(e.target.value.replace(/[^01]/g, '').slice(0, 14))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-32 select-text"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1 font-mono text-xs">
        {schemes.map((s) => (
          <button
            key={s.id}
            onClick={() => setScheme(s.id)}
            className={`px-2.5 py-1 border ${
              scheme === s.id ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto border border-neutral-200 bg-[#FCFCFD] p-3">
        <svg viewBox={`0 0 ${svgWidth} 180`} className="w-full min-w-[480px] h-auto">
          <line x1="40" y1="45" x2={svgWidth - 20} y2="45" stroke="#E4E4E7" strokeDasharray="3 3" />
          <line x1="40" y1="95" x2={svgWidth - 20} y2="95" stroke="#A1A1AA" />
          <line x1="40" y1="145" x2={svgWidth - 20} y2="145" stroke="#E4E4E7" strokeDasharray="3 3" />
          <text x="32" y="48" textAnchor="end" className="fill-neutral-400 text-[10px] font-mono">+V</text>
          <text x="32" y="98" textAnchor="end" className="fill-neutral-600 text-[10px] font-mono">0V</text>
          <text x="32" y="148" textAnchor="end" className="fill-neutral-400 text-[10px] font-mono">-V</text>
          {cleanBits.split('').map((b, i) => {
            const x = 50 + i * bitWidth;
            return (
              <g key={i}>
                <line x1={x} y1="22" x2={x} y2="165" stroke="#E4E4E7" />
                <text x={x + bitWidth / 2} y="17" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">
                  {b}
                </text>
              </g>
            );
          })}
          <polyline fill="none" stroke="#2563EB" strokeWidth="2.4" points={buildPolyline()} />
        </svg>
      </div>
      <p className="text-xs text-neutral-600">{active?.desc}</p>
    </div>
  );
}

export const s4_1: SectionModule = {
  id: '4.1',
  sectionNum: '4.1',
  title: '디지털-대-디지털 변환 (회선 부호화 · 블록 부호화 · 스크램블링)',
  lead: '컴퓨터 내부의 0과 1 비트열을 전송 매체 위의 디지털 신호로 바꾸는 과정에는 회선 부호화(필수)와 블록 부호화·스크램블링(선택)이 포함됩니다.',
  subsections: [
    {
      subNum: '4.1.1',
      title: '회선 부호화 (Line Coding)의 핵심 개념과 5대 분류',
      paragraphs: [
        '데이터율(Data Rate, N)은 초당 전송되는 데이터 요소(비트) 수(bps)이며, 신호율(Signal Rate, S 또는 보드율 Baud Rate)은 초당 전송되는 신호 요소 수(baud)입니다. 평균 신호율은 S_avg = c × N × (1 / r)로 계산되며, 여기서 c는 케이스 인자(보통 1/2), r은 신호 요소당 데이터 요소 비율입니다.',
        '좋은 회선 부호화 방식은 기준선 표류(Baseline Wandering) 방지, 직류(DC) 성분 제거(변압기 통과 가능), 자기 동기화(Self-Synchronization: 수신측 클록 일치), 내장형 오류 검출 능력을 갖추어야 합니다.',
      ],
      table: {
        headers: ['대분류', '대표 기법', 'r (bits/baud)', '자기 동기화', 'DC 성분 제거 및 특징'],
        rows: [
          ['단극형 (Unipolar)', 'Unipolar NRZ', '1', '불가 (0 연속 시)', '양전압(+V)과 0V만 사용. 전력 소모 크고 DC 성분 존재'],
          ['극형 (Polar)', 'NRZ-L / NRZ-I', '1', '불가 (동일 비트 연속 시)', '+V와 -V 양극 사용. NRZ-I는 1에서 반전하여 1의 연속만 해결'],
          ['극형 (Polar)', 'Polar RZ', '1/2', '우수 (매 비트 중앙 복귀)', '3개 전압(+V, 0, -V) 사용, 대역폭 2배 소모'],
          ['극형 (Polar)', 'Manchester / Diff. Manchester', '1/2', '매우 우수 (매 비트 중앙 전이)', 'DC 성분 없음, 대역폭 2배 소모(최소 대역폭 B_min = N)'],
          ['양극형 (Bipolar)', 'AMI / Pseudoternary', '1', '0 연속 시 동기화 상실', '1을 +V/-V 교대 배치하여 DC 성분 제거, 단일 비트 오류 검출 가능'],
        ],
      },
      formula: '최소 대역폭: B_min = c × N × (1 / r)   |   Manchester (r = 1/2, c = 1/2): B_min = N Hz',
    },
    {
      subNum: '4.1.2 ~ 4.1.3',
      title: '블록 부호화 (4B/5B, 8B/10B) 및 스크램블링 (B8ZS, HDB3)',
      paragraphs: [
        '블록 부호화(Block Coding)는 m비트 블록을 n비트 블록(n > m)으로 치환하여 동기화 보장과 오류 검출용 잉여 비트를 확보합니다. 대표적으로 100BASE-TX 고속 이더넷에서 NRZ-I의 0 연속 동기화 상실 문제를 해결하기 위해 사용하는 4B/5B 부호화가 있으며, 25%의 대역폭 오버헤드가 발생합니다.',
        '스크램블링(Scrambling)은 대역폭을 늘리지 않으면서 양극형 AMI에서 연속된 0이 길게 나올 때 고의적인 양극성 위반(Bipolar Violation) 패턴을 삽입해 동기화를 유지하는 기법입니다. 북미 T1 회선의 B8ZS(8개의 연속 0을 000VB0VB로 치환)와 유럽 E1 회선의 HDB3(4개의 연속 0을 000V 또는 B00V로 치환)가 대표적입니다.',
      ],
    },
  ],
  examples: [
    {
      title: '예제 4.1 — NRZ-I와 Manchester 방식의 평균 신호율(Baud Rate)과 최소 대역폭 비교',
      problem: '1 Mbps(N = 10^6 bps)의 디지털 데이터를 전송할 때 (a) NRZ-I 방식과 (b) Manchester 방식의 평균 신호율(S)과 최소 대역폭(B_min)을 각각 구하시오(케이스 인자 c = 1/2 가정).',
      solutionSteps: [
        '(a) NRZ-I는 1개 신호 요소가 1비트를 표현하므로 r = 1입니다. S_avg = (1/2) × 10^6 × (1/1) = 500 kbaud, B_min = 500 kHz입니다.',
        '(b) Manchester는 1비트를 표현하기 위해 전후반 2개의 신호 요소가 필요하므로 r = 1/2입니다. S_avg = (1/2) × 10^6 × (1 / 0.5) = 1,000 kbaud (1 Mbaud), B_min = 1 MHz입니다.',
      ],
      answer: 'Manchester 방식은 NRZ-I에 비해 자기 동기화가 완벽한 대신 2배의 신호율(1 Mbaud)과 2배의 대역폭(1 MHz)을 요구합니다.',
    },
  ],
  LabComponent: LineCodingLab,
};