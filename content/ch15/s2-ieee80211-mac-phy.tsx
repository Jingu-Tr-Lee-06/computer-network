'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function WifiMacLab() {
  const [useRtsCts, setUseRtsCts] = useState(true);
  const [dsCase, setDsCase] = useState<'00' | '01' | '10' | '11'>('01');

  const addressCases = {
    '00': {
      title: 'To DS = 0, From DS = 0 (Ad-hoc BSS 직접 통신)',
      a1: '최종 목적지 (DA)',
      a2: '최초 출발지 (SA)',
      a3: 'BSS ID (BSSID)',
      a4: '사용 안 함 (N/A)',
    },
    '01': {
      title: 'To DS = 0, From DS = 1 (AP → 이동 지국 STA)',
      a1: '최종 목적지 (DA = STA)',
      a2: '송신 AP MAC (BSSID)',
      a3: '최초 출발지 (SA)',
      a4: '사용 안 함 (N/A)',
    },
    '10': {
      title: 'To DS = 1, From DS = 0 (이동 지국 STA → AP)',
      a1: '수신 AP MAC (BSSID)',
      a2: '최초 출발지 (SA = STA)',
      a3: '최종 목적지 (DA)',
      a4: '사용 안 함 (N/A)',
    },
    '11': {
      title: 'To DS = 1, From DS = 1 (무선 브리지: AP → AP)',
      a1: '수신 AP (RA)',
      a2: '송신 AP (TA)',
      a3: '최종 목적지 (DA)',
      a4: '최초 출발지 (SA)',
    },
  };

  const activeCase = addressCases[dsCase];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. RTS/CTS 및 NAV 숨겨진 터미널 회피 타임라인 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 15.2.1] IEEE 802.11 DCF (CSMA/CA + RTS/CTS + NAV TIMER)
          </span>
          <button
            onClick={() => setUseRtsCts((v) => !v)}
            className={`px-2.5 py-1 text-xs font-mono border ${
              useRtsCts ? 'border-blue-600 bg-blue-600 text-white' : 'border-neutral-300 bg-neutral-50'
            }`}
          >
            {useRtsCts ? 'RTS/CTS 핸드셰이크: ON (충돌 회피)' : 'RTS/CTS 핸드셰이크: OFF (숨겨진 터미널 충돌)'}
          </button>
        </div>

        <svg viewBox="0 0 740 195" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
          {[
            { name: 'Station A (송신)', y: 40 },
            { name: 'Access Point (AP)', y: 100 },
            { name: 'Station B (숨겨진 노드)', y: 160 },
          ].map((row) => (
            <g key={row.name}>
              <text x="135" y={row.y + 4} textAnchor="end" className="fill-neutral-900 text-[10px] font-mono font-bold">
                {row.name}
              </text>
              <line x1="145" y1={row.y} x2="720" y2={row.y} stroke="#A1A1AA" />
            </g>
          ))}

          {useRtsCts ? (
            <>
              <rect x="155" y="29" width="40" height="20" fill="#F4F4F5" stroke="#71717A" />
              <text x="175" y="42" textAnchor="middle" className="fill-neutral-700 text-[9px] font-mono">DIFS</text>

              <rect x="200" y="29" width="50" height="20" fill="#18181B" />
              <text x="225" y="42" textAnchor="middle" className="fill-white text-[9px] font-mono">RTS</text>
              <line x1="225" y1="49" x2="245" y2="89" stroke="#18181B" strokeWidth="1.4" />

              <rect x="265" y="89" width="50" height="20" fill="#2563EB" />
              <text x="290" y="102" textAnchor="middle" className="fill-white text-[9px] font-mono">CTS</text>
              <line x1="290" y1="89" x2="310" y2="49" stroke="#2563EB" strokeWidth="1.4" />
              <line x1="290" y1="109" x2="310" y2="149" stroke="#2563EB" strokeWidth="1.4" />

              <rect x="310" y="149" width="390" height="20" fill="#FEF3C7" stroke="#D97706" />
              <text x="505" y="162" textAnchor="middle" className="fill-amber-900 text-[9px] font-mono font-bold">
                NAV 타이머 작동 — Station B 채널 접근 유보
              </text>

              <rect x="335" y="29" width="235" height="20" fill="#059669" />
              <text x="452" y="42" textAnchor="middle" className="fill-white text-[9px] font-mono font-bold">
                DATA FRAME (SIFS 후 전송)
              </text>

              <rect x="605" y="89" width="50" height="20" fill="#18181B" />
              <text x="630" y="102" textAnchor="middle" className="fill-white text-[9px] font-mono">ACK</text>
            </>
          ) : (
            <>
              <rect x="180" y="29" width="210" height="20" fill="#2563EB" />
              <text x="285" y="42" textAnchor="middle" className="fill-white text-[9px] font-mono">Station A DATA</text>
              <rect x="255" y="149" width="210" height="20" fill="#DC2626" />
              <text x="360" y="162" textAnchor="middle" className="fill-white text-[9px] font-mono">Station B DATA (동시 송신)</text>
              <rect x="255" y="87" width="135" height="25" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
              <text x="322" y="103" textAnchor="middle" className="fill-red-600 text-[10px] font-mono font-bold">
                COLLISION AT AP ×
              </text>
            </>
          )}
        </svg>
      </div>

      {/* 2. IEEE 802.11 프레임의 4가지 주소 지정 (To DS / From DS 조합) */}
      <div className="pt-4 border-t border-neutral-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 15.2.3] IEEE 802.11 4-ADDRESS MECHANISM (To DS / From DS 플래그 조합)
          </span>
          <div className="flex gap-1 font-mono text-xs">
            {(['00', '01', '10', '11'] as const).map((flag) => (
              <button
                key={flag}
                onClick={() => setDsCase(flag)}
                className={`px-2.5 py-1 border ${
                  dsCase === flag ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
                }`}
              >
                To:{flag[0]} / From:{flag[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs font-semibold text-blue-700">{activeCase.title}</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-xs">
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">Address 1 (6B)</div>
            <div className="font-bold text-neutral-900 mt-0.5">{activeCase.a1}</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">Address 2 (6B)</div>
            <div className="font-bold text-neutral-900 mt-0.5">{activeCase.a2}</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">Address 3 (6B)</div>
            <div className="font-bold text-blue-600 mt-0.5">{activeCase.a3}</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">Address 4 (6B)</div>
            <div className="font-bold text-neutral-600 mt-0.5">{activeCase.a4}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s15_2: SectionModule = {
  id: '15.2',
  sectionNum: '15.2',
  title: 'IEEE 802.11 프로젝트 (MAC 부계층 · 4개 주소 필드 · 물리층 표준)',
  lead: 'IEEE 802.11 무선 LAN 표준은 경쟁 기반의 DCF와 비경쟁 폴링 기반의 PCF 두 가지 MAC 부계층을 정의하며, 프레임 제어(FC) 필드의 To DS와 From DS 비트에 따라 최대 4개의 MAC 주소를 사용합니다.',
  subsections: [
    {
      subNum: '15.2.1 ~ 15.2.2',
      title: 'MAC 부계층 (DCF vs. PCF) 및 3가지 프레임 유형',
      paragraphs: [
        '분산 조정 기능(DCF: Distributed Coordination Function)은 모든 스테이션에 의무적으로 구현되는 CSMA/CA 기반 경쟁 접근 방식입니다. 반면 지점 조정 기능(PCF: Point Coordination Function)은 하부구조 ESS에서 AP가 PIFS 간격으로 스테이션들을 순차 폴링(Polling)하는 선택적 비경쟁 접근 방식입니다.',
        'IEEE 802.11 프레임은 관리 프레임(Management: 비콘, 연결/인증), 제어 프레임(Control: RTS, CTS, ACK — 주소 1개 또는 2개만 포함), 데이터 프레임(Data: 최대 4개 주소 포함)으로 구분됩니다.',
      ],
    },
    {
      subNum: '15.2.3 ~ 15.2.4',
      title: '4가지 주소 지정 메커니즘 및 주요 물리층 표준 (802.11a/b/g/n)',
      paragraphs: [
        '무선 프레임이 AP를 거쳐 유선 분배 시스템(DS)과 오갈 때는 수신 AP, 송신 AP, 최종 목적지, 최초 출발지를 모두 식별해야 하므로 최대 4개의 48비트 MAC 주소 필드가 정의되어 있습니다.',
      ],
      table: {
        headers: ['표준 규격', '동작 주파수 대역', '변조 및 다중화 기술', '최대 데이터 전송률'],
        rows: [
          ['IEEE 802.11a', '5 GHz (비면허 대역)', 'OFDM (직교 주파수 분할 다중화)', '최대 54 Mbps'],
          ['IEEE 802.11b', '2.4 GHz ISM 대역', 'HR-DSSS (11-chip Barker + CCK)', '최대 11 Mbps'],
          ['IEEE 802.11g', '2.4 GHz ISM 대역', 'OFDM (802.11b와 하위 호환)', '최대 54 Mbps'],
          ['IEEE 802.11n', '2.4 GHz 및 5 GHz', 'MIMO (다중 안테나) + OFDM (채널 결합)', '최대 600 Mbps'],
        ],
      },
    },
  ],
  problems: [
    {
      code: 'P-7',
      question: 'IEEE 802.11 프레임에서 To DS = 1이고 From DS = 0일 때, Address 1, Address 2, Address 3에는 각각 어떤 MAC 주소가 기록되는가?',
      solution: '이동 지국(STA)이 AP를 향해 프레임을 보내는 경우이므로, Address 1에는 직전 수신자인 AP의 MAC 주소(BSSID), Address 2에는 송신자인 이동 지국(STA)의 MAC 주소, Address 3에는 유선 네트워크 너머에 있는 최종 목적지(DA)의 MAC 주소가 기록됩니다.',
    },
  ],
  LabComponent: WifiMacLab,
};