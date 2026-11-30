'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function UdpPseudoChecksumLab() {
  const [srcPort, setSrcPort] = useState(52000);
  const [dstPort, setDstPort] = useState(53);
  const [dataBytes, setDataBytes] = useState(15); // 홀수 바이트 패딩 시연 가능

  const udpLen = 8 + dataBytes;
  // IPv4 Pseudoheader (10.0.0.1 -> 8.8.8.8, Proto=17, UDP Len) + UDP Header
  const words = [
    0x0a00, 0x0001, // Src IP: 10.0.0.1
    0x0808, 0x0808, // Dst IP: 8.8.8.8
    0x0011,         // Zero(8b) + Protocol 17(0x11)
    udpLen,         // UDP Total Length
    srcPort & 0xffff,
    dstPort & 0xffff,
    udpLen,
  ];
  const rawSum = words.reduce((a, b) => a + b, 0);
  const wrapped = (rawSum & 0xffff) + (rawSum >>> 16);
  const finalSum = (wrapped & 0xffff) + (wrapped >>> 16);
  const checksumHex = (~finalSum & 0xffff).toString(16).toUpperCase().padStart(4, '0');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 24.2] UDP 8-BYTE HEADER & IPv4 PSEUDOHEADER CHECKSUM CALCULATOR
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span>SrcPort:</span>
          <input
            type="number"
            min={1}
            max={65535}
            value={srcPort}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setSrcPort(Number(e.target.value))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
          <span>DstPort:</span>
          <input
            type="number"
            min={1}
            max={65535}
            value={dstPort}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setDstPort(Number(e.target.value))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
          />
          <span>Data(B):</span>
          <input
            type="number"
            min={0}
            max={1400}
            value={dataBytes}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setDataBytes(Math.max(0, Number(e.target.value)))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-dashed border-neutral-400 p-3 bg-neutral-50 space-y-1.5">
          <div className="text-[10px] text-neutral-500 font-bold">1. IPv4 PSEUDOHEADER (12 Bytes — 체크섬 계산용 가상 결합)</div>
          <div className="p-1.5 bg-white border border-neutral-200">Source IPv4: 10.0.0.1 (32 bits)</div>
          <div className="p-1.5 bg-white border border-neutral-200">Destination IPv4: 8.8.8.8 (32 bits)</div>
          <div className="p-1.5 bg-white border border-neutral-200">All 0s (8b) | Protocol: 17 (8b) | UDP Len: {udpLen}B (16b)</div>
        </div>

        <div className="border border-neutral-900 p-3 bg-white space-y-1.5">
          <div className="text-[10px] text-blue-600 font-bold">2. UDP USER DATAGRAM HEADER (8 Bytes 고정)</div>
          <div className="grid grid-cols-2 gap-1.5 text-center">
            <div className="p-2 bg-blue-50 border border-blue-200 font-bold">Src Port: {srcPort}</div>
            <div className="p-2 bg-blue-50 border border-blue-200 font-bold">Dst Port: {dstPort}</div>
            <div className="p-2 bg-neutral-50 border border-neutral-200">Total Length: {udpLen} B</div>
            <div className="p-2 bg-neutral-900 text-emerald-400 font-bold">Checksum: 0x{checksumHex}</div>
          </div>
          {dataBytes % 2 === 1 && (
            <div className="text-[10px] text-amber-700 font-sans">
              * 데이터 길이({dataBytes}B)가 홀수이므로 체크섬 계산 시 끝에 0x00 패딩 1바이트를 가상 추가합니다(전송은 안 함).
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const s24_1: SectionModule = {
  id: '24.1',
  sectionNum: '24.1 ~ 24.2',
  title: '사용자 데이터그램 프로토콜 (UDP: 8B 헤더 · 의사헤더 검사합 · 응용)',
  lead: 'UDP(User Datagram Protocol)는 비연결형, 비신뢰성 전송 프로토콜로, 프로세스 대 프로세스 통신과 선택적 오류 검사 외에 최소한의 오버헤드(8바이트 고정 헤더)만 추가합니다.',
  subsections: [
    {
      subNum: '24.2.1 ~ 24.2.3',
      title: 'UDP 8바이트 헤더 구조, 의사헤더(Pseudoheader) 검사합 및 적합 응용 분야',
      paragraphs: [
        'UDP 사용자 데이터그램은 출발지 포트(16b), 목적지 포트(16b), 전체 길이(16b: 헤더 8B + 데이터 길이), 검사합(16b)의 4개 필드(총 8바이트)로만 이루어집니다.',
        'UDP 검사합(IPv4에서는 선택적이며 미사용 시 0x0000 기록, IPv6에서는 필수)은 UDP 헤더와 데이터뿐만 아니라 IP 헤더에서 추출한 12바이트 의사헤더(Pseudoheader: 출발지 IP, 목적지 IP, 0패딩, 프로토콜 번호 17, UDP 길이)를 포함해 16비트 1의 보수 연산으로 계산합니다. 이는 하위 IP 계층에서 목적지 IP가 손상되어 엉뚱한 호스트로 배달되는 오류까지 검출하기 위함입니다.',
      ],
      bullets: [
        { label: 'UDP를 선호하는 대표 응용', text: '1) 단순 요청-응답 통신(DNS 질의, SNMP, DHCP), 2) 자체 흐름·오류 제어를 내장한 응용(TFTP), 3) 실시간 멀티미디어 스트리밍 및 VoIP(재전송 지연보다 약간의 손실 허용이 유리), 4) 멀티캐스트 통신(TCP는 1:1 연결만 지원하므로 멀티캐스트 불가).' },
      ],
      formula: 'UDP Total Length = 8 Bytes (Header) + Data Length   |   의사헤더 포함 16비트 1의 보수 Checksum',
    },
  ],
  LabComponent: UdpPseudoChecksumLab,
};