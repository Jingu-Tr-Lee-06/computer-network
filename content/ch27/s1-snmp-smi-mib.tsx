'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SnmpOidLab() {
  const [selectedOid, setSelectedOid] = useState('1.3.6.1.2.1.1');

  const oidNodes = [
    { oid: '1.3.6.1.2.1.1', name: 'system (sysDescr, sysUpTime)', desc: '장비 하드웨어/OS 설명, 가동 시간, 관리자 연락처 등 시스템 기본 정보' },
    { oid: '1.3.6.1.2.1.2', name: 'interfaces (ifNumber, ifTable)', desc: '라우터/스위치의 네트워크 인터페이스 개수, 속도, 송수신 바이트 및 오류 카운터' },
    { oid: '1.3.6.1.2.1.4', name: 'ip (ipInReceives, ipRoutingTable)', desc: 'IP 데이터그램 수신/전달 통계 및 라우팅 테이블 항목' },
    { oid: '1.3.6.1.2.1.6', name: 'tcp (tcpCurrEstab, tcpConnTable)', desc: '현재 ESTABLISHED 상태인 TCP 연결 수 및 TCP 세그먼트 재전송 통계' },
  ];

  const active = oidNodes.find((n) => n.oid === selectedOid) || oidNodes[0];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 27.2] SNMP MIB-II OBJECT IDENTIFIER (OID) TREE INSPECTOR (iso.org.dod.internet.mgmt.mib-2)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
        {oidNodes.map((node) => (
          <button
            key={node.oid}
            onClick={() => setSelectedOid(node.oid)}
            className={`px-2.5 py-1 border ${
              selectedOid === node.oid ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
            }`}
          >
            {node.oid}
          </button>
        ))}
      </div>

      <div className="p-3.5 border border-blue-200 bg-blue-50/40 font-mono text-xs space-y-1">
        <div className="text-blue-950 font-bold">선택된 MIB-II 객체: {active.name} ({active.oid})</div>
        <p className="font-sans text-neutral-700">{active.desc}</p>
      </div>
    </div>
  );
}

export const s27_1: SectionModule = {
  id: '27.1',
  sectionNum: '27.1 ~ 27.3',
  title: '네트워크 관리 (SNMP · SMI · MIB 구조 및 관리 PDU)',
  lead: '대규모 네트워크의 장비 상태 모니터링, 장애 감지, 성능 측정을 자동화하기 위한 인터넷 표준 네트워크 관리 프레임워크인 SNMP 아키텍처를 학습합니다.',
  subsections: [
    {
      subNum: '27.1 ~ 27.2',
      title: '관리자(Manager) · 에이전트(Agent) · SMI 및 MIB 계층 트리',
      paragraphs: [
        'SNMP(Simple Network Management Protocol)는 관리 스테이션에서 실행되는 관리자(Manager: 클라이언트)와 피관리 장치(라우터, 스위치, 서버) 내부에서 실행되는 에이전트(Agent: 서버) 간의 통신을 정의합니다.',
        'SNMP는 단독으로 동작하지 않고 두 가지 보조 표준과 결합합니다: SMI(Structure of Management Information: 관리 객체의 데이터 타입과 이름 명명 규칙 정의)와 MIB(Management Information Base: 각 에이전트가 유지해야 할 관리 변수들의 계층적 가상 데이터베이스). 모든 MIB-II 객체는 iso(1).org(3).dod(6).internet(1).mgmt(2).mib-2(1) 아래의 고유한 객체 식별자(OID)를 가집니다.',
      ],
    },
    {
      subNum: '27.3',
      title: 'SNMP PDU 유형 및 UDP 포트 번호 (161번 / 162번)',
      paragraphs: [
        'SNMP는 신뢰성보다 낮은 오버헤드와 실시간 폴링이 중요하므로 UDP를 사용합니다. 일반 요청·응답은 에이전트의 UDP 포트 161번을 사용하고, 에이전트가 장애 발생 시 관리자에게 비동기적으로 알리는 트랩(Trap) 메시지는 관리자의 UDP 포트 162번으로 전송합니다.',
      ],
      table: {
        headers: ['SNMP PDU 유형', '전송 방향', '핵심 기능'],
        rows: [
          ['GetRequest / GetNextRequest', 'Manager → Agent (UDP 161)', '특정 OID 변수 값 조회 및 테이블 순차 탐색'],
          ['GetBulkRequest (SNMPv2/v3)', 'Manager → Agent (UDP 161)', '대용량 라우팅 테이블 등의 연속된 여러 행 데이터를 한 번에 일괄 조회'],
          ['SetRequest', 'Manager → Agent (UDP 161)', '에이전트의 설정 변수 값을 원격으로 수정 (예: 인터페이스 비활성화)'],
          ['Response', 'Agent → Manager', '요청된 변수 값 또는 SetRequest 처리 결과를 반환'],
          ['Trap / InformRequest', 'Agent → Manager (UDP 162)', '장비 재부팅, 링크 다운 등 긴급 예외 상황을 에이전트가 능동적으로 즉시 통보'],
        ],
      },
    },
  ],
  LabComponent: SnmpOidLab,
};