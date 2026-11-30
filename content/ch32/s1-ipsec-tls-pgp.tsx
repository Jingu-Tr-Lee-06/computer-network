'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function IpsecModeLab() {
  const [mode, setMode] = useState<'TUNNEL' | 'TRANSPORT'>('TUNNEL');
  const [protocol, setProtocol] = useState<'ESP' | 'AH'>('ESP');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 32.1] IPSec ENCAPSULATION INSPECTOR (AH vs. ESP × TRANSPORT vs. TUNNEL MODE)
        </span>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {(['ESP', 'AH'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setProtocol(p)}
              className={`px-2.5 py-1 border ${
                protocol === p ? 'border-blue-600 bg-blue-600 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {p} ({p === 'ESP' ? '기밀성+무결성' : '무결성 전용'})
            </button>
          ))}
          {(['TUNNEL', 'TRANSPORT'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 border ${
                mode === m ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {m === 'TUNNEL' ? '터널 모드 (VPN)' : '전송 모드 (Host-to-Host)'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap border border-neutral-900 font-mono text-xs text-center">
        {mode === 'TUNNEL' && (
          <div className="px-3 py-2.5 bg-neutral-900 text-white font-bold border-r border-neutral-700">
            새 IP 헤더<br /><span className="text-[10px] font-normal text-neutral-300">(보안 게이트웨이 간)</span>
          </div>
        )}
        <div className="px-3 py-2.5 bg-blue-600 text-white font-bold border-r border-blue-500">
          {protocol} 헤더
        </div>
        <div
          className={`px-3 py-2.5 font-semibold border-r border-neutral-300 ${
            mode === 'TUNNEL' && protocol === 'ESP'
              ? 'bg-emerald-50 text-emerald-950'
              : 'bg-neutral-100 text-neutral-800'
          }`}
        >
          원본 IP 헤더<br />
          <span className="text-[10px] font-normal">
            {mode === 'TUNNEL' && protocol === 'ESP' ? '(암호화 보호됨)' : '(비암호화)'}
          </span>
        </div>
        <div
          className={`flex-1 px-3 py-2.5 font-bold ${
            protocol === 'ESP' ? 'bg-emerald-50 text-emerald-950' : 'bg-white text-neutral-900'
          }`}
        >
          TCP/UDP + Payload<br />
          <span className="text-[10px] font-normal">
            {protocol === 'ESP' ? '(암호화 + 인증 보호)' : '(무결성 인증만 보호, 평문)'}
          </span>
        </div>
        {protocol === 'ESP' && (
          <div className="px-3 py-2.5 bg-amber-50 text-amber-950 font-semibold border-l border-neutral-300">
            ESP 트레일러 + ICV
          </div>
        )}
      </div>
    </div>
  );
}

export const s32_1: SectionModule = {
  id: '32.1',
  sectionNum: '32.1 ~ 32.3',
  title: '계층별 보안 프로토콜: IPSec (네트워크층) · TLS (전송층) · PGP (응용층)',
  lead: 'TCP/IP 프로토콜 스택의 각 계층에서 통신 데이터를 보호하기 위해 설계된 3대 표준 보안 프로토콜인 IPSec, SSL/TLS, PGP/S/MIME의 동작 방식과 보호 범위를 학습합니다.',
  subsections: [
    {
      subNum: '32.1',
      title: '네트워크 계층 보안 (IPSec): AH 대 ESP 및 전송 모드 대 터널 모드',
      paragraphs: [
        'IPSec은 IP 계층에서 패킷 단위의 보안(SA: Security Association 및 보안 정책 데이터베이스 SPD 기반)을 제공합니다. 인증 헤더(AH: Protocol 51)는 발신지 인증과 데이터 무결성만 제공하며 암호화(기밀성)는 지원하지 않는 반면, 캡슐화 보안 페이로드(ESP: Protocol 50)는 기밀성(암호화)과 무결성·인증을 모두 제공합니다.',
        '전송 모드(Transport Mode)는 두 종단 호스트 사이에서 원본 IP 헤더 뒤에 AH/ESP 헤더를 삽입해 페이로드만 보호하며, 터널 모드(Tunnel Mode)는 두 라우터(VPN 게이트웨이) 사이에서 원본 IP 데이터그램 전체(원본 IP 헤더 포함)를 암호화해 숨기고 바깥에 새로운 IP 헤더를 덧붙여 사설망 간 안전한 VPN 터널을 구축합니다(키 교환은 IKE 프로토콜 사용).',
      ],
    },
    {
      subNum: '32.2 ~ 32.3',
      title: '전송층 보안 (SSL / TLS) 및 전자우편 보안 (PGP · S/MIME)',
      paragraphs: [
        'SSL/TLS(HTTPS 등에서 사용)는 신뢰성 있는 TCP 위에서 응용 계층 데이터를 보호하며, 4개의 하위 프로토콜(Handshake 프로토콜: 암호 스위트 협상·X.509 인증서 검증·마스터 비밀키 교환, ChangeCipherSpec, Alert, Record 프로토콜: 단편화·압축·HMAC 추가·대칭키 암호화)로 구성됩니다.',
        '응용 계층 전자우편 보안인 PGP(Pretty Good Privacy: 분산 신뢰 웹 Web of Trust 기반)와 S/MIME(계층적 CA 인증서 기반)은 한 번만 쓰는 일회용 세션 키(Session Key)로 본문을 대칭키 암호화한 뒤, 그 세션 키를 수신자의 공개키로 암호화해 함께 붙이는 디지털 봉투(Digital Envelope) 기법을 사용합니다.',
      ],
    },
  ],
  LabComponent: IpsecModeLab,
};