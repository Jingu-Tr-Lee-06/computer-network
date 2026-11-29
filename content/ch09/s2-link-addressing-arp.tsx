'use client';

import React, { useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function EndToEndAddressingLab({ step, setStep, isPlaying }: TopicLabProps) {
  const hops = [
    {
      label: 'Step 0: Alice 송신 준비 (ARP로 R1의 MAC L2 획득)',
      desc: 'Alice(N1, L1)가 Bob(N8, L8)에게 보낼 패킷을 만듭니다. 목적지 N8이 다른 네트워크에 있으므로 라우팅 테이블에서 다음 홉 R1(N2)을 찾고, ARP로 R1의 링크 주소 L2를 알아내 프레임 헤더에 기록합니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L1', dstLink: 'L2', posX: 100, node: 'Alice',
    },
    {
      label: 'Step 1: LAN 1 전송 (Alice → Router R1)',
      desc: '프레임이 LAN 1을 통과합니다. 목적지 MAC L2를 가진 R1만 프레임을 수신하여 역캡슐화합니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L1', dstLink: 'L2', posX: 245, node: 'LAN1',
    },
    {
      label: 'Step 2: Router R1 링크 헤더 교체 (L1→L2 폐기, L4→L5 생성)',
      desc: 'R1이 IP 헤더의 목적지 N8을 확인해 다음 홉 R2로 보내기로 결정하고, 새로운 링크 계층 헤더(Src: L4, Dst: L5)를 씌워 재캡슐화합니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L4', dstLink: 'L5', posX: 390, node: 'R1',
    },
    {
      label: 'Step 3: Point-to-Point WAN 전송 (R1 → Router R2)',
      desc: 'WAN 구간을 이동하는 동안 네트워크 계층의 종단간 주소(N1 → N8)는 변하지 않습니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L4', dstLink: 'L5', posX: 535, node: 'WAN',
    },
    {
      label: 'Step 4: Router R2 링크 헤더 교체 (L7 → L8)',
      desc: 'R2가 최종 목적지 Bob(N8)이 연결된 LAN 2를 확인하고 ARP 캐시에서 Bob의 MAC 주소 L8을 조회해 새 프레임(Src: L7, Dst: L8)을 생성합니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L7', dstLink: 'L8', posX: 680, node: 'R2',
    },
    {
      label: 'Step 5: 최종 목적지 Bob 도착',
      desc: 'Bob(N8, L8)이 자신의 MAC(L8)과 IP(N8)가 일치함을 확인하고 상위 계층으로 데이터를 전달합니다.',
      srcNet: 'N1', dstNet: 'N8', srcLink: 'L7', dstLink: 'L8', posX: 820, node: 'Bob',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % hops.length), 1700);
    return () => clearInterval(id);
  }, [isPlaying, setStep, hops.length]);

  const idx = step % hops.length;
  const cur = hops[idx];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 9.2.3] END-TO-END PACKET DELIVERY (FIGURE 9.10) — STEP {idx + 1}/6
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {hops.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`w-6 h-6 border ${
                idx === i ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 920 265" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
        <line x1="100" y1="70" x2="390" y2="70" stroke="#D4D4D8" strokeWidth="2" />
        <line x1="390" y1="70" x2="680" y2="70" stroke="#D4D4D8" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="680" y1="70" x2="820" y2="70" stroke="#D4D4D8" strokeWidth="2" />

        {[
          { name: 'Alice', net: 'N1', link: 'L1', x: 50, key: 'Alice' },
          { name: 'Router R1', net: 'N2 | N3', link: 'L2 | L4', x: 335, key: 'R1' },
          { name: 'Router R2', net: 'N6 | N7', link: 'L5 | L7', x: 625, key: 'R2' },
          { name: 'Bob', net: 'N8', link: 'L8', x: 770, key: 'Bob' },
        ].map((n) => (
          <g key={n.name} transform={`translate(${n.x}, 40)`}>
            <rect
              width="110"
              height="60"
              fill="#FFFFFF"
              stroke={cur.node === n.key ? '#2563EB' : '#A1A1AA'}
              strokeWidth={cur.node === n.key ? '2' : '1.2'}
            />
            <text x="55" y="20" textAnchor="middle" className="fill-neutral-900 text-[11px] font-bold">{n.name}</text>
            <text x="55" y="36" textAnchor="middle" className="fill-neutral-600 text-[10px] font-mono">Net: {n.net}</text>
            <text x="55" y="51" textAnchor="middle" className="fill-blue-600 text-[10px] font-mono">Link: {n.link}</text>
          </g>
        ))}

        <g style={{ transform: `translateX(${cur.posX - 100}px)`, transition: 'transform 0.5s ease' }}>
          <line x1="100" y1="100" x2="100" y2="140" stroke="#18181B" strokeDasharray="3 2" />
          <g transform="translate(15, 140)">
            <rect width="175" height="96" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
            <rect x="6" y="8" width="163" height="36" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="12" y="22" className="fill-blue-800 text-[9px] font-mono font-bold">L2 MAC (홉마다 교체)</text>
            <text x="12" y="36" className="fill-blue-950 text-[11px] font-mono">Dst: {cur.dstLink} | Src: {cur.srcLink}</text>

            <rect x="6" y="50" width="163" height="36" fill="#FAFAFA" stroke="#D4D4D8" />
            <text x="12" y="64" className="fill-neutral-600 text-[9px] font-mono font-bold">L3 IP (종단간 고정)</text>
            <text x="12" y="78" className="fill-neutral-900 text-[11px] font-mono">Src: {cur.srcNet} → Dst: {cur.dstNet}</text>
          </g>
        </g>
      </svg>

      <p className="text-xs text-neutral-700 leading-relaxed">{cur.desc}</p>
    </div>
  );
}

export const s9_2: SectionModule = {
  id: '9.2',
  sectionNum: '9.2',
  title: '링크 계층 주소지정 및 주소 변환 프로토콜 (ARP)',
  lead: '비연결형 인터넷에서 데이터그램을 전달하려면 종단간 논리적 IP 주소 외에 현재 링크의 다음 홉을 식별하는 지역 링크 계층 주소(MAC)가 반드시 필요합니다.',
  subsections: [
    {
      subNum: '9.2.1',
      title: '세 종류의 링크 계층 주소 (Unicast · Multicast · Broadcast)',
      paragraphs: [
        '이더넷과 같은 링크 계층 프로토콜은 6바이트(48비트, 12자리 16진수) MAC 주소를 사용하며 세 가지 주소 유형을 정의합니다.',
      ],
      bullets: [
        { label: '유니캐스트 주소 (Unicast)', text: '링크 상의 단 하나의 특정 수신자 NIC를 정의합니다. 첫 번째 바이트의 최하위 비트(LSB)가 0(짝수)입니다(예: A4:6E:F4:59:83:AB).' },
        { label: '멀티캐스트 주소 (Multicast)', text: '링크 상의 특정 그룹에 속한 다수의 수신자를 정의합니다. 첫 번째 바이트의 최하위 비트(LSB)가 1(홀수)입니다(예: A5:6E:F4:59:83:AB).' },
        { label: '브로드캐스트 주소 (Broadcast)', text: '현재 로컬 링크에 연결된 모든 호스트와 라우터에게 전달되는 주소로, 48비트 전체가 1인 FF:FF:FF:FF:FF:FF를 사용합니다(로컬 링크 범위로만 제한).' },
      ],
    },
    {
      subNum: '9.2.2',
      title: '주소 변환 프로토콜 (ARP: Address Resolution Protocol)',
      paragraphs: [
        '송신 노드가 다음 홉의 IP 주소(라우팅 테이블에서 조회)만 알고 링크 계층 MAC 주소를 모를 때 ARP를 사용합니다.',
        '1) 송신자는 "이 IP 주소를 가진 노드의 MAC 주소는 무엇인가?"라는 ARP 요청(ARP Request) 패킷을 브로드캐스트(FF:FF:FF:FF:FF:FF)로 전송합니다(요청 패킷 내 목적지 하드웨어 주소 필드는 00:00:00:00:00:00으로 채움). 2) 해당 IP를 가진 대상 노드만 자신의 MAC 주소를 담은 ARP 응답(ARP Reply) 패킷을 유니캐스트로 직접 회신합니다. 3) 송신자는 얻은 (IP, MAC) 매핑을 일정 시간(TTL) 동안 ARP 캐시 테이블에 저장해 재사용합니다.',
      ],
      formula: 'IPv4 + 이더넷 환경에서의 ARP 패킷 크기 = 28 Bytes (이더넷 프레임 페이로드 최소 46B를 맞추기 위해 18B 패딩 추가)',
    },
  ],
  problems: [
    {
      code: 'Q-8 / Q-13',
      question: 'ARP 요청 프레임의 목적지 MAC 주소는 왜 브로드캐스트(FF:FF:FF:FF:FF:FF)인 반면, ARP 요청 메시지 내부의 목적지 하드웨어 주소 필드는 왜 모두 0으로 채워지는가?',
      solution: '송신자는 대상 노드의 MAC 주소를 아직 모르기 때문에 네트워크 상의 모든 노드가 요청을 받아보도록 프레임 헤더의 목적지 MAC을 브로드캐스트로 설정합니다. 동시에 ARP 패킷 본문의 "목적지 하드웨어 주소" 칸은 바로 그 값을 채워달라는 빈칸(미지수)이므로 0으로 초기화하여 보냅니다.',
    },
    {
      code: 'P-5',
      question: '시스템 B에서 ARP 프로그램이 동작하지 않거나 비활성화되어 있다면 어떤 일이 발생하는가?',
      solution: '시스템 A가 보낸 ARP 요청 브로드캐스트에 대해 B가 ARP 응답을 생성하지 못하므로, A는 B의 링크 계층 MAC 주소를 알아낼 수 없어 프레임을 조립하지 못하고 패킷을 폐기(전송 실패)하게 됩니다.',
    },
  ],
  LabComponent: EndToEndAddressingLab,
};