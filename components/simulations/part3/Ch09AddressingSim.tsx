'use client';

import React, { useEffect } from 'react';

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Ch09AddressingSim({ step, setStep, isPlaying, setIsPlaying }: Props) {
  const hops = [
    {
      id: 0,
      label: 'Step 0: Alice 송신 준비',
      desc: '송신자 Alice(N1, L1)가 수신자 Bob(N8, L8)에게 보낼 데이터를 생성합니다. 첫 번째 홉인 라우터 R1의 링크 주소(L2)를 목적지 MAC으로 설정합니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L1',
      dstLink: 'L2',
      posX: 110,
      activeNode: 'Alice',
    },
    {
      id: 1,
      label: 'Step 1: LAN 1 구간 전송 (Alice -> R1)',
      desc: '프레임이 LAN 1을 통과합니다. 스위치와 라우터 R1은 링크 계층 헤더의 목적지 주소 L2를 확인하고 프레임을 수신합니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L1',
      dstLink: 'L2',
      posX: 255,
      activeNode: 'LAN1',
    },
    {
      id: 2,
      label: 'Step 2: Router 1 역캡슐화 및 재캡슐화',
      desc: 'R1이 기존 링크 헤더(L1, L2)를 폐기하고 네트워크 주소(N8)를 라우팅 테이블에서 조회합니다. 다음 홉 R2로 가기 위해 링크 주소를 L4 -> L5로 교체합니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L4',
      dstLink: 'L5',
      posX: 400,
      activeNode: 'R1',
    },
    {
      id: 3,
      label: 'Step 3: WAN 구간 전송 (R1 -> R2)',
      desc: '새로운 프레임이 WAN 링크를 통해 R2로 이동합니다. 네트워크 계층의 종단간 주소(N1, N8)는 전혀 변하지 않습니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L4',
      dstLink: 'L5',
      posX: 545,
      activeNode: 'WAN',
    },
    {
      id: 4,
      label: 'Step 4: Router 2 링크 헤더 교체',
      desc: 'R2가 프레임을 수신하여 링크 헤더를 제거한 뒤, 최종 목적지 Bob이 속한 LAN 2로 전달하기 위해 링크 주소를 L7 -> L8로 새로 캡슐화합니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L7',
      dstLink: 'L8',
      posX: 690,
      activeNode: 'R2',
    },
    {
      id: 5,
      label: 'Step 5: 최종 수신자 Bob 도착',
      desc: 'Bob(N8, L8)이 자신의 링크 주소(L8)와 네트워크 주소(N8)가 모두 일치함을 확인하고 상위 계층으로 페이로드를 전달합니다.',
      srcNet: 'N1',
      dstNet: 'N8',
      srcLink: 'L7',
      dstLink: 'L8',
      posX: 830,
      activeNode: 'Bob',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= hops.length - 1 ? 0 : prev + 1));
    }, 1800);
    return () => clearInterval(timer);
  }, [isPlaying, setStep, hops.length]);

  const activeIdx = step % hops.length;
  const current = hops[activeIdx];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full select-none p-6">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 9.10 — End-to-End Packet Delivery & Link-Layer Addressing
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">{current.label}</h3>
          </div>
          <span className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 text-neutral-700 font-mono text-xs">
            STEP {activeIdx + 1} / {hops.length}
          </span>
        </div>

        <svg viewBox="0 0 940 310" className="w-full h-auto overflow-visible">
          <line x1="110" y1="90" x2="400" y2="90" stroke="#D4D4D8" strokeWidth="2" />
          <line x1="400" y1="90" x2="690" y2="90" stroke="#D4D4D8" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="690" y1="90" x2="830" y2="90" stroke="#D4D4D8" strokeWidth="2" />

          <text x="255" y="72" textAnchor="middle" className="fill-neutral-400 text-[11px] font-mono">
            LAN 1 (Broadcast)
          </text>
          <text x="545" y="72" textAnchor="middle" className="fill-neutral-400 text-[11px] font-mono">
            Point-to-Point WAN
          </text>
          <text x="760" y="72" textAnchor="middle" className="fill-neutral-400 text-[11px] font-mono">
            LAN 2
          </text>

          {/* Alice */}
          <g transform="translate(60, 55)">
            <rect
              width="100"
              height="70"
              rx="2"
              fill="#FFFFFF"
              stroke={current.activeNode === 'Alice' ? '#18181B' : '#A1A1AA'}
              strokeWidth={current.activeNode === 'Alice' ? '2' : '1.2'}
            />
            <text x="50" y="25" textAnchor="middle" className="fill-neutral-900 text-xs font-semibold">
              Alice (Host)
            </text>
            <text x="50" y="43" textAnchor="middle" className="fill-neutral-600 text-[11px] font-mono">
              Net: N1
            </text>
            <text x="50" y="58" textAnchor="middle" className="fill-blue-600 text-[11px] font-mono">
              Link: L1
            </text>
          </g>

          {/* Router 1 */}
          <g transform="translate(340, 55)">
            <rect
              width="120"
              height="70"
              rx="2"
              fill="#FFFFFF"
              stroke={current.activeNode === 'R1' ? '#18181B' : '#A1A1AA'}
              strokeWidth={current.activeNode === 'R1' ? '2' : '1.2'}
            />
            <text x="60" y="25" textAnchor="middle" className="fill-neutral-900 text-xs font-semibold">
              Router R1
            </text>
            <text x="60" y="43" textAnchor="middle" className="fill-neutral-600 text-[11px] font-mono">
              N2 | N3
            </text>
            <text x="60" y="58" textAnchor="middle" className="fill-blue-600 text-[11px] font-mono">
              L2 (In) | L4 (Out)
            </text>
          </g>

          {/* Router 2 */}
          <g transform="translate(630, 55)">
            <rect
              width="120"
              height="70"
              rx="2"
              fill="#FFFFFF"
              stroke={current.activeNode === 'R2' ? '#18181B' : '#A1A1AA'}
              strokeWidth={current.activeNode === 'R2' ? '2' : '1.2'}
            />
            <text x="60" y="25" textAnchor="middle" className="fill-neutral-900 text-xs font-semibold">
              Router R2
            </text>
            <text x="60" y="43" textAnchor="middle" className="fill-neutral-600 text-[11px] font-mono">
              N6 | N7
            </text>
            <text x="60" y="58" textAnchor="middle" className="fill-blue-600 text-[11px] font-mono">
              L5 (In) | L7 (Out)
            </text>
          </g>

          {/* Bob */}
          <g transform="translate(780, 55)">
            <rect
              width="100"
              height="70"
              rx="2"
              fill="#FFFFFF"
              stroke={current.activeNode === 'Bob' ? '#18181B' : '#A1A1AA'}
              strokeWidth={current.activeNode === 'Bob' ? '2' : '1.2'}
            />
            <text x="50" y="25" textAnchor="middle" className="fill-neutral-900 text-xs font-semibold">
              Bob (Host)
            </text>
            <text x="50" y="43" textAnchor="middle" className="fill-neutral-600 text-[11px] font-mono">
              Net: N8
            </text>
            <text x="50" y="58" textAnchor="middle" className="fill-blue-600 text-[11px] font-mono">
              Link: L8
            </text>
          </g>

          {/* 이동 중인 프레임 인스펙터 */}
          <g
            style={{
              transform: `translateX(${current.posX - 110}px)`,
              transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <line x1="110" y1="125" x2="110" y2="170" stroke="#18181B" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="110" cy="125" r="4" fill="#18181B" />

            <g transform="translate(15, 170)">
              <rect width="190" height="112" rx="2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
              <rect width="190" height="24" fill="#F4F4F5" />
              <line x1="0" y1="24" x2="190" y2="24" stroke="#E4E4E7" />
              <text x="10" y="16" className="fill-neutral-900 text-[11px] font-mono font-semibold">
                ACTIVE FRAME INSPECTOR
              </text>

              <rect x="8" y="32" width="174" height="32" fill="#EFF6FF" stroke="#93C5FD" />
              <text x="14" y="45" className="fill-blue-800 text-[10px] font-mono font-semibold">
                L2 MAC (Hop-by-Hop 변경)
              </text>
              <text x="14" y="58" className="fill-blue-950 text-[11px] font-mono">
                Dst: {current.dstLink} | Src: {current.srcLink}
              </text>

              <rect x="8" y="70" width="174" height="32" fill="#FAFAFA" stroke="#D4D4D8" />
              <text x="14" y="83" className="fill-neutral-600 text-[10px] font-mono font-semibold">
                L3 IP (End-to-End 불변)
              </text>
              <text x="14" y="96" className="fill-neutral-900 text-[11px] font-mono">
                Src: {current.srcNet} → Dst: {current.dstNet}
              </text>
            </g>
          </g>
        </svg>

        <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-neutral-700 leading-relaxed max-w-2xl">{current.desc}</p>
          <div className="flex gap-1 shrink-0">
            {hops.map((h, i) => (
              <button
                key={h.id}
                onClick={() => {
                  setIsPlaying(false);
                  setStep(i);
                }}
                className={`w-7 h-7 text-xs font-mono border transition-colors ${
                  activeIdx === i
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}