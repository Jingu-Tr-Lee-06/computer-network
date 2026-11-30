'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function TcpCongestionLab({ isPlaying }: TopicLabProps) {
  const [variant, setVariant] = useState<'RENO' | 'TAHOE'>('RENO');
  const [ssthresh, setSsthresh] = useState(16);
  const [cwnd, setCwnd] = useState(1);
  const [history, setHistory] = useState<{ rtt: number; cwnd: number; event: string }[]>([
    { rtt: 0, cwnd: 1, event: 'Start' },
  ]);

  const stepRtt = () => {
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      const nextCwnd = last.cwnd < ssthresh ? Math.min(ssthresh, last.cwnd * 2) : last.cwnd + 1;
      const phase = last.cwnd < ssthresh ? 'Slow Start (지수)' : 'Congestion Avoidance (선형 +1)';
      setCwnd(nextCwnd);
      return [...prev.slice(-17), { rtt: last.rtt + 1, cwnd: nextCwnd, event: phase }];
    });
  };

  const triggerTripleDupAck = () => {
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      const newSsthresh = Math.max(2, Math.floor(last.cwnd / 2));
      const nextCwnd = variant === 'RENO' ? newSsthresh : 1;
      setSsthresh(newSsthresh);
      setCwnd(nextCwnd);
      return [
        ...prev.slice(-17),
        {
          rtt: last.rtt + 1,
          cwnd: nextCwnd,
          event: variant === 'RENO' ? `3 Dup ACK → Reno Fast Recovery (cwnd=${newSsthresh})` : '3 Dup ACK → Tahoe Reset (cwnd=1)',
        },
      ];
    });
  };

  const triggerTimeout = () => {
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      const newSsthresh = Math.max(2, Math.floor(last.cwnd / 2));
      setSsthresh(newSsthresh);
      setCwnd(1);
      return [...prev.slice(-17), { rtt: last.rtt + 1, cwnd: 1, event: `Timeout → cwnd=1, ssthresh=${newSsthresh}` }];
    });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(stepRtt, 1000);
    return () => clearInterval(id);
  });

  const w = 520;
  const h = 175;
  const padL = 36;
  const padB = 24;
  const plotW = w - padL - 20;
  const plotH = h - padB - 18;
  const maxY = 28;
  const toX = (i: number) => padL + (i / Math.max(1, history.length - 1)) * plotW;
  const toY = (val: number) => 18 + plotH - (Math.min(maxY, val) / maxY) * plotH;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 24.3.7] TCP CONGESTION WINDOW (cwnd) — {variant} SIMULATOR
        </span>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {(['RENO', 'TAHOE'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setVariant(v)}
              className={`px-2.5 py-1 border ${
                variant === v ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              TCP {v}
            </button>
          ))}
          <button onClick={stepRtt} className="px-2.5 py-1 border border-blue-600 bg-blue-600 text-white font-bold">
            +1 RTT
          </button>
          <button onClick={triggerTripleDupAck} className="px-2.5 py-1 border border-amber-500 bg-amber-50 text-amber-900 font-bold">
            3 DUP ACKs
          </button>
          <button onClick={triggerTimeout} className="px-2.5 py-1 border border-red-500 bg-red-50 text-red-700 font-bold">
            TIMEOUT
          </button>
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
        <line x1={padL} y1="18" x2={padL} y2={18 + plotH} stroke="#71717A" />
        <line x1={padL} y1={18 + plotH} x2={padL + plotW} y2={18 + plotH} stroke="#71717A" />
        <line x1={padL} y1={toY(ssthresh)} x2={padL + plotW} y2={toY(ssthresh)} stroke="#DC2626" strokeDasharray="4 3" />
        <text x={padL + 6} y={toY(ssthresh) - 4} className="fill-red-600 text-[9px] font-mono font-bold">
          ssthresh = {ssthresh} MSS
        </text>
        {history.length > 1 && (
          <polyline
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.2"
            points={history.map((pt, i) => `${toX(i)},${toY(pt.cwnd)}`).join(' ')}
          />
        )}
        {history.map((pt, i) => (
          <circle key={i} cx={toX(i)} cy={toY(pt.cwnd)} r="3.5" fill="#18181B" />
        ))}
      </svg>

      <div className="text-xs font-mono text-neutral-700 flex justify-between">
        <span>현재 cwnd = <strong className="text-blue-600">{cwnd} MSS</strong> | ssthresh = <strong>{ssthresh} MSS</strong></span>
        <span>최근 이벤트: {history[history.length - 1]?.event}</span>
      </div>
    </div>
  );
}

export const s24_4: SectionModule = {
  id: '24.4',
  sectionNum: '24.3.7 ~ 24.4',
  title: 'TCP 혼잡 제어 (cwnd · Slow Start · AIMD · Reno) 및 SCTP 프로토콜',
  lead: '네트워크 내부 라우터 버퍼 폭주를 막는 TCP 혼잡 제어 알고리즘과, UDP의 메시지 경계 보존 및 TCP의 신뢰성을 결합한 차세대 전송 프로토콜 SCTP를 학습합니다.',
  subsections: [
    {
      subNum: '24.3.7',
      title: 'TCP 혼잡 제어의 3단계 정책 및 TCP Tahoe 대 TCP Reno 비교',
      paragraphs: [
        'TCP 송신 윈도우의 실제 크기는 수신측 여유 버퍼(rwnd)와 네트워크 혼잡 윈도우(cwnd) 중 작은 값인 min(rwnd, cwnd)로 결정됩니다.',
        '느린 시작(Slow Start, 지수 증가)에서는 cwnd가 임계값(ssthresh)에 도달할 때까지 매 RTT마다 cwnd가 2배씩 증가하며, ssthresh 도달 후 혼잡 회피(Congestion Avoidance, AIMD) 구간에서는 매 RTT마다 1 MSS씩만 선형 증가합니다. 타임아웃 발생 시에는 심각한 혼잡으로 간주해 ssthresh = cwnd/2, cwnd = 1로 초기화하지만, 3개의 중복 ACK 수신 시 TCP Reno는 빠른 회복(Fast Recovery)을 통해 cwnd를 1이 아닌 새로운 ssthresh 값으로 절반만 줄여 처리량을 유지합니다.',
      ],
      formula: '실제 송신 윈도우 = min(rwnd, cwnd)   |   혼잡 발생 시 ssthresh = max(2, floor(cwnd / 2))',
    },
    {
      subNum: '24.4',
      title: '스트림 제어 전송 프로토콜 (SCTP: Stream Control Transmission Protocol)',
      paragraphs: [
        'SCTP는 멀티미디어 및 통신 시그널링(SS7 over IP)을 위해 설계된 메시지 지향(Message-Oriented) 신뢰성 프로토콜로, TCP의 한계를 극복하는 세 가지 핵심 기능을 제공합니다.',
      ],
      bullets: [
        { label: '1. 다중 스트리밍 (Multi-Streaming)', text: '단일 SCTP 연결(Association) 내부에 여러 독립적인 데이터 스트림을 두어, 한 스트림에서 패킷 손실이 발생해도 다른 스트림의 데이터가 차단되지 않도록 HOL 블로킹(Head-of-Line Blocking)을 방지합니다.' },
        { label: '2. 다중 홈 (Multi-Homing)', text: '양 끝단 호스트가 여러 개의 IP 주소(다중 NIC)를 하나의 연결에 등록하여 주 경로 장애 시 즉시 예비 IP 경로로 자동 전환(Failover)합니다.' },
        { label: '3. 4-Way Handshake와 쿠키(Cookie) 보안', text: '연결 설정 시 INIT → INIT-ACK(상태 쿠키 포함) → COOKIE-ECHO → COOKIE-ACK의 4단계 핸드셰이크를 사용하여 서버의 자원 고갈(SYN Flooding) 공격을 원천 차단합니다.' },
      ],
    },
  ],
  LabComponent: TcpCongestionLab,
};