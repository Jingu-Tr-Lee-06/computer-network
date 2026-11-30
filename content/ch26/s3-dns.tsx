'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function DnsResolutionLab({ step, setStep, isPlaying }: TopicLabProps) {
  const [cacheHit, setCacheHit] = useState(false);

  const fullSteps = [
    { from: 'Host', to: 'Local DNS', msg: '1. [재귀 질의] www.example.com의 IP 요청 (UDP 53)' },
    { from: 'Local DNS', to: 'Root DNS', msg: '2. [반복 질의] Root 서버에게 질의' },
    { from: 'Root DNS', to: 'Local DNS', msg: '3. [응답] .com TLD 네임서버의 NS 및 A 레코드 반환' },
    { from: 'Local DNS', to: 'TLD DNS (.com)', msg: '4. [반복 질의] .com TLD 서버에게 질의' },
    { from: 'TLD DNS (.com)', to: 'Local DNS', msg: '5. [응답] example.com 권한(Authoritative) DNS 주소 반환' },
    { from: 'Local DNS', to: 'Authoritative DNS', msg: '6. [반복 질의] example.com 권한 서버에게 질의' },
    { from: 'Authoritative DNS', to: 'Local DNS', msg: '7. [응답] www.example.com → 93.184.216.34 (A 레코드, TTL)' },
    { from: 'Local DNS', to: 'Host', msg: '8. [최종 응답] 로컬 캐싱 후 호스트에게 IP 반환 완료' },
  ];

  const cachedSteps = [
    { from: 'Host', to: 'Local DNS', msg: '1. [재귀 질의] www.example.com의 IP 요청' },
    { from: 'Local DNS', to: 'Host', msg: '2. [캐시 적중 HIT] TTL 내 저장된 93.184.216.34 즉시 반환 (외부 질의 0회)' },
  ];

  const activeList = cacheHit ? cachedSteps : fullSteps;
  const idx = step % activeList.length;

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % activeList.length), 1300);
    return () => clearInterval(id);
  }, [isPlaying, setStep, activeList.length]);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 26.5] DNS RECURSIVE & ITERATIVE RESOLUTION FLOW ({idx + 1}/{activeList.length})
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button
            onClick={() => {
              setCacheHit(false);
              setStep(0);
            }}
            className={`px-2.5 py-1 border ${
              !cacheHit ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
            }`}
          >
            CACHE MISS (8단계 전체 질의)
          </button>
          <button
            onClick={() => {
              setCacheHit(true);
              setStep(0);
            }}
            className={`px-2.5 py-1 border ${
              cacheHit ? 'border-blue-600 bg-blue-600 text-white font-bold' : 'border-neutral-200'
            }`}
          >
            CACHE HIT (2단계 즉시 응답)
          </button>
        </div>
      </div>

      <div className="space-y-1.5 font-mono text-xs">
        {activeList.map((item, i) => {
          const isCur = i === idx;
          return (
            <div
              key={i}
              onClick={() => setStep(i)}
              className={`p-2 border cursor-pointer flex justify-between items-center ${
                isCur
                  ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold'
                  : i < idx
                  ? 'border-neutral-200 bg-neutral-50 text-neutral-600'
                  : 'border-neutral-100 text-neutral-400'
              }`}
            >
              <span>{item.msg}</span>
              <span className="text-[10px] px-1.5 py-0.5 bg-white border border-neutral-200">
                {item.from} → {item.to}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const s26_3: SectionModule = {
  id: '26.3',
  sectionNum: '26.5',
  title: '도메인 네임 시스템 (DNS: 계층 구조 · 질의 방식 · 리소스 레코드)',
  lead: 'DNS(Domain Name System)는 사람이 읽기 쉬운 도메인 이름(예: www.example.com)을 기계가 라우팅할 수 있는 IP 주소로 변환하는 분산 계층형 데이터베이스 시스템으로, UDP(질의/응답) 및 TCP(영역 전송) 포트 53번을 사용합니다.',
  subsections: [
    {
      subNum: '26.5.1 ~ 26.5.4',
      title: '계층적 네임스페이스, 재귀적 대 반복적 질의, 그리고 DNS 리소스 레코드(RR)',
      paragraphs: [
        'DNS 이름 공간은 최상위 루트(Root, 빈 문자열 ".") 아래에 최상위 도메인(TLD: .com, .org, .kr 등)과 기관별 권한(Authoritative) 도메인이 역트리(Inverted Tree) 계층을 이룹니다. 전체 도메인 이름(FQDN)은 최대 255바이트, 각 레이블은 최대 63바이트입니다.',
        '호스트가 로컬 DNS 서버에 보낼 때는 최종 답을 찾아달라는 재귀적 질의(Recursive Query)를 주로 사용하며, 로컬 DNS 서버가 Root → TLD → Authoritative 서버에 차례로 물어볼 때는 각 서버의 부하를 줄이기 위해 다음 서버의 참조 주소만 알려주는 반복적 질의(Iterative Query)를 사용합니다.',
      ],
      table: {
        headers: ['레코드 유형 (Type)', '정식 명칭', '매핑 내용 (Name → Value)'],
        rows: [
          ['A', 'Address (IPv4)', '호스트 도메인 이름 → 32비트 IPv4 주소 매핑'],
          ['AAAA', 'Quad-A Address (IPv6)', '호스트 도메인 이름 → 128비트 IPv6 주소 매핑'],
          ['NS', 'Name Server', '해당 도메인 영역(Zone)을 관리하는 권한 네임서버의 호스트 이름'],
          ['CNAME', 'Canonical Name', '별칭(Alias) 도메인 이름 → 정식(Canonical) 호스트 이름 매핑'],
          ['MX', 'Mail Exchanger', '해당 도메인의 전자우편을 수신할 메일 서버의 호스트 이름 및 우선순위'],
          ['PTR', 'Pointer (역방향 조회)', 'IP 주소(in-addr.arpa 형식) → 도메인 이름 역변환 매핑'],
        ],
      },
    },
  ],
  LabComponent: DnsResolutionLab,
};