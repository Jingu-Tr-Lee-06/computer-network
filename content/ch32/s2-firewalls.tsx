'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function FirewallAclLab() {
  const [dstPort, setDstPort] = useState(23);

  const rules = [
    { id: 1, action: 'DENY', proto: 'TCP', dstPort: 23, reason: 'Telnet(23) 평문 원격 접속 전면 차단' },
    { id: 2, action: 'PERMIT', proto: 'TCP', dstPort: 443, reason: 'HTTPS(443) 웹 서버 트래픽 허용' },
    { id: 3, action: 'PERMIT', proto: 'TCP', dstPort: 22, reason: 'SSH(22) 관리자 보안 접속 허용' },
    { id: 4, action: 'DENY', proto: 'ANY', dstPort: 0, reason: 'Implicit Default Deny (명시적 허용 외 모든 트래픽 차단)' },
  ];

  const matched = rules.find((r) => r.dstPort === dstPort) || rules[3];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 32.4] PACKET-FILTER FIREWALL ACL TOP-DOWN RULE MATCHING
        </span>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span>유입 패킷 목적지 포트 테스트:</span>
          {[23, 22, 443, 80, 3389].map((pt) => (
            <button
              key={pt}
              onClick={() => setDstPort(pt)}
              className={`px-2.5 py-1 border ${
                dstPort === pt ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              TCP :{pt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs items-center">
        <div className="md:col-span-8 border border-neutral-200 divide-y divide-neutral-100">
          {rules.map((r) => {
            const hit = matched.id === r.id;
            return (
              <div
                key={r.id}
                className={`px-3 py-2 flex justify-between items-center ${
                  hit ? 'bg-blue-50 font-bold text-blue-950' : 'text-neutral-500'
                }`}
              >
                <span>Rule #{r.id}: {r.action} {r.proto} {r.dstPort ? `Port ${r.dstPort}` : '*'}</span>
                <span className="font-sans text-[11px]">{r.reason}</span>
              </div>
            );
          })}
        </div>

        <div
          className={`md:col-span-4 p-4 border text-center ${
            matched.action === 'PERMIT'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
              : 'border-red-300 bg-red-50 text-red-700'
          }`}
        >
          <div className="text-[10px]">방화벽 판정 (TCP :{dstPort})</div>
          <div className="text-lg font-bold mt-1">{matched.action}</div>
          <div className="font-sans text-[11px] mt-1">매칭 규칙: Rule #{matched.id}</div>
        </div>
      </div>
    </div>
  );
}

export const s32_2: SectionModule = {
  id: '32.2',
  sectionNum: '32.4',
  title: '방화벽 (패킷 필터 방화벽 · 상태 추적 방화벽 · 프록시 방화벽)',
  lead: '방화벽(Firewall)은 신뢰할 수 있는 내부 사설 네트워크와 신뢰할 수 없는 외부 인터넷 사이에 배치되어 보안 정책(ACL)에 따라 트래픽을 통제·격리하는 경계 보안 장치입니다.',
  subsections: [
    {
      subNum: '32.4.1 ~ 32.4.2',
      title: '패킷 필터 방화벽 (Stateless / Stateful) 대 프록시 방화벽 (Application Gateway)',
      paragraphs: [
        '패킷 필터 방화벽은 라우터에서 동작하며 네트워크층(IP 주소, 프로토콜)과 전송층(TCP/UDP 포트 번호, SYN/ACK 플래그) 헤더만 검사합니다. 상태 비저장(Stateless) 필터는 각 패킷을 독립적으로 검사하지만, 상태 추적(Stateful) 패킷 필터는 활성 TCP 세션 테이블을 유지하여 내부에서 먼저 시작한 요청에 대한 정상 응답 패킷만 동적으로 허용합니다.',
        '프록시 방화벽(Proxy Firewall / Application Gateway)은 7계층(응용층)까지 패킷 페이로드 내용을 심층 검사하며, 외부 클라이언트와 내부 서버가 직접 TCP 연결을 맺지 못하도록 중간에서 대리(Proxy) 연결을 중계해 내부 네트워크 구조를 완벽히 은닉합니다.',
      ],
    },
  ],
  LabComponent: FirewallAclLab,
};