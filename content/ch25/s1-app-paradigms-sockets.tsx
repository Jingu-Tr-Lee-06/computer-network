'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SocketApiLab() {
  const [proto, setProto] = useState<'TCP' | 'UDP'>('TCP');
  const [serverMode, setServerMode] = useState<'CONCURRENT' | 'ITERATIVE'>('CONCURRENT');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 25.2] SOCKET INTERFACE API & SERVER ARCHITECTURE INSPECTOR
        </span>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {(['TCP', 'UDP'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setProto(p)}
              className={`px-2.5 py-1 border ${
                proto === p ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {p === 'TCP' ? '연결-지향형 (SOCK_STREAM)' : '비연결형 (SOCK_DGRAM)'}
            </button>
          ))}
          {proto === 'TCP' && (
            <button
              onClick={() => setServerMode((m) => (m === 'CONCURRENT' ? 'ITERATIVE' : 'CONCURRENT'))}
              className="px-2.5 py-1 border border-blue-600 bg-blue-600 text-white font-bold"
            >
              {serverMode === 'CONCURRENT' ? '병행 서버 (Concurrent)' : '반복적 서버 (Iterative)'}
            </button>
          )}
        </div>
      </div>

      {proto === 'TCP' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1.5">
            <div className="text-[10px] text-neutral-400 font-bold">SERVER SYSTEM CALLS (TCP)</div>
            <div className="p-1.5 bg-white border border-neutral-200">1. <strong>socket()</strong> → 리스닝 소켓 디스크립터 생성</div>
            <div className="p-1.5 bg-white border border-neutral-200">2. <strong>bind()</strong> → Well-Known 포트 번호 할당</div>
            <div className="p-1.5 bg-white border border-neutral-200">3. <strong>listen()</strong> → 수동 개방(Passive Open) 및 대기 큐 생성</div>
            <div className="p-1.5 bg-blue-50 border border-blue-300 text-blue-950 font-bold">
              4. <strong>connSock = accept()</strong> → 연결 수락 및 통신 전용 새 소켓 반환
            </div>
            <div className="p-1.5 bg-white border border-neutral-200">
              5. {serverMode === 'CONCURRENT' ? '자식 프로세스/스레드 생성(fork) 후 recv()/send()' : '단일 프로세스가 순차적으로 recv()/send() 처리'}
            </div>
          </div>

          <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1.5">
            <div className="text-[10px] text-neutral-400 font-bold">CLIENT SYSTEM CALLS (TCP)</div>
            <div className="p-1.5 bg-white border border-neutral-200">1. <strong>socket()</strong> → 클라이언트 소켓 생성 (OS가 임시 포트 할당)</div>
            <div className="p-1.5 bg-blue-50 border border-blue-300 text-blue-950 font-bold">
              2. <strong>connect(ServerIP:Port)</strong> → 능동 개방(Active Open, 3-Way Handshake 수행)
            </div>
            <div className="p-1.5 bg-white border border-neutral-200">3. <strong>send() / recv()</strong> → 바이트 스트림 송수신</div>
            <div className="p-1.5 bg-white border border-neutral-200">4. <strong>close()</strong> → 연결 종료 (FIN 전송)</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1.5">
            <div className="text-[10px] text-neutral-400 font-bold">SERVER SYSTEM CALLS (UDP — listen/accept 없음)</div>
            <div className="p-1.5 bg-white border border-neutral-200">1. <strong>socket(SOCK_DGRAM)</strong> → 비연결 소켓 생성</div>
            <div className="p-1.5 bg-white border border-neutral-200">2. <strong>bind()</strong> → Well-Known 포트 바인딩</div>
            <div className="p-1.5 bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold">
              3. <strong>recvfrom() / sendto()</strong> → 매 데이터그램마다 상대방 소켓 주소를 명시해 송수신
            </div>
          </div>
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1.5">
            <div className="text-[10px] text-neutral-400 font-bold">CLIENT SYSTEM CALLS (UDP — connect 불필요)</div>
            <div className="p-1.5 bg-white border border-neutral-200">1. <strong>socket(SOCK_DGRAM)</strong> → 소켓 생성</div>
            <div className="p-1.5 bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold">
              2. <strong>sendto() / recvfrom()</strong> → 사전 연결 설정 없이 목적지 주소 지정 후 즉시 전송
            </div>
            <div className="p-1.5 bg-white border border-neutral-200">3. <strong>close()</strong> → 소켓 자원 해제</div>
          </div>
        </div>
      )}
    </div>
  );
}

export const s25_1: SectionModule = {
  id: '25.1',
  sectionNum: '25.1 ~ 25.2',
  title: '응용층 소개: 네트워크 패러다임 및 소켓 인터페이스 (Socket API)',
  lead: '응용층(Application Layer)은 사용자(사람 또는 소프트웨어)에게 직접 네트워크 서비스를 제공하는 최상위 계층으로, 하부 4개 계층과 달리 중간 라우터나 스위치에는 존재하지 않고 오직 종단 호스트에서만 실행됩니다.',
  subsections: [
    {
      subNum: '25.1.1 ~ 25.1.3',
      title: '두 가지 응용층 패러다임: 클라이언트-서버 대 대등-대-대등 (P2P)',
      paragraphs: [
        '전통적인 클라이언트-서버(Client-Server) 패러다임에서는 고정된 IP 주소를 가진 채 24시간 항상 실행되는 서버(Server) 프로세스가 서비스를 제공하고, 필요할 때마다 접속하는 클라이언트(Client) 프로세스가 요청을 보냅니다. 클라이언트가 늘어날수록 서버의 하드웨어 및 대역폭 비용이 집중되는 한계가 있습니다.',
        '대등-대-대등(P2P: Peer-to-Peer) 패러다임에서는 전용 중앙 서버 없이(또는 최소한의 디렉터리 지원만으로) 일반 사용자 호스트(Peer)들이 동시에 클라이언트이자 서버 역할을 수행하며 자원을 직접 공유하므로 확장성이 뛰어납니다.',
      ],
    },
    {
      subNum: '25.2.1 ~ 25.2.5',
      title: '소켓 인터페이스(Socket API) 및 반복적(Iterative) vs. 병행(Concurrent) 서버',
      paragraphs: [
        '소켓(Socket)은 응용 계층 프로세스와 운영체제 커널 내의 전송 계층 프로토콜(TCP/UDP) 사이에서 데이터를 주고받는 소프트웨어 추상화 인터페이스(파일 디스크립터와 유사한 통신 종단점)입니다.',
        '반복적 서버(Iterative Server)는 단일 프로세스가 대기 큐에 들어온 클라이언트 요청을 한 번에 하나씩 순차적으로 처리합니다(주로 처리 시간이 짧은 UDP 서버에 적합). 반면 병행 서버(Concurrent Server)는 부모 프로세스가 accept()로 연결을 수락할 때마다 새로운 자식 프로세스나 스레드를 생성하여 수백·수천 명의 클라이언트를 동시에 서비스합니다(웹 서버, FTP 서버 등 TCP 서버 표준).',
      ],
    },
  ],
  LabComponent: SocketApiLab,
};