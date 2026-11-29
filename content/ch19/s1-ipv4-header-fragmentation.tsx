'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function Ipv4FragmentationLab() {
  const [totalDatagramBytes, setTotalDatagramBytes] = useState(4000); // 교재 예제 19.3 원문: 4000B
  const [mtuBytes, setMtuBytes] = useState(1420);                     // 헤더 20B + 페이로드 1400B

  const headerLen = 20;
  const origPayload = Math.max(8, totalDatagramBytes - headerLen);
  const maxFragPayload = Math.max(8, Math.floor((mtuBytes - headerLen) / 8) * 8);

  const fragments: { idx: number; totalLen: number; payloadLen: number; mf: number; offset: number }[] = [];
  let remaining = origPayload;
  let byteOffset = 0;
  let idx = 1;

  while (remaining > 0 && idx <= 12) {
    const chunk = Math.min(remaining, maxFragPayload);
    remaining -= chunk;
    fragments.push({
      idx,
      totalLen: headerLen + chunk,
      payloadLen: chunk,
      mf: remaining > 0 ? 1 : 0,
      offset: byteOffset / 8,
    });
    byteOffset += chunk;
    idx++;
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 19.1.2] IPv4 DATAGRAM FRAGMENTATION & 8-BYTE OFFSET CALCULATOR (예제 19.3 모델)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>전체 크기(B):</span>
          <input
            type="number"
            min={40}
            max={12000}
            value={totalDatagramBytes}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setTotalDatagramBytes(Math.max(40, Number(e.target.value)))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
          <span>링크 MTU(B):</span>
          <input
            type="number"
            min={68}
            max={9000}
            value={mtuBytes}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setMtuBytes(Math.max(68, Number(e.target.value)))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
        </div>
      </div>

      <div className="text-xs font-mono text-neutral-600">
        원본 페이로드: <strong>{origPayload}B</strong> | 단편당 최대 페이로드(8의 배수 내림):{' '}
        <strong className="text-blue-600">{maxFragPayload}B</strong>
      </div>

      <div className="overflow-x-auto border border-neutral-200">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
              <th className="py-1.5 px-3">FRAGMENT #</th>
              <th className="py-1.5 px-3">TOTAL LENGTH</th>
              <th className="py-1.5 px-3">PAYLOAD (8의 배수)</th>
              <th className="py-1.5 px-3">MF FLAG</th>
              <th className="py-1.5 px-3">FRAGMENT OFFSET (÷ 8)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {fragments.map((f) => (
              <tr key={f.idx}>
                <td className="py-1.5 px-3 font-bold">Fragment #{f.idx}</td>
                <td className="py-1.5 px-3">{f.totalLen} B</td>
                <td className="py-1.5 px-3 text-blue-600 font-bold">{f.payloadLen} B</td>
                <td className="py-1.5 px-3">{f.mf === 1 ? 'MF = 1 (계속)' : 'MF = 0 (마지막)'}</td>
                <td className="py-1.5 px-3 font-bold">{f.offset} (바이트 위치 {f.offset * 8})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const s19_1: SectionModule = {
  id: '19.1',
  sectionNum: '19.1',
  title: '인터넷 프로토콜 (IPv4 헤더 형식 · 단편화 · IPv4 보안)',
  lead: 'IPv4는 TCP/IP 프로토콜 그룹의 핵심 전송 메커니즘으로, 가변 길이(20~60바이트) 헤더를 가진 데이터그램을 정의하며 하위 링크의 MTU 한계를 극복하기 위한 단편화를 수행합니다.',
  subsections: [
    {
      subNum: '19.1.1',
      title: 'IPv4 데이터그램 헤더(20~60 바이트) 핵심 필드 분석',
      paragraphs: [
        'IPv4 데이터그램의 최대 전체 길이는 16비트 Total Length 필드에 의해 65,535바이트로 제한됩니다.',
      ],
      table: {
        headers: ['헤더 필드 (비트 수)', '핵심 역할 및 값 해석'],
        rows: [
          ['VER (4b) / HLEN (4b)', '버전(4) 및 헤더 길이(4바이트 워드 단위: 최소 5 → 20B, 최대 15 → 60B)'],
          ['Total Length (16b)', '헤더 + 데이터를 합친 전체 데이터그램 바이트 길이 (최대 65,535B)'],
          ['Identification (16b)', '송신 호스트가 발신 데이터그램마다 부여하는 고유 식별 번호(단편화 시 모든 단편이 동일 값 공유)'],
          ['Flags (3b: R, DF, MF)', 'DF(Don’t Fragment)=1이면 단편화 금지(MTU 초과 시 폐기 후 ICMP 오류 회신), MF(More Fragments)=1이면 뒤에 단편이 더 있음을 표시'],
          ['Fragment Offset (13b)', '원본 데이터그램 데이터 영역의 시작점으로부터 현재 단편의 상대 위치를 8바이트(64비트) 단위로 표시'],
          ['TTL (8b: Time-to-Live)', '라우팅 루프 방지를 위한 최대 홉 제한. 라우터를 지날 때마다 1씩 감소하며 0이 되면 폐기 후 ICMP 시간 초과 메시지 발송'],
          ['Protocol (8b)', '역다중화를 위한 상위 계층 프로토콜 번호 (ICMP=1, IGMP=2, TCP=6, UDP=17, OSPF=89)'],
          ['Header Checksum (16b)', '오직 IP 헤더(20~60B)에 대해서만 1의 보수 검사합 계산. 라우터마다 TTL이 1 줄어들므로 매 홉마다 재계산 필요'],
        ],
      },
      formula: '단편 Offset = (첫 바이트 순서 번호) / 8   |   데이터그램 페이로드 크기 = Total Length - (HLEN × 4)',
    },
    {
      subNum: '19.1.2 ~ 19.1.4',
      title: 'IP 단편화(Fragmentation) 규칙 및 IPv4 보안 취약점',
      paragraphs: [
        '데이터그램이 다음 홉 링크의 최대 전송 단위(MTU)보다 크면 라우터(또는 송신 호스트)가 이를 여러 단편으로 분할합니다. 단편 오프셋이 8바이트 단위로 표현되므로 마지막 단편을 제외한 모든 단편의 데이터 크기는 반드시 8의 배수여야 합니다. 재조립(Reassembly)은 중간 라우터가 아닌 최종 목적지 호스트에서만 수행됩니다.',
        '원래 IPv4에는 보안 기능이 내장되어 있지 않아 패킷 도청(Packet Sniffing), 패킷 변조(Packet Modification), 그리고 발신지 IP 주소를 위조하는 IP 스푸핑(IP Spoofing) 공격에 취약하며 이를 보완하기 위해 IPSec(32장)이 개발되었습니다.',
      ],
    },
  ],
  examples: [
    {
      title: '예제 19.3 — 전체 길이 4,000바이트 데이터그램의 단편화 계산',
      problem: '전체 길이가 4,000바이트(헤더 20B + 데이터 3,980B)인 IPv4 데이터그램이 MTU = 1,420바이트인 링크를 통과할 때 생성되는 각 단편의 전체 길이, MF 플래그, 단편 오프셋을 구하시오.',
      solutionSteps: [
        '단편당 최대 데이터 크기 = MTU - 헤더(20B) = 1,400바이트(8의 배수이므로 그대로 사용).',
        '단편 1: 데이터 1,400B(0~1399), 전체 길이 1,420B, MF = 1, Offset = 0 / 8 = 0.',
        '단편 2: 데이터 1,400B(1400~2799), 전체 길이 1,420B, MF = 1, Offset = 1400 / 8 = 175.',
        '단편 3: 남은 데이터 1,180B(2800~3979), 전체 길이 1,200B, MF = 0(마지막), Offset = 2800 / 8 = 350.',
      ],
      answer: '총 3개의 단편으로 분할되며 Offset은 각각 0, 175, 350입니다.',
    },
  ],
  LabComponent: Ipv4FragmentationLab,
};