'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function EthernetFrameAndEfficiencyLab() {
  const [payloadBytes, setPayloadBytes] = useState(32);
  const [paramA, setParamA] = useState(0.05); // a = T_p / T_fr

  const padBytes = Math.max(0, 46 - payloadBytes);
  const frameBytes = 18 + payloadBytes + padBytes; // Dst(6)+Src(6)+Type(2)+Data+Pad+CRC(4)
  // 표준 이더넷 효율 공식: Efficiency = 1 / (1 + 6.4 * a)
  const efficiencyPct = (1 / (1 + 6.4 * paramA)) * 100;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 13.2] IEEE 802.3 FRAME PADDING & CSMA/CD EFFICIENCY CALCULATOR
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>상위 데이터 크기(B):</span>
          <input
            type="number"
            min={1}
            max={1500}
            value={payloadBytes}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setPayloadBytes(Math.min(1500, Math.max(1, Number(e.target.value))))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
        </div>
      </div>

      {/* 이더넷 프레임 구조 블록 */}
      <div>
        <div className="flex flex-wrap border border-neutral-900 font-mono text-[11px] text-center">
          <div className="p-2 bg-neutral-100 border-r border-neutral-300">Preamble+SFD<br />(7B + 1B)</div>
          <div className="p-2 bg-blue-50 border-r border-neutral-300 font-bold">Dst MAC<br />(6B)</div>
          <div className="p-2 bg-blue-50 border-r border-neutral-300 font-bold">Src MAC<br />(6B)</div>
          <div className="p-2 bg-neutral-50 border-r border-neutral-300">Type/Len<br />(2B)</div>
          <div className="flex-1 p-2 bg-white border-r border-neutral-300 font-bold">
            Data ({payloadBytes}B) + Pad ({padBytes}B)<br />
            <span className="text-[10px] font-normal text-neutral-500">최소 46B ~ 최대 1500B</span>
          </div>
          <div className="p-2 bg-amber-50 font-bold">CRC-32<br />(4B)</div>
        </div>
        <div className="mt-1.5 text-xs font-mono text-neutral-600">
          최종 MAC 프레임 크기: <strong>{frameBytes} Bytes ({frameBytes * 8} bits)</strong>{' '}
          {padBytes > 0 && <span className="text-blue-600">→ 최소 64B(512 bits) 충족을 위해 {padBytes}B 패딩 삽입됨</span>}
        </div>
      </div>

      {/* 표준 이더넷 효율 계산기 (13.2.4절) */}
      <div className="pt-3 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span>비율 a (= T_p / T_fr):</span>
          <input
            type="range"
            min="0.01"
            max="0.5"
            step="0.01"
            value={paramA}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setParamA(parseFloat(e.target.value))}
            className="w-28 accent-neutral-900"
          />
          <strong>{paramA.toFixed(2)}</strong>
        </div>
        <div className="px-3 py-1.5 bg-neutral-900 text-white">
          표준 이더넷 효율 = 1 / (1 + 6.4a) = <strong className="text-emerald-400">{efficiencyPct.toFixed(1)}%</strong>
        </div>
      </div>
    </div>
  );
}

export const s13_1: SectionModule = {
  id: '13.1',
  sectionNum: '13.1 ~ 13.2',
  title: '이더넷 프로토콜 (IEEE 802) 및 표준 이더넷 (10 Mbps)',
  lead: 'IEEE 프로젝트 802는 데이터링크층을 논리적 연결 제어(LLC)와 매체 접근 제어(MAC) 두 부계층으로 나누었습니다. 표준 이더넷(10 Mbps)의 프레임 구조, 주소지정, 효율 및 물리 구현을 학습합니다.',
  subsections: [
    {
      subNum: '13.1 ~ 13.2.2',
      title: 'IEEE 802 부계층 구조 및 표준 이더넷 프레임(64 ~ 1518 바이트)',
      paragraphs: [
        'LLC(Logical Link Control) 부계층은 모든 IEEE LAN(이더넷, 토큰 링 등)에 대해 단일한 흐름·오류 제어 및 상위 계층 다중화 인터페이스를 제공하며, MAC 부계층은 각 LAN 고유의 매체 접근 방식(이더넷의 경우 1-지속성 CSMA/CD)과 프레임 조립을 담당합니다.',
        '이더넷 프레임은 물리층 동기화를 위한 프리앰블(7B: 10101010 패턴)과 SFD(1B: 10101011)로 시작하며, MAC 프레임 본체는 목적지 주소(6B) + 출발지 주소(6B) + 길이/유형(2B) + 데이터 및 패딩(46~1500B) + CRC-32(4B)로 구성되어 최소 64바이트(512비트), 최대 1518바이트의 길이를 가집니다.',
      ],
      formula: '표준 이더넷 효율 (Efficiency) = 1 / (1 + 6.4 × a)   (단, a = 전파시간 T_p / 프레임 전송시간 T_fr)',
    },
    {
      subNum: '13.2.5 ~ 13.2.6',
      title: '표준 이더넷 구현 규격 및 스위치 이더넷(Switched Ethernet)으로의 전환',
      paragraphs: [
        '표준 이더넷은 케이블 종류에 따라 10Base5(굵은 동축, 버스형, 500m), 10Base2(얇은 동축, 버스형, 185m), 10Base-T(UTP 꼬임쌍선, 허브 기반 성형, 100m, 맨체스터 부호화), 10Base-F(광섬유, 성형, 2000m)로 구현됩니다.',
        '이후 중앙 허브 대신 L2 스위치(링크 계층 교환기)를 도입하면서 각 포트가 독립된 충돌 영역(Collision Domain)을 갖게 되었고, 전이중(Full-Duplex) 모드로 전환되면서 물리적인 충돌이 완전히 사라져 CSMA/CD가 불필요해졌습니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'Q-5',
      question: '다음 주소 중 이더넷의 유니캐스트 목적지 주소로 사용될 수 없는 것은? (a) B7:7B:6C:DE:10:00  (b) 7B:AA:C1:23:45:32  (c) 7C:56:21:1A:DE:F4  (d) 83:32:21:21:4D:34',
      solution: '이더넷 MAC 주소는 첫 번째 바이트의 최하위 비트(LSB)가 0(짝수)이면 유니캐스트, 1(홀수)이면 멀티캐스트입니다. (a) B7(10110111), (b) 7B(01111011), (d) 83(10000011)은 모두 첫 바이트가 홀수이므로 멀티캐스트 주소이며 유니캐스트 목적지로 쓸 수 없습니다(유일한 유니캐스트는 7C가 짝수인 (c)입니다).',
    },
  ],
  LabComponent: EthernetFrameAndEfficiencyLab,
};