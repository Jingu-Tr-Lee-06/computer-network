'use client';

import React, { useState, useEffect } from 'react';

interface Point {
  rtt: number;
  cwnd: number;
  ssthresh: number;
  event?: '3DUP' | 'TIMEOUT';
}

interface Props {
  isPlaying: boolean;
}

export default function Ch24TcpCongestionSim({ isPlaying }: Props) {
  const [flavor, setFlavor] = useState<'RENO' | 'TAHOE'>('RENO');
  const [history, setHistory] = useState<Point[]>([
    { rtt: 0, cwnd: 1, ssthresh: 16 },
  ]);

  const latest = history[history.length - 1];

  const advanceNormalRtt = () => {
    setHistory((prev) => {
      const cur = prev[prev.length - 1];
      if (cur.rtt >= 22) {
        return [{ rtt: 0, cwnd: 1, ssthresh: 16 }];
      }
      // Slow Start (cwnd < ssthresh) -> 지수 증가, Congestion Avoidance -> 선형 증가 (+1)
      const nextCwnd =
        cur.cwnd < cur.ssthresh
          ? Math.min(cur.ssthresh, cur.cwnd * 2)
          : Math.min(24, cur.cwnd + 1);
      return [...prev, { rtt: cur.rtt + 1, cwnd: nextCwnd, ssthresh: cur.ssthresh }];
    });
  };

  const trigger3DupAck = () => {
    setHistory((prev) => {
      const cur = prev[prev.length - 1];
      const nextSsthresh = Math.max(2, Math.floor(cur.cwnd / 2));
      // Reno: Fast Recovery (ssthresh로 감소 후 선형 증가), Tahoe: cwnd = 1로 초기화
      const nextCwnd = flavor === 'RENO' ? nextSsthresh : 1;
      return [
        ...prev,
        { rtt: cur.rtt + 1, cwnd: nextCwnd, ssthresh: nextSsthresh, event: '3DUP' },
      ];
    });
  };

  const triggerTimeout = () => {
    setHistory((prev) => {
      const cur = prev[prev.length - 1];
      const nextSsthresh = Math.max(2, Math.floor(cur.cwnd / 2));
      return [
        ...prev,
        { rtt: cur.rtt + 1, cwnd: 1, ssthresh: nextSsthresh, event: 'TIMEOUT' },
      ];
    });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      advanceNormalRtt();
    }, 900);
    return () => clearInterval(id);
  });

  // SVG 좌표 변환
  const w = 520;
  const h = 230;
  const padL = 40;
  const padB = 28;
  const plotW = w - padL - 20;
  const plotH = h - padB - 20;

  const toX = (rtt: number) => padL + (rtt / 22) * plotW;
  const toY = (cwnd: number) => 20 + plotH - (cwnd / 24) * plotH;

  const cwndPolyline = history.map((p) => `${toX(p.rtt)},${toY(p.cwnd)}`).join(' ');
  const ssthreshPolyline = history.map((p) => `${toX(p.rtt)},${toY(p.ssthresh)}`).join(' ');

  const currentPhase =
    latest.cwnd < latest.ssthresh ? 'SLOW START (지수 증가)' : 'CONGESTION AVOIDANCE (AIMD 선형 증가)';

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 24.33 — TCP Congestion Control (cwnd vs. RTT)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              TCP {flavor} 혼잡 윈도우(cwnd) 시뮬레이터 · {currentPhase}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs">
            <button
              onClick={() => {
                setFlavor('RENO');
                setHistory([{ rtt: 0, cwnd: 1, ssthresh: 16 }]);
              }}
              className={`px-2.5 py-1 border ${
                flavor === 'RENO'
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 text-neutral-700'
              }`}
            >
              TCP RENO
            </button>
            <button
              onClick={() => {
                setFlavor('TAHOE');
                setHistory([{ rtt: 0, cwnd: 1, ssthresh: 16 }]);
              }}
              className={`px-2.5 py-1 border ${
                flavor === 'TAHOE'
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 text-neutral-700'
              }`}
            >
              TCP TAHOE
            </button>
          </div>
        </div>

        {/* 이벤트 주입 컨트롤 버튼 */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono text-xs">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={advanceNormalRtt}
              className="px-3 py-1.5 border border-blue-600 bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              +1 RTT (NEW ACK)
            </button>
            <button
              onClick={trigger3DupAck}
              className="px-3 py-1.5 border border-amber-500 bg-amber-50 text-amber-900 font-semibold hover:bg-amber-100"
            >
              INJECT 3 DUP ACKs
            </button>
            <button
              onClick={triggerTimeout}
              className="px-3 py-1.5 border border-red-500 bg-red-50 text-red-700 font-semibold hover:bg-red-100"
            >
              INJECT TIMEOUT
            </button>
          </div>

          <button
            onClick={() => setHistory([{ rtt: 0, cwnd: 1, ssthresh: 16 }])}
            className="px-2.5 py-1.5 border border-neutral-200 text-neutral-600 hover:border-neutral-900"
          >
            CLEAR GRAPH
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: cwnd & ssthresh 꺾은선 그래프 */}
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={padL} y1="20" x2={padL} y2={20 + plotH} stroke="#71717A" strokeWidth="1.2" />
              <line x1={padL} y1={20 + plotH} x2={padL + plotW} y2={20 + plotH} stroke="#71717A" strokeWidth="1.2" />

              {[4, 8, 12, 16, 20, 24].map((val) => (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={toY(val)}
                    x2={padL + plotW}
                    y2={toY(val)}
                    stroke="#E4E4E7"
                    strokeDasharray="3 3"
                  />
                  <text x={padL - 6} y={toY(val) + 3} textAnchor="end" className="fill-neutral-400 text-[9px] font-mono">
                    {val}
                  </text>
                </g>
              ))}

              {/* ssthresh 점선 */}
              <polyline
                fill="none"
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                points={ssthreshPolyline}
              />

              {/* cwnd 실선 */}
              <polyline
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.4"
                points={cwndPolyline}
              />

              {history.map((pt, idx) => (
                <g key={idx}>
                  <circle
                    cx={toX(pt.rtt)}
                    cy={toY(pt.cwnd)}
                    r="3.5"
                    fill={pt.event === 'TIMEOUT' ? '#DC2626' : pt.event === '3DUP' ? '#D97706' : '#2563EB'}
                  />
                  {pt.event && (
                    <text
                      x={toX(pt.rtt)}
                      y={toY(pt.cwnd) - 8}
                      textAnchor="middle"
                      className="fill-neutral-900 text-[9px] font-mono font-bold"
                    >
                      {pt.event}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* 우측: 현재 상태 변수 */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3 font-mono text-xs">
            <div className="border border-blue-200 bg-blue-50/40 p-3">
              <div className="text-[10px] text-blue-700">CONGESTION WINDOW (cwnd)</div>
              <div className="text-lg font-bold text-neutral-900 mt-0.5">{latest.cwnd} MSS</div>
            </div>

            <div className="border border-red-200 bg-red-50/40 p-3">
              <div className="text-[10px] text-red-700">SLOW START THRESHOLD (ssthresh)</div>
              <div className="text-lg font-bold text-neutral-900 mt-0.5">{latest.ssthresh} MSS</div>
            </div>

            <div className="border border-neutral-200 p-3 font-sans text-[11px] text-neutral-700 leading-relaxed flex-1">
              <strong>{flavor} 동작 규칙:</strong>{' '}
              {flavor === 'RENO'
                ? '3개의 중복 ACK 수신 시 빠른 회복(Fast Recovery)을 수행해 ssthresh = cwnd/2, cwnd = ssthresh로 줄인 뒤 선형 증가합니다. 타임아웃 시에만 cwnd = 1로 떨어집니다.'
                : '3개의 중복 ACK와 타임아웃을 구분하지 않고, 혼잡 감지 시 무조건 ssthresh = cwnd/2 설정 후 cwnd = 1부터 Slow Start를 다시 시작합니다.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}