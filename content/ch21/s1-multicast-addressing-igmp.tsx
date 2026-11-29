'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function MulticastMacMapperLab() {
  const [ipStr, setIpStr] = useState('224.215.145.230'); // 교재 예제 21.1 원문 주소

  const parts = ipStr.trim().split('.').map(Number);
  const valid =
    parts.length === 4 &&
    parts.every((n) => !Number.isNaN(n) && n >= 0 && n <= 255) &&
    parts[0] >= 224 &&
    parts[0] <= 239;

  // IPv4 멀티캐스트 주소(Class D)의 하위 23비트를 이더넷 멀티캐스트 프리픽스 01:00:5E:00:00:00에 매핑
  const b1 = valid ? parts[1] & 0x7f : 0; // 두 번째 옥텟의 최상위 1비트(MSB) 제거 → 하위 7비트만 사용
  const b2 = valid ? parts[2] : 0;
  const b3 = valid ? parts[3] : 0;

  const toHex = (n: number) => n.toString(16).toUpperCase().padStart(2, '0');
  const macAddr = `01:00:5E:${toHex(b1)}:${toHex(b2)}:${toHex(b3)}`;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 21.1] IPv4 CLASS D MULTICAST TO ETHERNET MAC MAPPER (하위 23비트 매핑)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>Multicast IP (224~239):</span>
          <input
            type="text"
            value={ipStr}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setIpStr(e.target.value)}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-40 select-text"
          />
        </div>
      </div>

      {valid ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">IPv4 MULTICAST (32-bit, 상위 4비트 1110 고정)</div>
            <div className="text-sm font-bold text-neutral-900 mt-1">{ipStr}</div>
            <div className="text-[10px] text-neutral-500 mt-1">
              중간 5비트는 무시됨 → 32개의 서로 다른 멀티캐스트 IP가 동일 MAC 주소를 공유함
            </div>
          </div>
          <div className="border border-blue-200 bg-blue-50/40 p-3">
            <div className="text-[10px] text-blue-700 font-bold">MAPPED ETHERNET MAC (48-bit)</div>
            <div className="text-sm font-bold text-blue-950 mt-1">{macAddr}</div>
            <div className="text-[10px] text-neutral-600 mt-1">
              고정 접두사 01:00:5E (25비트) + IP 하위 23비트
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 border border-red-200 bg-red-50 text-xs font-mono text-red-700">
          유효한 Class D 멀티캐스트 IPv4 주소(첫 옥텟 224 ~ 239)를 입력하세요.
        </div>
      )}
    </div>
  );
}

export const s21_1: SectionModule = {
  id: '21.1',
  sectionNum: '21.1',
  title: '멀티캐스트 주소 지정 및 인터넷 그룹 관리 프로토콜 (IGMP)',
  lead: '멀티캐스트 통신은 단일 발신지가 인터넷 상의 특정 그룹(Group)에 가입한 다수의 수신자에게 패킷 1개만 발송하고, 네트워크 라우터들이 분기점에서 패킷을 복제해 전달하는 1-대-다(One-to-Many) 통신 방식입니다.',
  subsections: [
    {
      subNum: '21.1.1 ~ 21.1.2',
      title: '유니캐스트 · 브로드캐스트 · 멀티캐스트 비교 및 Class D 주소 매핑',
      paragraphs: [
        '유니캐스트(1:1)로 N명에게 동일 영상을 보내면 발신지가 N개의 패킷을 중복 송신해야 하고, 브로드캐스트(1:All)는 수신을 원치 않는 모든 호스트에 트래픽을 쏟아붓는 문제가 있습니다. 멀티캐스트(1:Group)는 224.0.0.0 ~ 239.255.255.255 범위(상위 4비트 1110 고정)의 IPv4 Class D 그룹 주소를 목적지로 사용합니다.',
        '이더넷 물리 망에서 멀티캐스트 프레임을 전달하기 위해 IANA는 01:00:5E:00:00:00 ~ 01:00:5E:7F:FF:FF 범위의 MAC 주소를 할당했습니다. IPv4 멀티캐스트 주소의 32비트 중 상위 4비트(1110)와 중간 5비트를 제외한 하위 23비트만 이더넷 MAC 주소의 하위 23비트에 복사되므로, 2⁵ = 32개의 서로 다른 멀티캐스트 IP가 하나의 MAC 주소를 공유합니다.',
      ],
      table: {
        headers: ['특수 멀티캐스트 주소', '용도 및 전달 범위'],
        rows: [
          ['224.0.0.1', '로컬 서브넷 내의 모든 시스템(호스트 및 라우터) 주소 (All Systems)'],
          ['224.0.0.2', '로컬 서브넷 내의 모든 멀티캐스트 라우터 주소 (All Routers)'],
          ['224.0.0.5 / 224.0.0.6', 'OSPF 모든 라우터 / OSPF 지정 라우터(DR) 전용 주소'],
          ['224.0.0.9 / 224.0.0.22', 'RIPv2 라우터 / IGMPv3 보고 메시지 수신 주소'],
        ],
      },
      formula: '이더넷 멀티캐스트 MAC = 01:00:5E + (IPv4 하위 23비트)   |   중복 매핑 비율 = 2⁵ = 32 : 1',
    },
    {
      subNum: '21.1.3',
      title: 'IGMP (Internet Group Management Protocol)',
      paragraphs: [
        'IGMP는 라우팅 프로토콜 자체가 아니라, 로컬 서브넷의 호스트와 직접 연결된 멀티캐스트 라우터 사이에서 어떤 그룹에 가입한 멤버가 존재하는지 정보를 교환하는 그룹 관리 프로토콜입니다(IP 데이터그램에 캡슐화, Protocol = 2, TTL = 1).',
        'IGMP는 질의(Query: 일반 질의, 그룹-특정 질의, 그룹-및-발신지-특정 질의)와 멤버십 보고(Membership Report) 메시지로 동작하며, 그룹 탈퇴 시에는 빈 그룹 레코드 보고를 보내 라우터가 불필요한 트래픽을 즉시 차단하도록 합니다.',
      ],
    },
  ],
  examples: [
    {
      title: '예제 21.1 — 멀티캐스트 IPv4 주소 224.215.145.230의 이더넷 MAC 주소 변환',
      problem: '멀티캐스트 IP 주소 224.215.145.230을 해당하는 48비트 이더넷 멀티캐스트 물리 주소로 변환하시오.',
      solutionSteps: [
        '첫 옥텟 224는 이더넷 접두사 01:00:5E로 대체됩니다.',
        '두 번째 옥텟 215(이진수 11010111)에서 최상위 1비트(1)를 버리고 하위 7비트(1010111 = 87 = 0x57)만 취합니다.',
        '세 번째 옥텟 145 = 0x91, 네 번째 옥텟 230 = 0xE6으로 변환합니다.',
      ],
      answer: '매핑된 이더넷 물리 주소는 01:00:5E:57:91:E6입니다.',
    },
  ],
  LabComponent: MulticastMacMapperLab,
};