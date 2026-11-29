'use client';

import React, { useEffect } from 'react';

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
}

const TCP_STEPS = [
  {
    phase: '3-WAY HANDSHAKE (연결 설정)',
    label: 'Step 1: Client → Server [SYN]',
    clientState: 'SYN-SENT',
    serverState: 'LISTEN',
    segment: 'SYN=1, ACK=0, seq=8000 (ISN_c)',
    y1: 42,
    y2: 72,
    dir: 'C2S',
    desc: '클라이언트가 능동 개방(Active Open)을 수행하며 초기 순서 번호(seq=8000)를 담은 SYN 세그먼트를 전송합니다. SYN 플래그는 순서 번호 1개를 소비합니다.',
  },
  {
    phase: '3-WAY HANDSHAKE (연결 설정)',
    label: 'Step 2: Server → Client [SYN + ACK]',
    clientState: 'ESTABLISHED',
    serverState: 'SYN-RCVD',
    segment: 'SYN=1, ACK=1, seq=15000 (ISN_s), ack=8001',
    y1: 82,
    y2: 112,
    dir: 'S2C',
    desc: '서버가 자신의 ISN(seq=15000)과 클라이언트 SYN에 대한 확인응답(ack=8001)을 동시에 전송합니다.',
  },
  {
    phase: '3-WAY HANDSHAKE (연결 설정)',
    label: 'Step 3: Client → Server [ACK] — 연결 확립',
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
    segment: 'SYN=0, ACK=1, seq=8001, ack=15001',
    y1: 122,
    y2: 152,
    dir: 'C2S',
    desc: '클라이언트가 서버의 SYN에 대한 ACK(ack=15001)를 보냅니다. 순수 ACK 세그먼트는 순서 번호를 소비하지 않으며 양방향 데이터 전송이 시작됩니다.',
  },
  {
    phase: '4-WAY HANDSHAKE (연결 해제)',
    label: 'Step 4: Client → Server [FIN + ACK]',
    clientState: 'FIN-WAIT-1',
    serverState: 'CLOSE-WAIT',
    segment: 'FIN=1, ACK=1, seq=9200, ack=16500',
    y1: 175,
    y2: 205,
    dir: 'C2S',
    desc: '데이터 전송 완료 후 클라이언트가 능동 종료(Active Close)를 위해 FIN 세그먼트를 보냅니다. FIN 역시 순서 번호 1개를 소비합니다.',
  },
  {
    phase: '4-WAY HANDSHAKE (연결 해제)',
    label: 'Step 5: Server → Client [ACK] — Half-Close',
    clientState: 'FIN-WAIT-2',
    serverState: 'CLOSE-WAIT',
    segment: 'ACK=1, seq=16500, ack=9201',
    y1: 215,
    y2: 245,
    dir: 'S2C',
    desc: '서버가 FIN에 대한 ACK(ack=9201)를 보냅니다. 클라이언트→서버 방향은 닫혔으나 서버→클라이언트 방향은 남은 데이터를 보낼 수 있습니다(Half-Close).',
  },
  {
    phase: '4-WAY HANDSHAKE (연결 해제)',
    label: 'Step 6: Server → Client [FIN + ACK] & TIME-WAIT',
    clientState: 'TIME-WAIT (2MSL)',
    serverState: 'LAST-ACK → CLOSED',
    segment: 'FIN=1, ACK=1, seq=16500, ack=9201 / Final ACK',
    y1: 255,
    y2: 285,
    dir: 'S2C',
    desc: '서버가 최종 FIN을 보내고 클라이언트가 마지막 ACK를 응답한 뒤 2MSL 타이머 동안 TIME-WAIT 상태를 유지하여 지연 세그먼트 충돌을 방지합니다.',
  },
];

export default function Ch24TcpFsmSim({ step, setStep, isPlaying }: Props) {
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % TCP_STEPS.length);
    }, 1800);
    return () => clearInterval(id);
  }, [isPlaying, setStep]);

  const activeIdx = step % TCP_STEPS.length;
  const current = TCP_STEPS[activeIdx];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 24 — TCP Connection Management (3-Way & 4-Way Handshake)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">{current.label}</h3>
          </div>
          <span className="px-2 py-0.5 text-xs font-mono border border-neutral-300 bg-neutral-50">
            {current.phase}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 시간-이벤트 시퀀스 다이어그램 */}
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox="0 0 520 305" className="w-full h-auto">
              {/* Client / Server 타임라인 수직선 */}
              <rect x="85" y="8" width="90" height="24" fill="#18181B" />
              <text x="130" y="24" textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">
                CLIENT
              </text>
              <line x1="130" y1="32" x2="130" y2="295" stroke="#71717A" strokeWidth="1.5" />

              <rect x="345" y="8" width="90" height="24" fill="#18181B" />
              <text x="390" y="24" textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">
                SERVER
              </text>
              <line x1="390" y1="32" x2="390" y2="295" stroke="#71717A" strokeWidth="1.5" />

              {/* Half-Close 구분선 */}
              <line x1="30" y1="163" x2="490" y2="163" stroke="#E4E4E7" strokeDasharray="4 4" />
              <text x="488" y="159" textAnchor="end" className="fill-neutral-400 text-[9px] font-mono">
                DATA TRANSFER PHASE
              </text>

              {TCP_STEPS.map((st, idx) => {
                const isActive = idx === activeIdx;
                const isPast = idx < activeIdx;
                const isC2S = st.dir === 'C2S';
                const xStart = isC2S ? 130 : 390;
                const xEnd = isC2S ? 390 : 130;

                return (
                  <g
                    key={idx}
                    onClick={() => setStep(idx)}
                    opacity={isActive ? 1 : isPast ? 0.55 : 0.25}
                    className="cursor-pointer"
                  >
                    <line
                      x1={xStart}
                      y1={st.y1}
                      x2={xEnd}
                      y2={st.y2}
                      stroke={isActive ? '#2563EB' : '#18181B'}
                      strokeWidth={isActive ? '2.4' : '1.4'}
                    />
                    <polygon
                      points={
                        isC2S
                          ? `${xEnd},${st.y2} ${xEnd - 8},${st.y2 - 5} ${xEnd - 7},${st.y2 + 3}`
                          : `${xEnd},${st.y2} ${xEnd + 8},${st.y2 - 5} ${xEnd + 7},${st.y2 + 3}`
                      }
                      fill={isActive ? '#2563EB' : '#18181B'}
                    />
                    <text
                      x="260"
                      y={(st.y1 + st.y2) / 2 - 5}
                      textAnchor="middle"
                      className={`text-[10px] font-mono ${
                        isActive ? 'fill-blue-700 font-bold' : 'fill-neutral-700'
                      }`}
                    >
                      {st.segment.split(',')[0]} ({st.segment.split(',')[2]?.trim() || 'ACK'})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 우측: 양단 상태(FSM State) 및 현재 세그먼트 상세 */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3 font-mono text-xs">
            <div className="border border-neutral-200 p-3 bg-neutral-50">
              <div className="text-[10px] text-neutral-400">CLIENT FSM STATE</div>
              <div className="text-sm font-bold text-blue-600 mt-1">{current.clientState}</div>
            </div>

            <div className="border border-neutral-200 p-3 bg-neutral-50">
              <div className="text-[10px] text-neutral-400">SERVER FSM STATE</div>
              <div className="text-sm font-bold text-neutral-900 mt-1">{current.serverState}</div>
            </div>

            <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
              <div className="text-[10px] text-neutral-400">ACTIVE TCP HEADER FIELDS</div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-1 leading-relaxed">
                {current.segment}
              </div>
            </div>

            <div className="border border-neutral-200 p-3 font-sans text-[11px] text-neutral-700 leading-relaxed flex-1">
              {current.desc}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}