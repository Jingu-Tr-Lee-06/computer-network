'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

const STACK = [
  { id: 'APP', name: '5. Application Layer', pdu: 'Message', addr: 'Names (URL / E-mail)' },
  { id: 'TRANS', name: '4. Transport Layer', pdu: 'Segment / User Datagram', addr: 'Port Numbers (16-bit)' },
  { id: 'NET', name: '3. Network Layer', pdu: 'Datagram', addr: 'Logical IP Address (32/128-bit)' },
  { id: 'LINK', name: '2. Data-Link Layer', pdu: 'Frame', addr: 'Link-Layer MAC Address (48-bit)' },
  { id: 'PHY', name: '1. Physical Layer', pdu: 'Bits', addr: 'Electromagnetic Signal' },
];

function textToBinary(text: string): string {
  if (!text) return '00000000';
  return text
    .split('')
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

function TcpIpEncapsulationLab({ step, setStep, isPlaying }: TopicLabProps) {
  const [payload, setPayload] = useState('HTTP GET');
  const total = 10;
  const cur = step % total;

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % total), 1400);
    return () => clearInterval(id);
  }, [isPlaying, setStep]);

  const isSender = cur <= 4;
  const activeIdx = cur <= 4 ? cur : cur === 5 ? 4 : 9 - cur;
  const activeLayer = STACK[activeIdx];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 2.2.4] ENCAPSULATION & DECAPSULATION STEPPER (STEP {cur + 1}/10)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500">MESSAGE:</span>
          <input
            type="text"
            value={payload}
            maxLength={14}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setPayload(e.target.value)}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-32 select-text"
          />
        </div>
      </div>

      {/* 호스트 - 스위치 - 라우터 - 호스트 계층 비교 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 font-mono text-xs">
        <div className="md:col-span-5 border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1">
          <div className="text-[10px] font-bold text-neutral-500 mb-1.5">SOURCE HOST (5 Layers)</div>
          {STACK.map((st, idx) => {
            const on = isSender && activeIdx === idx;
            return (
              <div
                key={st.id}
                onClick={() => setStep(idx)}
                className={`px-2.5 py-1.5 border cursor-pointer flex justify-between ${
                  on ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200 bg-white'
                }`}
              >
                <span>{st.name}</span>
                <span className="text-[10px] opacity-75">{st.pdu.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>

        <div className="md:col-span-2 flex flex-col justify-end gap-1.5 text-center">
          <div className="border border-neutral-300 bg-neutral-50 p-2">
            <div className="text-[10px] font-bold">ROUTER</div>
            <div className="text-[9px] text-blue-600">L1 ~ L3 처리</div>
          </div>
          <div className="border border-neutral-300 bg-neutral-50 p-2">
            <div className="text-[10px] font-bold">L2 SWITCH</div>
            <div className="text-[9px] text-emerald-600">L1 ~ L2 처리</div>
          </div>
        </div>

        <div className="md:col-span-5 border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1">
          <div className="text-[10px] font-bold text-neutral-500 mb-1.5">DESTINATION HOST (5 Layers)</div>
          {STACK.map((st, idx) => {
            const on = !isSender && cur !== 5 && activeIdx === idx;
            return (
              <div
                key={st.id}
                onClick={() => setStep(9 - idx)}
                className={`px-2.5 py-1.5 border cursor-pointer flex justify-between ${
                  on ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200 bg-white'
                }`}
              >
                <span>{st.name}</span>
                <span className="text-[10px] opacity-75">{st.pdu.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 조립된 PDU 시각화 */}
      <div className="pt-2">
        <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1.5">
          <span>PDU: <strong className="text-neutral-900">{activeLayer.pdu}</strong></span>
          <span>ADDRESS: {activeLayer.addr}</span>
        </div>
        {activeIdx === 4 ? (
          <div className="p-2.5 bg-neutral-900 text-emerald-400 font-mono text-xs overflow-x-auto">
            {textToBinary(payload)}
          </div>
        ) : (
          <div className="flex flex-wrap border border-neutral-900 font-mono text-xs text-center">
            {activeIdx >= 3 && <div className="px-3 py-2 bg-amber-50 border-r border-neutral-300 font-bold">H2 (MAC)</div>}
            {activeIdx >= 2 && <div className="px-3 py-2 bg-emerald-50 border-r border-neutral-300 font-bold">H3 (IP)</div>}
            {activeIdx >= 1 && <div className="px-3 py-2 bg-blue-50 border-r border-neutral-300 font-bold">H4 (Port)</div>}
            <div className="flex-1 px-3 py-2 bg-white font-bold">Payload: &quot;{payload}&quot;</div>
            {activeIdx >= 3 && <div className="px-3 py-2 bg-amber-50 border-l border-neutral-300 font-bold">T2 (CRC)</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export const s2_2: SectionModule = {
  id: '2.2',
  sectionNum: '2.2',
  title: 'TCP/IP 프로토콜 그룹 (TCP/IP Protocol Suite)',
  lead: 'TCP/IP는 현재 인터넷에서 사용하는 계층적 프로토콜 집합입니다. 원래 4개의 소프트웨어 계층으로 정의되었으나, 현재는 물리층을 포함한 5계층 모델로 간주됩니다.',
  subsections: [
    {
      subNum: '2.2.1 ~ 2.2.3',
      title: '계층적 구조와 5개 계층의 역할 및 중간 장치 지원 범위',
      paragraphs: [
        '각 상위 계층 프로토콜은 하나 이상의 하위 계층 프로토콜이 제공하는 서비스 지원을 받습니다. 인터넷을 구성하는 장치 유형에 따라 관여하는 계층의 수가 다릅니다.',
        '종단 호스트(Host)는 5개 계층 전체를 처리하지만, 라우터(Router)는 물리·데이터링크·네트워크의 3개 계층까지만 처리하며, 링크층 교환기(Switch)는 물리·데이터링크의 2개 계층만 처리합니다(스위치는 패킷의 객체 내용을 변경하지 않습니다).',
      ],
      table: {
        headers: ['계층 번호 및 명칭', '전달 범위 (Delivery)', '패킷(PDU) 명칭', '사용 주소 체계', '대표 프로토콜'],
        rows: [
          ['5. 응용층 (Application)', '프로세스 ↔ 프로세스', '메시지 (Message)', '이름 (도메인, 이메일)', 'HTTP, SMTP, FTP, DNS, SSH, SNMP'],
          ['4. 전송층 (Transport)', '프로세스 ↔ 프로세스 (종단간)', '세그먼트 (TCP) / 사용자 데이터그램 (UDP)', '포트 번호 (16-bit)', 'TCP, UDP, SCTP'],
          ['3. 네트워크층 (Network)', '호스트 ↔ 호스트', '데이터그램 (Datagram)', '논리적 주소 (IPv4/IPv6)', 'IP, ICMP, ARP, IGMP'],
          ['2. 데이터링크층 (Data-Link)', '노드 ↔ 노드 (홉간)', '프레임 (Frame)', '링크 계층 주소 (MAC)', 'Ethernet, Wi-Fi, PPP, HDLC'],
          ['1. 물리층 (Physical)', '링크 건너편 비트 전송', '비트 (Bits)', '전기/광학 신호', '신호 부호화 및 변조 규격'],
        ],
      },
    },
    {
      subNum: '2.2.4 ~ 2.2.6',
      title: '캡슐화/역캡슐화, 주소 지정 및 다중화/역다중화',
      paragraphs: [
        '캡슐화(Encapsulation)는 송신 호스트에서 상위 계층 데이터가 하위 계층으로 내려가며 각 계층의 헤더(데이터링크층에서는 트레일러 포함)가 덧붙여지는 과정입니다. 수신 호스트에서는 반대로 헤더를 벗겨내며 오류를 확인하는 역캡슐화(Decapsulation)가 일어납니다.',
        '다중화(Multiplexing)는 상위 계층의 여러 프로토콜(예: TCP, UDP, ICMP)로부터 온 패킷을 한 계층(예: IP)에서 캡슐화하는 것이며, 역다중화(Demultiplexing)는 수신측에서 헤더의 프로토콜 번호(Protocol Field)나 포트 번호를 보고 올바른 상위 프로토콜로 분배하는 과정입니다.',
      ],
      formula: '프로토콜 효율(Efficiency) = (응용층 순수 메시지 크기) / (물리층으로 최종 전송되는 전체 바이트 수)',
    },
  ],
  examples: [
    {
      title: '예제 (연습문제 P-6) — 5계층 프로토콜 스택의 전송 효율 계산',
      problem: '한 시스템에서 5가지 프로토콜 계층을 사용한다. 응용 프로그램이 150바이트의 메시지를 생성하고 각 층(5번째 계층과 1번째 계층을 포함)이 데이터 단위에 20바이트의 헤더를 추가한다면, 시스템의 효율(응용층 바이트 대 전송된 바이트 수의 비)은 얼마인가?',
      solutionSteps: [
        '응용층 원본 메시지 크기 = 150 bytes.',
        '5개 계층 각각 20바이트씩 헤더를 추가하므로 총 헤더 오버헤드 = 5 × 20 = 100 bytes.',
        '물리층에서 최종 전송되는 전체 바이트 수 = 150 + 100 = 250 bytes.',
      ],
      answer: '효율 = 150 / 250 = 0.6 (60%)입니다.',
    },
  ],
  problems: [
    {
      code: 'P-3',
      question: '인터넷에서 우리가 LAN 기술을 새로운 것으로 변화시킨다. TCP/IP 프로토콜의 어떤 계층이 변화되어야 하는가?',
      solution: '물리층(1계층)과 데이터링크층(2계층)만 변경되어야 합니다. 네트워크층(IP) 이상의 상위 계층은 하위 LAN 기술 변화와 무관하게 그대로 동작합니다.',
    },
    {
      code: 'P-10',
      question: 'IP 프로토콜이 전송층 패킷을 역캡슐화할 때, UDP나 TCP 같은 상위 계층 프로토콜의 어디로 전달되어야 하는지 어떻게 알 수 있는가?',
      solution: 'IPv4 데이터그램 헤더 내의 8비트 프로토콜(Protocol) 필드 값(예: TCP = 6, UDP = 17, ICMP = 1)을 확인하여 올바른 상위 프로토콜로 역다중화합니다.',
    },
  ],
  LabComponent: TcpIpEncapsulationLab,
};