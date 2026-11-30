'use client';

import React, { useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function TcpHandshakeFsmLab({ step, setStep, isPlaying }: TopicLabProps) {
  const events = [
    { title: 'Step 1: SYN (Active Open)', dir: 'C → S', flags: 'SYN=1, seq=100', cState: 'SYN-SENT', sState: 'LISTEN → SYN-RCVD', note: '클라이언트가 초기 순서 번호(ISN=100)를 담아 연결 요청(SYN)을 전송합니다(SYN은 1바이트 순서 번호 소비).' },
    { title: 'Step 2: SYN + ACK', dir: 'S → C', flags: 'SYN=1, ACK=1, seq=300, ack=101', cState: 'SYN-SENT', sState: 'SYN-RCVD', note: '서버가 자신의 ISN(300)과 클라이언트 SYN에 대한 확인응답(ack=101)을 동시에 전송합니다.' },
    { title: 'Step 3: ACK (3-Way 완료)', dir: 'C → S', flags: 'ACK=1, seq=101, ack=301', cState: 'ESTABLISHED', sState: 'ESTABLISHED', note: '클라이언트가 ack=301을 보내며 양방향 전이중 연결이 수립(ESTABLISHED)됩니다(순수 ACK는 순서 번호를 소비하지 않음).' },
    { title: 'Step 4: FIN (Active Close)', dir: 'C → S', flags: 'FIN=1, ACK=1, seq=101, ack=301', cState: 'FIN-WAIT-1', sState: 'CLOSE-WAIT', note: '데이터 전송 완료 후 클라이언트가 연결 종료(FIN)를 보냅니다(FIN도 1바이트 순서 번호 소비).' },
    { title: 'Step 5: ACK + Server FIN', dir: 'S → C', flags: 'FIN=1, ACK=1, seq=301, ack=102', cState: 'FIN-WAIT-2 → TIME-WAIT', sState: 'LAST-ACK', note: '서버가 ack=102로 응답하고 자신의 남은 데이터 전송 후 종료(FIN)를 보냅니다(Half-Close 가능).' },
    { title: 'Step 6: Final ACK (2MSL 대기)', dir: 'C → S', flags: 'ACK=1, seq=102, ack=302', cState: 'TIME-WAIT (2MSL) → CLOSED', sState: 'CLOSED', note: '클라이언트가 마지막 ACK를 전송 후 지연 세그먼트 소멸 및 최종 ACK 유실 대비를 위해 2MSL(최대 세그먼트 수명 2배) 동안 TIME-WAIT 상태를 유지합니다.' },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % events.length), 1800);
    return () => clearInterval(id);
  }, [isPlaying, setStep, events.length]);

  const idx = step % events.length;
  const cur = events[idx];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 24.3.4] TCP 3-WAY / 4-WAY HANDSHAKE & FSM TRANSITION ({idx + 1}/6)
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {events.map((_, i) => (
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs text-center">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">CLIENT FSM STATE</div>
          <div className="text-sm font-bold text-blue-600 mt-1">{cur.cState}</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400">SEGMENT IN TRANSIT ({cur.dir})</div>
          <div className="text-xs font-bold text-emerald-400 mt-1">{cur.flags}</div>
        </div>
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">SERVER FSM STATE</div>
          <div className="text-sm font-bold text-neutral-900 mt-1">{cur.sState}</div>
        </div>
      </div>

      <p className="text-xs text-neutral-700">{cur.note}</p>
    </div>
  );
}

export const s24_2: SectionModule = {
  id: '24.2',
  sectionNum: '24.3.1 ~ 24.3.4',
  title: 'TCP 세그먼트 구조 및 3-Way / 4-Way 핸드셰이크 연결 관리',
  lead: 'TCP(Transmission Control Protocol)는 연결-지향형 신뢰성 바이트 스트림 전송 프로토콜입니다. 경계 없는 바이트 스트림 서비스, 20~60바이트 세그먼트 헤더, 그리고 연결 설정·해제 상태 머신을 학습합니다.',
  subsections: [
    {
      subNum: '24.3.1 ~ 24.3.3',
      title: '바이트 스트림 서비스, 바이트 번호 지정 및 TCP 세그먼트 헤더(20~60 Bytes)',
      paragraphs: [
        'TCP는 송신 프로세스가 써넣는 바이트들에 임의의 초기 순서 번호(ISN: Initial Sequence Number)부터 1씩 증가하는 번호를 부여하며, 각 세그먼트의 Sequence Number 필드에는 해당 세그먼트가 나르는 첫 번째 데이터 바이트의 번호가 기록됩니다. Acknowledgement Number 필드는 수신측이 다음에 받기를 기대하는 바이트 번호를 알리는 누적 확인응답(Cumulative ACK)입니다.',
      ],
      table: {
        headers: ['TCP 헤더 필드', '핵심 기능 및 규칙'],
        rows: [
          ['Sequence Number (32b)', '세그먼트 내 첫 데이터 바이트의 번호 (SYN 또는 FIN 세그먼트는 데이터 0B여도 1번호 소비)'],
          ['Ack Number (32b)', '수신측이 다음에 수신 기대하는 바이트 번호 (ACK 플래그=1일 때만 유효)'],
          ['HLEN (4b) / Control Flags (6b)', '헤더 길이(4B 워드 단위: 5~15 → 20~60B) 및 6개 제어 비트: URG, ACK, PSH, RST, SYN, FIN'],
          ['Window Size (16b: rwnd)', '수신측이 현재 수용할 수 있는 여유 버퍼 크기(바이트 단위)를 송신측에 알리는 흐름 제어 윈도우'],
          ['Checksum (16b) / Urgent Ptr (16b)', 'IP 의사헤더+헤더+데이터 전체에 대한 필수 1의 보수 검사합 및 긴급 데이터 끝 위치'],
        ],
      },
    },
    {
      subNum: '24.3.4',
      title: '연결 설정 (3-Way Handshake), 반폐쇄 (Half-Close) 및 연결 종료 (4-Way)',
      paragraphs: [
        'TCP 연결 설정은 양방향 순서 번호 동기화와 윈도우 크기 협상을 위해 SYN → SYN+ACK → ACK의 3단계(3-Way Handshake)를 거칩니다(SYN 플러딩 공격 방어를 위해 서버는 상태 할당을 지연시키는 SYN Cookie를 사용하기도 합니다).',
        'TCP는 한쪽 방향의 데이터 전송만 먼저 종료하고 반대 방향 수신은 계속 유지하는 반폐쇄(Half-Close)를 지원하며, 양방향 모두 종료할 때는 4-Way Handshake를 거치고 능동 종료 호스트는 2MSL(Maximum Segment Lifetime × 2) 동안 TIME-WAIT 상태를 유지합니다.',
      ],
    },
  ],
  LabComponent: TcpHandshakeFsmLab,
};