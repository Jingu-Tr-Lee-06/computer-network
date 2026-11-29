'use client';

import React, { useState } from 'react';

export default function Ch11ArqSim() {
  const [protocol, setProtocol] = useState<'GBN' | 'SR'>('GBN');
  const [rawBits, setRawBits] = useState('0111111011111001');
  const [droppedFrame, setDroppedFrame] = useState<number | null>(1);

  // 비트 스터핑 계산 (연속된 1이 5개 나오면 뒤에 0 삽입)
  const stuffBits = (input: string) => {
    let count = 0;
    const out: { bit: string; stuffed: boolean }[] = [];
    for (const ch of input) {
      out.push({ bit: ch, stuffed: false });
      if (ch === '1') {
        count++;
        if (count === 5) {
          out.push({ bit: '0', stuffed: true });
          count = 0;
        }
      } else {
        count = 0;
      }
    }
    return out;
  };

  const stuffedResult = stuffBits(rawBits.replace(/[^01]/g, '').slice(0, 18));

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단 섹션: ARQ 슬라이딩 윈도우 오류 제어 비교 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Chapter 11 — Sliding Window ARQ & Bit Stuffing
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                {protocol === 'GBN'
                  ? 'Go-Back-N ARQ (누적 확인응답 & 일괄 재전송)'
                  : 'Selective Repeat ARQ (개별 확인응답 & 선별 재전송)'}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-xs">
              <button
                onClick={() => setProtocol('GBN')}
                className={`px-3 py-1 border ${
                  protocol === 'GBN'
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                Go-Back-N
              </button>
              <button
                onClick={() => setProtocol('SR')}
                className={`px-3 py-1 border ${
                  protocol === 'SR'
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                Selective Repeat
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-2">
                <span>FRAME SEQUENCE (Window Size = 4)</span>
                <span>
                  {droppedFrame !== null
                    ? `Frame ${droppedFrame} LOST IN TRANSIT`
                    : 'ALL FRAMES DELIVERED'}
                </span>
              </div>

              <svg viewBox="0 0 520 140" className="w-full h-auto">
                {/* Sender & Receiver 윈도우 트랙 */}
                <text x="10" y="34" className="fill-neutral-800 text-[11px] font-mono font-bold">
                  Sender
                </text>
                <text x="10" y="114" className="fill-neutral-800 text-[11px] font-mono font-bold">
                  Receiver
                </text>

                {[0, 1, 2, 3, 4, 5].map((seq) => {
                  const x = 80 + seq * 68;
                  const isLost = droppedFrame === seq;
                  const isDiscardedOrBuffered =
                    droppedFrame !== null && seq > droppedFrame && seq <= droppedFrame + 2;

                  return (
                    <g
                      key={seq}
                      onClick={() => setDroppedFrame(isLost ? null : seq)}
                      className="cursor-pointer"
                    >
                      {/* Sender Frame Box */}
                      <rect
                        x={x}
                        y="16"
                        width="48"
                        height="26"
                        fill={isLost ? '#FEF2F2' : '#FFFFFF'}
                        stroke={isLost ? '#DC2626' : '#18181B'}
                        strokeWidth="1.2"
                      />
                      <text
                        x={x + 24}
                        y="33"
                        textAnchor="middle"
                        className={`text-[11px] font-mono font-semibold ${
                          isLost ? 'fill-red-600' : 'fill-neutral-900'
                        }`}
                      >
                        F{seq}
                      </text>

                      {/* 전송 화살표 */}
                      {isLost ? (
                        <>
                          <line
                            x1={x + 24}
                            y1="42"
                            x2={x + 24}
                            y2="68"
                            stroke="#DC2626"
                            strokeWidth="1.5"
                            strokeDasharray="3 2"
                          />
                          <text
                            x={x + 24}
                            y="80"
                            textAnchor="middle"
                            className="fill-red-600 text-[10px] font-mono font-bold"
                          >
                            LOST ×
                          </text>
                        </>
                      ) : (
                        <>
                          <line
                            x1={x + 24}
                            y1="42"
                            x2={x + 24}
                            y2="92"
                            stroke={isDiscardedOrBuffered ? '#D97706' : '#2563EB'}
                            strokeWidth="1.4"
                          />
                          <polygon
                            points={`${x + 24},96 ${x + 20},88 ${x + 28},88`}
                            fill={isDiscardedOrBuffered ? '#D97706' : '#2563EB'}
                          />
                        </>
                      )}

                      {/* Receiver Buffer Box */}
                      <rect
                        x={x}
                        y="98"
                        width="48"
                        height="26"
                        fill={
                          isLost
                            ? '#F4F4F5'
                            : isDiscardedOrBuffered
                            ? protocol === 'GBN'
                              ? '#FEF2F2'
                              : '#FFFBEB'
                            : '#EFF6FF'
                        }
                        stroke={
                          isLost
                            ? '#D4D4D8'
                            : isDiscardedOrBuffered
                            ? protocol === 'GBN'
                              ? '#DC2626'
                              : '#D97706'
                            : '#2563EB'
                        }
                      />
                      <text
                        x={x + 24}
                        y="115"
                        textAnchor="middle"
                        className="fill-neutral-800 text-[9px] font-mono"
                      >
                        {isLost
                          ? 'WAIT'
                          : isDiscardedOrBuffered
                          ? protocol === 'GBN'
                            ? 'DROP'
                            : 'BUF'
                          : 'ACK'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="md:col-span-4 border border-neutral-200 p-3.5 text-xs space-y-2 bg-white">
              <div className="text-[10px] font-mono text-neutral-400">RETRANSMISSION BEHAVIOR</div>
              <p className="text-neutral-700 leading-relaxed">
                {protocol === 'GBN'
                  ? 'Go-Back-N에서는 순서가 어긋난 후속 프레임을 수신측이 모두 폐기(DROP)하므로, 타임아웃 후 손실된 프레임부터 이후 프레임을 전부 재전송합니다.'
                  : 'Selective Repeat에서는 순서가 어긋난 정상 프레임을 수신 버퍼(BUF)에 임시 저장하고, NAK를 보내 손실된 프레임 1개만 선별 재전송받습니다.'}
              </p>
              <div className="text-[10px] font-mono text-blue-600 pt-1">
                * 상단 F0~F5 박스를 클릭해 손실 위치를 변경할 수 있습니다.
              </div>
            </div>
          </div>
        </div>

        {/* 하단 섹션: 비트 스터핑 (HDLC Flag 01111110 충돌 방지) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-semibold text-neutral-800">
              HDLC BIT STUFFING (연속된 &apos;11111&apos; 뒤에 &apos;0&apos; 자동 삽입)
            </span>
            <input
              type="text"
              value={rawBits}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setRawBits(e.target.value.replace(/[^01]/g, '').slice(0, 18))}
              className="px-2.5 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-48 select-text focus:outline-none focus:border-neutral-900"
            />
          </div>

          <div className="flex flex-wrap gap-1 font-mono text-xs">
            {stuffedResult.map((item, idx) => (
              <span
                key={idx}
                className={`px-2 py-1 border ${
                  item.stuffed
                    ? 'border-blue-600 bg-blue-600 text-white font-bold'
                    : 'border-neutral-200 bg-neutral-50 text-neutral-800'
                }`}
                title={item.stuffed ? 'Stuffed 0 bit' : 'Original bit'}
              >
                {item.bit}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}