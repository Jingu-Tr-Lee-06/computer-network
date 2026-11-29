'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function VirtualCircuitTableLab() {
  const [phase, setPhase] = useState<'SETUP' | 'DATA' | 'TEARDOWN'>('DATA');

  // Switch 1 & Switch 2의 VCI 변환 테이블 (Port, VCI_in -> Port, VCI_out)
  const sw1Table = [
    { inPort: 1, inVci: 14, outPort: 3, outVci: 66 },
    { inPort: 2, inVci: 22, outPort: 3, outVci: 77 },
  ];
  const sw2Table = [
    { inPort: 1, inVci: 66, outPort: 2, outVci: 22 },
    { inPort: 1, inVci: 77, outPort: 3, outVci: 45 },
  ];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 8.3.2] VIRTUAL-CIRCUIT (VCI) LABEL SWITCHING TABLE
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {(['SETUP', 'DATA', 'TEARDOWN'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPhase(p)}
              className={`px-2.5 py-1 border ${
                phase === p ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              {p === 'SETUP' ? '1. 연결 설정' : p === 'DATA' ? '2. 데이터 전송' : '3. 연결 해제'}
            </button>
          ))}
        </div>
      </div>

      {/* 경로 상의 VCI 값 변화 시각화 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs text-center">
        <div className="p-3 border border-neutral-200 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">LINK 1 (Host A → Switch 1)</div>
          <div className="text-sm font-bold text-blue-600 mt-1">
            {phase === 'SETUP' ? 'Setup Req (Src: A, Dst: B)' : phase === 'DATA' ? 'Header VCI = 14' : 'Teardown (VCI 14)'}
          </div>
        </div>
        <div className="p-3 border border-blue-200 bg-blue-50/40">
          <div className="text-[10px] text-blue-700 font-bold">LINK 2 (Switch 1 → Switch 2)</div>
          <div className="text-sm font-bold text-blue-950 mt-1">
            {phase === 'SETUP' ? 'Sw1 매핑: (P1, 14) → (P3, 66)' : phase === 'DATA' ? 'Header VCI = 66' : 'Teardown (VCI 66)'}
          </div>
        </div>
        <div className="p-3 border border-neutral-900 bg-neutral-900 text-white">
          <div className="text-[10px] text-neutral-400">LINK 3 (Switch 2 → Host B)</div>
          <div className="text-sm font-bold text-emerald-400 mt-1">
            {phase === 'SETUP' ? 'Sw2 매핑: (P1, 66) → (P2, 22)' : phase === 'DATA' ? 'Header VCI = 22' : 'Teardown (VCI 22)'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-2.5">
          <div className="text-[10px] text-neutral-400 mb-1">SWITCH 1 VCI TABLE</div>
          {sw1Table.map((r, i) => (
            <div key={i} className={`py-1 ${i === 0 ? 'text-blue-600 font-bold' : 'text-neutral-500'}`}>
              In: (Port {r.inPort}, VCI {r.inVci}) → Out: (Port {r.outPort}, VCI {r.outVci})
            </div>
          ))}
        </div>
        <div className="border border-neutral-200 p-2.5">
          <div className="text-[10px] text-neutral-400 mb-1">SWITCH 2 VCI TABLE</div>
          {sw2Table.map((r, i) => (
            <div key={i} className={`py-1 ${i === 0 ? 'text-blue-600 font-bold' : 'text-neutral-500'}`}>
              In: (Port {r.inPort}, VCI {r.inVci}) → Out: (Port {r.outPort}, VCI {r.outVci})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const s8_3: SectionModule = {
  id: '8.3',
  sectionNum: '8.3.2',
  title: '가상-회선 망 (Virtual-Circuit Networks)과 VCI 테이블 변환',
  lead: '가상-회선 망은 회선 교환과 데이터그램 망의 절충안으로, 데이터 전송 전에 설정(Setup) 단계를 거쳐 각 교환기의 테이블에 가상 회선 식별자(VCI) 매핑을 기록합니다.',
  subsections: [
    {
      subNum: '8.3.2',
      title: '3단계 동작: 설정(Setup) · 데이터 전송(Data Transfer) · 해제(Teardown)',
      paragraphs: [
        '가상-회선 식별자(VCI: Virtual-Circuit Identifier)는 하나의 링크 범위 내에서만 유효한 짧은 지역 식별자입니다. 프레임이 교환기를 통과할 때마다 입력 포트와 입력 VCI를 조회하여 새로운 출력 포트와 출력 VCI로 번호가 교체됩니다.',
        '설정 단계에서는 두 번의 패킷 왕복이 일어납니다. 1) 발신지가 목적지 주소를 담은 설정 요청(Setup Request) 패킷을 보내면 각 교환기가 테이블에 입력 항목을 만들고 출력 VCI 칸은 비워둡니다. 2) 목적지가 연결을 수락하며 확인응답(ACK) 패킷을 역방향으로 돌려보낼 때 각 교환기가 비워둔 출력 VCI 칸을 채워 넣으며 가상 회선이 완성됩니다.',
      ],
    },
  ],
  LabComponent: VirtualCircuitTableLab,
};