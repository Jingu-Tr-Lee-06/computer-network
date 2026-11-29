'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function compressIpv6(raw: string): string {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned.includes('::')) return cleaned;
  const groups = cleaned.split(':');
  if (groups.length !== 8) return '유효한 8개 16진수 블록을 입력하세요';

  const stripped = groups.map((g) => g.replace(/^0+/, '') || '0');
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;

  stripped.forEach((g, idx) => {
    if (g === '0') {
      if (curStart === -1) curStart = idx;
      curLen++;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  });

  if (bestLen >= 2) {
    const left = stripped.slice(0, bestStart).join(':');
    const right = stripped.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
  }
  return stripped.join(':');
}

function Ipv6AddressingLab() {
  const [fullAddr, setFullAddr] = useState('FDEC:0000:0000:0000:0000:BBFF:0000:FFFF'); // 교재 예제 22.1 원문
  const [macInput, setMacInput] = useState('F5:A9:23:11:9B:E2');                         // 교재 예제 22.3 원문

  const macBytes = macInput
    .trim()
    .split(/[:-]/)
    .map((b) => parseInt(b, 16));
  const validMac = macBytes.length === 6 && macBytes.every((n) => !Number.isNaN(n) && n >= 0 && n <= 255);

  let eui64 = '유효한 48비트 MAC 주소를 입력하세요';
  if (validMac) {
    const flippedFirst = macBytes[0] ^ 0x02; // 7번째 비트(U/L 비트) 반전
    const hex = [flippedFirst, ...macBytes.slice(1)].map((b) => b.toString(16).toUpperCase().padStart(2, '0'));
    eui64 = `${hex[0]}${hex[1]}:${hex[2]}FF:FE${hex[3]}:${hex[4]}${hex[5]}`;
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. IPv6 0 생략 및 영 압축(::) 실습 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 22.1.1] IPv6 ZERO SUPPRESSION & COMPRESSION (교재 예제 22.1 모델)
          </span>
          <input
            type="text"
            value={fullAddr}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setFullAddr(e.target.value)}
            className="px-2 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-80 select-text"
          />
        </div>
        <div className="p-3 border border-blue-200 bg-blue-50/40 font-mono text-xs flex justify-between items-center">
          <span className="text-neutral-600">최단 축약 표기 (선행 0 제거 + 최장 연속 0 블록 1회 :: 압축):</span>
          <strong className="text-sm text-blue-950">{compressIpv6(fullAddr)}</strong>
        </div>
      </div>

      {/* 2. EUI-64 인터페이스 식별자 변환 실습 */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
          <span className="font-bold text-neutral-900">
            [LAB 22.1.3] 48-BIT MAC → 64-BIT EUI-64 INTERFACE ID (교재 예제 22.3 모델)
          </span>
          <input
            type="text"
            value={macInput}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setMacInput(e.target.value)}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-44 select-text"
          />
        </div>
        <div className="p-3 bg-neutral-900 text-white font-mono text-xs flex flex-wrap justify-between items-center gap-2">
          <span className="text-neutral-400">1) 첫 바이트 7번째 비트(U/L) 반전 + 2) 중앙 FF:FE 삽입</span>
          <strong className="text-sm text-emerald-400">EUI-64: {eui64}</strong>
        </div>
      </div>
    </div>
  );
}

export const s22_1: SectionModule = {
  id: '22.1',
  sectionNum: '22.1',
  title: 'IPv6 소개 및 128비트 주소 지정 (축약 규칙 · 주소 유형 · EUI-64)',
  lead: 'IPv4의 주소 고갈과 복잡한 헤더 구조 및 보안·QoS 부재를 근본적으로 해결하기 위해 설계된 IPv6는 128비트(2¹²⁸ ≈ 3.4 × 10³⁸개) 주소 공간을 제공합니다.',
  subsections: [
    {
      subNum: '22.1.1 ~ 22.1.2',
      title: '콜론 16진수 표기법, 축약 규칙 및 3대 주소 유형 (브로드캐스트 폐기)',
      paragraphs: [
        '128비트 IPv6 주소는 16비트씩 8개 그룹으로 나누어 각 그룹을 4자리 16진수로 쓰고 콜론(:)으로 구분합니다. 긴 주소를 줄이기 위해 (1) 각 그룹의 선행 0(Leading Zeros)을 생략하고, (2) 연속된 0000 그룹들을 이중 콜론(::)으로 대체합니다. 단, 모호성을 피하기 위해 이중 콜론(::)은 한 주소 내에서 단 한 번만 사용할 수 있습니다.',
        'IPv6는 브로드캐스트 주소를 완전히 없애고 멀티캐스트로 통합했으며, 세 가지 주소 유형을 정의합니다: 유니캐스트(Unicast: 1대1), 애니캐스트(Anycast: 동일 주소를 공유하는 노드 그룹 중 라우팅 거리가 가장 가까운 단 1개의 노드로 전달), 멀티캐스트(Multicast: 그룹 전체에 전달).',
      ],
      table: {
        headers: ['IPv6 주소 접두사 / 표기', '주소 유형 및 의미'],
        rows: [
          ['2000::/3', '전역 유니캐스트 주소 (Global Unicast: 64비트 네트워크 접두사 + 64비트 인터페이스 ID)'],
          ['FE80::/10', '링크-로컬 주소 (Link-Local: 단일 서브넷 내부 자동 구성용, 라우터 외부로 나가지 않음)'],
          ['::1/128', '루프백 주소 (Loopback: IPv4의 127.0.0.1에 해당)'],
          ['::/128', '미지정 주소 (Unspecified: 부팅 초기 IP 할당 전 출발지 주소로 사용)'],
          ['::FFFF:0:0/96', 'IPv4-매핑 IPv6 주소 (이중 스택 시스템에서 IPv4 주소를 IPv6 형식으로 표현)'],
          ['FF00::/8', '멀티캐스트 주소 (IPv4의 224.0.0.0/4 대체)'],
        ],
      },
    },
    {
      subNum: '22.1.3',
      title: 'EUI-64 인터페이스를 이용한 64비트 인터페이스 ID 자동 생성',
      paragraphs: [
        '호스트의 48비트 이더넷 MAC 주소를 64비트 인터페이스 ID로 자동 확장할 때는 (1) MAC 주소를 앞 24비트와 뒤 24비트로 나눈 뒤 중앙에 16비트 16진수 FFFE를 삽입하고, (2) 첫 번째 바이트의 왼쪽에서 7번째 비트(Universal/Local 비트)를 0에서 1로 반전(XOR 0x02)시킵니다.',
      ],
    },
  ],
  examples: [
    {
      title: '예제 22.1 — IPv6 주소의 선행 영 생략 및 영 압축(::)',
      problem: '128비트 IPv6 주소 FDEC:0000:0000:0000:0000:BBFF:0000:FFFF를 가장 간결한 형태로 축약하시오.',
      solutionSteps: [
        '1단계(선행 0 생략): FDEC:0:0:0:0:BBFF:0:FFFF.',
        '2단계(영 압축 :: 1회 적용): 연속된 0이 4개인 앞쪽 블록을 ::로 치환하고 뒤쪽의 단일 0은 그대로 둡니다.',
      ],
      answer: '최단 축약 표기는 FDEC::BBFF:0:FFFF입니다.',
    },
  ],
  LabComponent: Ipv6AddressingLab,
};