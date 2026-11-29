'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function MulticastRpfPruningLab() {
  const [mode, setMode] = useState<'RPF' | 'RPB' | 'RPM'>('RPM');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 21.2] MULTICAST FORWARDING EVOLUTION (RPF → RPB → RPM PRUNING/GRAFTING)
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {(['RPF', 'RPB', 'RPM'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 border ${
                mode === m ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {m === 'RPF' ? '1단계: RPF' : m === 'RPB' ? '2단계: RPB (중복 제거)' : '3단계: RPM (가지치기)'}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 640 205" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
        <line x1="90" y1="100" x2="225" y2="100" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="225" y1="100" x2="395" y2="50" stroke="#2563EB" strokeWidth="2.5" />
        <line
          x1="225"
          y1="100"
          x2="395"
          y2="155"
          stroke={mode === 'RPM' ? '#DC2626' : '#2563EB'}
          strokeWidth="2"
          strokeDasharray={mode === 'RPM' ? '5 4' : undefined}
        />

        {/* R2 <-> R3 비최단 경로 링크 (RPF에서 폐기) */}
        <line x1="395" y1="50" x2="395" y2="155" stroke="#D4D4D8" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="405" y="106" className="fill-red-600 text-[9px] font-mono font-bold">
          RPF DROP (비최단 인터페이스)
        </text>

        {/* 공유 LAN 링크 (R2와 R3가 동시에 연결된 경우 RPB가 부모 라우터 1개만 지정) */}
        <line x1="435" y1="50" x2="515" y2="50" stroke="#059669" strokeWidth="2.5" />
        <line
          x1="435"
          y1="155"
          x2="515"
          y2="155"
          stroke={mode === 'RPF' ? '#D97706' : '#D4D4D8'}
          strokeWidth="2"
          strokeDasharray={mode === 'RPF' ? undefined : '4 3'}
        />

        <g transform="translate(25, 80)">
          <rect width="75" height="40" fill="#18181B" />
          <text x="37" y="24" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">Source S</text>
        </g>
        <g transform="translate(190, 80)">
          <rect width="70" height="40" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <text x="35" y="24" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">R1</text>
        </g>
        <g transform="translate(360, 30)">
          <rect width="75" height="40" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
          <text x="37" y="24" textAnchor="middle" className="fill-blue-950 text-xs font-mono font-bold">R2 (부모)</text>
        </g>
        <g transform="translate(360, 135)">
          <rect width="75" height="40" fill="#FFFFFF" stroke={mode === 'RPM' ? '#DC2626' : '#18181B'} strokeWidth="1.5" />
          <text x="37" y="24" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">R3</text>
        </g>

        <rect x="515" y="32" width="100" height="36" fill="#ECFDF5" stroke="#059669" />
        <text x="565" y="54" textAnchor="middle" className="fill-emerald-900 text-[10px] font-mono font-bold">
          LAN 1 (멤버 존재)
        </text>

        <rect x="515" y="137" width="100" height="36" fill="#F4F4F5" stroke="#A1A1AA" />
        <text x="565" y="159" textAnchor="middle" className="fill-neutral-600 text-[10px] font-mono">
          {mode === 'RPF' ? 'LAN 2 (중복 전송됨)' : mode === 'RPB' ? 'LAN 2 (멤버 없어도 전달)' : 'LAN 2 (Pruned 차단)'}
        </text>
      </svg>

      <p className="text-xs text-neutral-700">
        {mode === 'RPF' && 'RPF: 출발지 S로 가는 최단 경로 인터페이스로 들어온 패킷만 수락하여 무한 루프를 막지만, 동일 LAN에 두 라우터(R2, R3)가 연결된 경우 중복 패킷이 전달됩니다.'}
        {mode === 'RPB' && 'RPB(역방향 경로 브로드캐스팅): 각 하위 네트워크마다 출발지 S에 가장 가까운 단 하나의 부모 라우터(Designated Parent)만 지정해 중복 패킷을 제거합니다.'}
        {mode === 'RPM' && 'RPM(역방향 경로 멀티캐스팅): RPB에 가지치기(Pruning)와 접붙이기(Grafting)를 추가하여 IGMP로 확인된 그룹 멤버가 없는 서브넷으로의 불필요한 브로드캐스트까지 완전히 차단합니다.'}
      </p>
    </div>
  );
}

export const s21_2: SectionModule = {
  id: '21.2',
  sectionNum: '21.2',
  title: '멀티캐스트 전달 트리 및 RPF · RPB · RPM 포워딩 원리',
  lead: '멀티캐스트 라우팅은 단일 목적지가 아닌 그룹 전체를 아우르는 최적의 신장 트리(Spanning Tree)를 구축하는 문제입니다. 소스 기반 트리와 공유 트리, 그리고 루프 없는 포워딩 3단계 진화를 학습합니다.',
  subsections: [
    {
      subNum: '21.2.1 ~ 21.2.2',
      title: '소스 기반 트리(Source-Based Tree) 대 그룹 공유 트리(Group-Shared Tree)',
      paragraphs: [
        '소스 기반 트리 방식에서는 각 발신지(S)와 그룹(G) 쌍인 (S, G)마다 발신지를 루트로 하는 최단 경로 트리를 별도로 만듭니다(지연이 최소화되나 발신지가 M개, 그룹이 N개이면 라우터가 M×N개의 상태를 저장해야 함).',
        '그룹 공유 트리 방식에서는 전체 네트워크에서 단 하나의 핵심 라우터(Core Router 또는 Rendezvous Point, RP)를 루트로 선정하고 모든 발신지가 먼저 코어로 패킷을 보낸 뒤 코어가 공유 트리를 따라 그룹 멤버들에게 분배합니다(상태 수가 N개로 줄어 확장성이 뛰어남).',
      ],
    },
    {
      subNum: '21.2.3',
      title: '역방향 경로 포워딩의 3단계 발전: RPF → RPB → RPM',
      paragraphs: [
        '소스 기반 트리에서 루프 없이 패킷을 전달하기 위해 라우터는 패킷의 목적지(그룹 주소)가 아닌 발신지(Source) 주소를 기준으로 역방향 최단 경로를 검사합니다.',
      ],
      bullets: [
        { label: '1. RPF (Reverse Path Forwarding)', text: '패킷이 도착한 인터페이스가 발신지 S로 되돌아가는 유니캐스트 최단 경로 인터페이스와 일치할 때만 패킷을 수락하여 나머지 인터페이스로 복사 전송하고, 그 외 인터페이스로 들어온 패킷은 즉시 폐기합니다.' },
        { label: '2. RPB (Reverse Path Broadcasting)', text: 'RPF에서 여러 라우터가 같은 LAN에 연결되어 패킷이 중복 전달되는 문제를 막기 위해, 각 네트워크마다 발신지 S까지의 최단 경로를 가진 단 하나의 부모 라우터(Parent Router)만 포워딩하도록 제한합니다.' },
        { label: '3. RPM (Reverse Path Multicasting)', text: 'RPB에 가지치기(Pruning: 하위에 그룹 멤버가 없음을 상위로 보고해 트리에서 제외)와 접붙이기(Grafting: 새 멤버가 IGMP로 가입하면 가지치기된 가지를 즉시 복구)를 결합해 진정한 멀티캐스트 트리를 완성합니다.' },
      ],
    },
  ],
  LabComponent: MulticastRpfPruningLab,
};