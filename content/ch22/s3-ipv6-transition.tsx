'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function Ipv6TransitionLab() {
  const [strategy, setStrategy] = useState<'DUAL_STACK' | 'TUNNELING' | 'TRANSLATION'>('TUNNELING');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 22.4] IPv4 → IPv6 TRANSITION STRATEGIES INSPECTOR
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {(['DUAL_STACK', 'TUNNELING', 'TRANSLATION'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStrategy(s)}
              className={`px-2.5 py-1 border ${
                strategy === s ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {s === 'DUAL_STACK' ? '1. 이중 스택' : s === 'TUNNELING' ? '2. 터널링 (6in4)' : '3. 헤더 변환 (NAT64)'}
            </button>
          ))}
        </div>
      </div>

      {strategy === 'DUAL_STACK' && (
        <div className="p-4 border border-neutral-200 bg-[#FCFCFD] font-mono text-xs space-y-2">
          <div className="font-bold text-neutral-900">이중 스택 (Dual Stack): 호스트/라우터에 IPv4와 IPv6 프로토콜 스택 동시 탑재</div>
          <p className="font-sans text-neutral-700">
            DNS 질의 시 상대방의 AAAA(IPv6) 레코드가 반환되면 IPv6 스택으로 통신하고, A(IPv4) 레코드만 반환되면 기존 IPv4 스택으로 통신합니다.
          </p>
        </div>
      )}

      {strategy === 'TUNNELING' && (
        <div className="space-y-2 font-mono text-xs">
          <div className="font-bold text-blue-700">터널링 (Tunneling): 두 IPv6 섬이 중간의 IPv4 전용 인터넷을 통과할 때 사용</div>
          <div className="flex flex-wrap border border-neutral-900 text-center">
            <div className="px-3 py-2.5 bg-neutral-900 text-white font-bold">
              외부 IPv4 헤더 (20B)<br /><span className="text-[10px] font-normal text-emerald-400">Protocol = 41 (IPv6)</span>
            </div>
            <div className="px-3 py-2.5 bg-blue-600 text-white font-bold">
              내부 IPv6 헤더 (40B)<br /><span className="text-[10px] font-normal">원본 IPv6 발신지/목적지</span>
            </div>
            <div className="flex-1 px-3 py-2.5 bg-white font-bold">TCP/UDP + Payload</div>
          </div>
        </div>
      )}

      {strategy === 'TRANSLATION' && (
        <div className="p-4 border border-amber-200 bg-amber-50/40 font-mono text-xs space-y-2">
          <div className="font-bold text-amber-900">헤더 변환 (Header Translation / NAT64): IPv6 전용 호스트와 IPv4 전용 호스트 간 직접 통신</div>
          <p className="font-sans text-neutral-700">
            경계 변환 라우터가 40바이트 IPv6 헤더의 필드를 20바이트 IPv4 헤더 형식으로 직접 번역하여 재작성합니다(옵션·Flow Label 등 일부 정보 손실 발생 가능).
          </p>
        </div>
      )}
    </div>
  );
}

export const s22_3: SectionModule = {
  id: '22.3',
  sectionNum: '22.4',
  title: 'IPv4에서 IPv6로의 전환 전략 (이중 스택 · 터널링 · 헤더 변환)',
  lead: '전 세계 인터넷의 모든 라우터와 호스트를 단 하루 만에 IPv6로 교체할 수 없으므로, IPv4와 IPv6가 장기간 공존하며 점진적으로 전환하기 위한 세 가지 전략이 사용됩니다.',
  subsections: [
    {
      subNum: '22.4.1 ~ 22.4.3',
      title: '이중 스택(Dual Stack), 터널링(Tunneling) 및 헤더 변환(Header Translation)',
      paragraphs: [
        '이중 스택(Dual Stack)은 노드가 IPv4와 IPv6 프로토콜 스택을 동시에 실행하며 DNS 응답(AAAA vs A)에 따라 버전을 선택하는 방식입니다.',
        '터널링(Tunneling)은 두 개의 IPv6 지역 망이 중간의 IPv4 백본 망을 건너 통신해야 할 때, 진입 경계 라우터가 IPv6 패킷 전체를 IPv4 데이터그램의 페이로드로 캡슐화(IPv4 헤더의 Protocol 필드 = 41)하여 전송하고 출구 경계 라우터에서 역캡슐화하는 기법입니다.',
        '헤더 변환(Header Translation)은 대부분의 인터넷이 IPv6로 전환된 후에도 남아 있는 IPv4 전용 시스템과 통신하기 위해 변환 라우터가 IPv6 헤더를 IPv4 헤더로 직접 매핑·변환하는 방식입니다.',
      ],
    },
  ],
  LabComponent: Ipv6TransitionLab,
};