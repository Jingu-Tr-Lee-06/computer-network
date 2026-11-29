'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const v = Number(p);
    if (v < 0 || v > 255) return null;
    num = (num << 8) | v;
  }
  return num >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function CidrAndNatLab() {
  const [ipStr, setIpStr] = useState('167.199.170.82'); // 교재 예제 18.5 원문
  const [prefix, setPrefix] = useState(27);

  // NAPT 세션 테이블 실습 상태
  const [natSessions, setNatSessions] = useState([
    { privIp: '10.0.0.1', privPort: 3345, extPort: 1400, dst: '25.8.3.2:80' },
  ]);
  const [selectedHost, setSelectedHost] = useState('10.0.0.2');

  const ipInt = ipToInt(ipStr) ?? (ipToInt('167.199.170.82') as number);
  const mask = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
  const netAddr = (ipInt & mask) >>> 0;
  const bcastAddr = (netAddr | (~mask >>> 0)) >>> 0;
  const blockSize = Math.pow(2, 32 - prefix);

  const addNaptSession = () => {
    const nextExtPort = 1400 + natSessions.length;
    const randPrivPort = 4000 + Math.floor(Math.random() * 5000);
    setNatSessions((prev) => [
      ...prev.slice(-3),
      { privIp: selectedHost, privPort: randPrivPort, extPort: nextExtPort, dst: '142.250.190.46:443' },
    ]);
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. CIDR 블록 계산기 (교재 예제 18.5 모델) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 18.4.3] CIDR BLOCK CALCULATOR (교재 예제 18.5: 167.199.170.82/27)
          </span>
          <div className="flex items-center gap-2 font-mono text-xs">
            <input
              type="text"
              value={ipStr}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setIpStr(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-36 select-text"
            />
            <span>/</span>
            <input
              type="number"
              min={8}
              max={30}
              value={prefix}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setPrefix(Math.min(30, Math.max(8, Number(e.target.value))))}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-14 select-text"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 font-mono text-xs">
          <div className="border border-blue-200 bg-blue-50/40 p-2.5">
            <div className="text-[10px] text-blue-700 font-bold">첫 번째 주소 (네트워크)</div>
            <div className="font-bold text-neutral-900 mt-0.5">{intToIp(netAddr)}</div>
          </div>
          <div className="border border-neutral-200 bg-[#FCFCFD] p-2.5">
            <div className="text-[10px] text-neutral-400">마지막 주소 (브로드캐스트)</div>
            <div className="font-bold text-neutral-900 mt-0.5">{intToIp(bcastAddr)}</div>
          </div>
          <div className="border border-neutral-200 bg-[#FCFCFD] p-2.5">
            <div className="text-[10px] text-neutral-400">서브넷 마스크</div>
            <div className="font-bold text-neutral-900 mt-0.5">{intToIp(mask)}</div>
          </div>
          <div className="border border-neutral-900 bg-neutral-900 text-white p-2.5">
            <div className="text-[10px] text-neutral-400">블록 크기 (2^(32-n))</div>
            <div className="font-bold text-emerald-400 mt-0.5">{blockSize.toLocaleString()}개 (가용 {Math.max(0, blockSize - 2)})</div>
          </div>
        </div>
      </div>

      {/* 2. NAPT (포트 주소 변환) 매핑 테이블 실습 */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs">
          <span className="font-bold text-neutral-900">
            [LAB 18.4.5] NAPT (NETWORK ADDRESS & PORT TRANSLATION — 공인 IP: 200.24.5.8)
          </span>
          <div className="flex items-center gap-1.5">
            <select
              value={selectedHost}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSelectedHost(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50"
            >
              <option value="10.0.0.1">Host 1 (10.0.0.1)</option>
              <option value="10.0.0.2">Host 2 (10.0.0.2)</option>
              <option value="10.0.0.3">Host 3 (10.0.0.3)</option>
            </select>
            <button onClick={addNaptSession} className="px-2.5 py-1 bg-neutral-900 text-white font-bold">
              + OUTBOUND SESSION
            </button>
          </div>
        </div>

        <table className="w-full text-left font-mono text-xs border border-neutral-200">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
              <th className="py-1.5 px-3">사설 IP : 내부 포트</th>
              <th className="py-1.5 px-3">공인 IP : 변환 외부 포트</th>
              <th className="py-1.5 px-3">외부 목적지 서버</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {natSessions.map((s, idx) => (
              <tr key={idx}>
                <td className="py-1.5 px-3">{s.privIp}:{s.privPort}</td>
                <td className="py-1.5 px-3 text-blue-600 font-bold">200.24.5.8:{s.extPort}</td>
                <td className="py-1.5 px-3 text-neutral-600">{s.dst}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const s18_2: SectionModule = {
  id: '18.2',
  sectionNum: '18.4',
  title: 'IPv4 주소 지정 (클래스풀 · CIDR 서브넷팅 · DHCP · NAT)',
  lead: '32비트 IPv4 주소 공간(2³² ≈ 43억 개)의 할당 체계인 클래스 기반 주소지정과 클래스 없는(CIDR) 주소지정, 그리고 동적 할당(DHCP) 및 사설 주소 변환(NAT)을 상세히 학습합니다.',
  subsections: [
    {
      subNum: '18.4.1 ~ 18.4.3',
      title: '클래스풀(Classful) 대 클래스리스(CIDR) 주소 지정 및 서브넷 설계 3대 규칙',
      paragraphs: [
        '초기 클래스풀 주소 지정은 첫 바이트 비트 패턴에 따라 A(0~, /8), B(10~, /16), C(110~, /24), D(1110~, 멀티캐스트), E(1111~, 예약)로 고정 분할하여 심각한 주소 낭비를 초래했습니다. 이를 해결한 클래스리스(CIDR) 주소 지정은 임의의 접두사 길이(/n)를 사용합니다.',
        '기관에 할당된 큰 주소 블록을 여러 서브넷으로 분할할 때는 다음 3가지 규칙을 반드시 지켜야 합니다: (1) 각 서브넷의 주소 개수는 2의 거듭제곱이어야 한다. (2) 각 서브넷의 접두사 길이는 n_sub = 32 - log₂(서브넷 크기)로 구한다. (3) 각 서브넷의 시작 주소는 해당 서브넷 크기로 정확히 나누어떨어져야 한다(따라서 큰 서브넷 블록부터 먼저 할당해야 합니다).',
      ],
      formula: '첫 주소(네트워크) = IP AND Mask   |   마지막 주소(브로드캐스트) = IP OR (NOT Mask)   |   주소 수 = 2^(32 - n)',
    },
    {
      subNum: '18.4.4 ~ 18.4.5',
      title: '동적 호스트 구성 프로토콜 (DHCP) 및 네트워크 주소 변환 (NAT)',
      paragraphs: [
        'DHCP(UDP 포트 67/68 사용)는 호스트가 네트워크에 접속할 때 IP 주소, 서브넷 마스크, 기본 게이트웨이 라우터 IP, DNS 서버 IP를 자동으로 임대(Lease)해 주는 플러그-앤-플레이 프로토콜로, DHCPDISCOVER(브로드캐스트) → DHCPOFFER → DHCPREQUEST(브로드캐스트) → DHCPACK의 4단계(DORA)로 동작합니다.',
        'NAT(Network Address Translation)는 내부 사설망(10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)과 외부 인터넷 사이에 위치한 라우터가 사설 IP를 소수의 공인 IP로 변환해 IPv4 고갈을 완화합니다. 다수의 사설 호스트가 단 1개의 공인 IP를 공유하기 위해 전송층 포트 번호까지 함께 변환하는 방식을 NAPT(PAT)라 합니다.',
      ],
    },
  ],
  examples: [
    {
      title: '예제 18.5 — CIDR 블록의 첫 번째 주소, 마지막 주소 및 총 주소 개수 산출',
      problem: '한 블록의 주소 중 하나가 167.199.170.82/27이다. 이 블록의 주소 개수, 첫 번째 주소, 마지막 주소를 구하시오.',
      solutionSteps: [
        '접두사 길이 n = 27이므로 블록 내 총 주소 개수 N = 2^(32 - 27) = 2^5 = 32개입니다.',
        '마지막 옥텟 82를 32의 배수 구간으로 나누면 [0~31], [32~63], [64~95] 중 세 번째 블록(64 시작)에 속합니다.',
        '첫 번째 주소 = 167.199.170.64/27, 마지막 주소 = 64 + 32 - 1 = 95 → 167.199.170.95/27입니다.',
      ],
      answer: '주소 개수 32개, 첫 번째 주소 167.199.170.64/27, 마지막 주소 167.199.170.95/27입니다.',
    },
  ],
  LabComponent: CidrAndNatLab,
};