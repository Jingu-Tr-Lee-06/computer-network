'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function PppAuthLab() {
  const [authProtocol, setAuthProtocol] = useState<'CHAP' | 'PAP'>('CHAP');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 11.4.4] PPP AUTHENTICATION HANDSHAKE (PAP 2-WAY vs. CHAP 3-WAY)
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button
            onClick={() => setAuthProtocol('CHAP')}
            className={`px-2.5 py-1 border ${
              authProtocol === 'CHAP' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            CHAP (0xC223 · 3-Way 해시)
          </button>
          <button
            onClick={() => setAuthProtocol('PAP')}
            className={`px-2.5 py-1 border ${
              authProtocol === 'PAP' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            PAP (0xC023 · 2-Way 평문)
          </button>
        </div>
      </div>

      {authProtocol === 'CHAP' ? (
        <div className="space-y-2 font-mono text-xs">
          <div className="p-2.5 border border-blue-200 bg-blue-50/40">
            <strong>1. Authenticator(ISP) → Peer(User): Challenge 패킷</strong> — 매번 새로운 난수(Challenge Value) 전송
          </div>
          <div className="p-2.5 border border-neutral-300 bg-white">
            <strong>2. Peer(User) → Authenticator(ISP): Response 패킷</strong> — Hash(Challenge + Shared Secret) 결과값만 전송 (비밀번호 노출 없음)
          </div>
          <div className="p-2.5 border border-emerald-300 bg-emerald-50/50 text-emerald-900 font-bold">
            3. Authenticator(ISP) → Peer(User): Success / Failure 패킷 — 자체 해시 계산값과 대조 후 인증 승인
          </div>
        </div>
      ) : (
        <div className="space-y-2 font-mono text-xs">
          <div className="p-2.5 border border-red-200 bg-red-50/50 text-red-900">
            <strong>1. Peer(User) → Authenticator(ISP): Authenticate-Request</strong> — 사용자 ID와 비밀번호를 암호화 없이 평문(Cleartext)으로 직접 전송 (도청 취약)
          </div>
          <div className="p-2.5 border border-neutral-300 bg-white">
            <strong>2. Authenticator(ISP) → Peer(User): Authenticate-Ack / Nak</strong> — 서버 DB와 일치 시 승인 회신
          </div>
        </div>
      )}
    </div>
  );
}

export const s11_4: SectionModule = {
  id: '11.4',
  sectionNum: '11.2.3 & 11.4.4',
  title: '피기배킹(Piggybacking) 및 PPP 인증 프로토콜 (PAP 대 CHAP)',
  lead: '양방향 프레임 전송 효율을 높이는 피기배킹 기법과 PPP 링크 설정 직후 수행되는 사용자 인증 프로토콜 PAP 및 CHAP의 보안성 차이를 학습합니다.',
  subsections: [
    {
      subNum: '11.2.3',
      title: '피기배킹 (Piggybacking)의 동작 원리',
      paragraphs: [
        '전이중 양방향 통신에서 지국 A가 지국 B로 데이터 프레임을 보낼 때, 별도의 단독 ACK 프레임을 보내는 대신 데이터 프레임 헤더에 B로부터 앞서 받은 프레임에 대한 확인응답 번호(ackNo)를 함께 실어 보내는 기법입니다. 대역폭 오버헤드를 줄이고 확인응답 프레임 처리 비용을 절감합니다.',
      ],
    },
    {
      subNum: '11.4.4',
      title: 'PPP 인증 프로토콜: PAP (0xC023) 대 CHAP (0xC223)',
      paragraphs: [
        'PPP에서는 LCP 협상 단계에서 인증 사용 여부가 합의되면 네트워크층(IPCP) 구성 전에 인증 단계를 거칩니다. PAP는 2단계 평문 전송 방식으로 재전송 공격과 도청에 취약한 반면, CHAP는 3단계 도전자-응답 해시 방식을 사용하여 비밀번호가 회선을 통해 절대 전송되지 않으며 연결 중에도 주기적으로 재인증할 수 있습니다.',
      ],
    },
  ],
  LabComponent: PppAuthLab,
};