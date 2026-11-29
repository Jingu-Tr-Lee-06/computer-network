'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function VlanTaggingLab() {
  const [vlanId, setVlanId] = useState<number>(10);
  const [isTrunkLink, setIsTrunkLink] = useState<boolean>(true);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 17.2] IEEE 802.1Q VLAN TRUNK TAGGING INSPECTOR (4-BYTE TAG)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>VLAN ID:</span>
          {[10, 20, 30].map((v) => (
            <button
              key={v}
              onClick={() => setVlanId(v)}
              className={`px-2.5 py-1 border ${
                vlanId === v ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              VLAN {v}
            </button>
          ))}
          <button
            onClick={() => setIsTrunkLink((t) => !t)}
            className={`px-2.5 py-1 border ${
              isTrunkLink ? 'border-blue-600 bg-blue-600 text-white' : 'border-neutral-300 bg-neutral-50'
            }`}
          >
            {isTrunkLink ? 'Trunk Link (Tagged)' : 'Access Link (Untagged)'}
          </button>
        </div>
      </div>

      {/* 이더넷 프레임 내 802.1Q 4바이트 태그 삽입 시각화 */}
      <div className="flex flex-wrap border border-neutral-900 font-mono text-[11px] text-center">
        <div className="p-2 bg-neutral-100 border-r border-neutral-300">Dst MAC (6B)</div>
        <div className="p-2 bg-neutral-100 border-r border-neutral-300">Src MAC (6B)</div>
        {isTrunkLink && (
          <div className="p-2 bg-blue-600 text-white font-bold border-r border-blue-500">
            802.1Q Tag (4B)<br />
            <span className="text-[9px] font-normal">TPID: 0x8100 | VID: {vlanId}</span>
          </div>
        )}
        <div className="p-2 bg-neutral-50 border-r border-neutral-300">Type/Len (2B)</div>
        <div className="flex-1 p-2 bg-white border-r border-neutral-300 font-bold">Payload (46~1500B)</div>
        <div className="p-2 bg-amber-50">CRC-32 (4B)</div>
      </div>

      <p className="text-xs text-neutral-600">
        {isTrunkLink
          ? `스위치 간 트렁크 링크(Trunk Link)를 지날 때는 출발지 MAC 뒤에 4바이트 IEEE 802.1Q 태그(TPID 0x8100 + 12비트 VLAN ID = ${vlanId})가 삽입되어 어느 가상 LAN 소속인지 식별합니다.`
          : '호스트와 스위치 간 액세스 링크(Access Link)에서는 802.1Q 태그가 제거된 표준 이더넷 프레임으로 전달되므로 호스트 NIC는 VLAN 존재를 알 필요가 없습니다.'}
      </p>
    </div>
  );
}

export const s17_2: SectionModule = {
  id: '17.2',
  sectionNum: '17.2',
  title: '가상 LAN (VLAN: 멤버십 기준 및 IEEE 802.1Q 트렁킹)',
  lead: '가상 LAN(VLAN)은 물리적 배선 위치와 무관하게 스위칭 소프트웨어를 사용하여 하나의 물리적 LAN을 여러 개의 논리적 브로드캐스트 도메인으로 분할하는 기술입니다.',
  subsections: [
    {
      subNum: '17.2.1 ~ 17.2.3',
      title: 'VLAN의 장점, 멤버십 설정 기준 및 IEEE 802.1Q 프레임 태깅',
      paragraphs: [
        'VLAN을 사용하면 물리적 케이블을 재배선하지 않고도 부서 이동·조직 개편을 소프트웨어 설정만으로 처리할 수 있으며, 브로드캐스트 트래픽이 동일 VLAN 내부로만 격리되어 네트워크 보안과 대역폭 효율이 크게 향상됩니다. 서로 다른 VLAN 간의 통신은 반드시 3계층 라우터(Inter-VLAN Routing)를 거쳐야 합니다.',
        'VLAN 멤버십은 스위치 포트 번호(Port-based), 호스트 MAC 주소, IP 주소, 또는 조합으로 지정할 수 있으며, 여러 스위치에 걸쳐 확장된 VLAN 트래픽을 단일 링크로 다중화 전송하기 위해 IEEE 802.1Q 표준(4바이트 태그, 12비트 VID로 최대 4,094개 VLAN 구분)을 사용합니다.',
      ],
    },
  ],
  LabComponent: VlanTaggingLab,
};