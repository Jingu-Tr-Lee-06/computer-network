'use client';

import React, { useState, useEffect } from 'react';

interface Props {
  step: number;
  isPlaying: boolean;
}

export default function Ch30QosBucketSim({ step, isPlaying }: Props) {
  const [bucketCapacity, setBucketCapacity] = useState<number>(8);
  const [outputRate, setOutputRate] = useState<number>(2); // 틱당 방출/충전량
  const [leakyQueue, setLeakyQueue] = useState<number>(3);
  const [tokens, setTokens] = useState<number>(5);
  const [lastEvent, setLastEvent] = useState<string>('버스트 트래픽 주입 또는 1 TICK 진행 버튼을 눌러 동작을 비교하세요.');
  const [stats, setStats] = useState({ leakySent: 0, leakyDropped: 0, tokenSent: 0, tokenDropped: 0 });

  const processTick = (incomingPackets: number) => {
    // 1. Leaky Bucket 연산 (30.8 Prg30-1)
    setLeakyQueue((prevQ) => {
      const total = prevQ + incomingPackets;
      const accepted = Math.min(bucketCapacity, total);
      const dropped = Math.max(0, total - bucketCapacity);
      const sent = Math.min(accepted, outputRate);
      const remaining = accepted - sent;

      setStats((s) => ({
        ...s,
        leakySent: s.leakySent + sent,
        leakyDropped: s.leakyDropped + dropped,
      }));
      return remaining;
    });

    // 2. Token Bucket 연산 (30.8 Prg30-2)
    setTokens((prevTok) => {
      const replenished = Math.min(bucketCapacity, prevTok + outputRate);
      const sent = Math.min(replenished, incomingPackets);
      const dropped = Math.max(0, incomingPackets - replenished);
      const remainingTok = replenished - sent;

      setStats((s) => ({
        ...s,
        tokenSent: s.tokenSent + sent,
        tokenDropped: s.tokenDropped + dropped,
      }));
      return remainingTok;
    });

    setLastEvent(
      incomingPackets > 0
        ? `[BURST INJECTED: +${incomingPackets} pkts] Leaky는 고정 속도(${outputRate}/tick)로 평활화, Token은 보유 토큰만큼 즉시 전송`
        : `[IDLE TICK] Leaky는 잔여 큐 방출(${outputRate}/tick), Token은 토큰 +${outputRate}개 적립`
    );
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      // 간헐적 버스트 트래픽 발생
      const burst = Math.random() < 0.35 ? 5 : 1;
      processTick(burst);
    }, 1200);
    return () => clearInterval(id);
  });

  useEffect(() => {
    if (step > 0) {
      processTick(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Section 30.2.2 & Prg 30-1 / 30-2 — Traffic Shaping (Leaky vs. Token Bucket)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              리키 버킷(Leaky Bucket) vs 토큰 버킷(Token Bucket) 트래픽 셰이핑 비교
            </h3>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <label className="flex items-center gap-1">
              <span className="text-neutral-500">CAP(B):</span>
              <select
                value={bucketCapacity}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setBucketCapacity(Number(e.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                {[6, 8, 10, 12].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-1">
              <span className="text-neutral-500">RATE(r):</span>
              <select
                value={outputRate}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setOutputRate(Number(e.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                {[1, 2, 3].map((v) => (
                  <option key={v} value={v}>{v}/tick</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* 트래픽 주입 버튼 바 */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 font-mono text-xs">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => processTick(6)}
              className="px-3 py-1.5 bg-neutral-900 text-white font-semibold hover:bg-neutral-800"
            >
              INJECT BURST (+6 PKTS)
            </button>
            <button
              onClick={() => processTick(2)}
              className="px-3 py-1.5 border border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900"
            >
              INJECT NORMAL (+2 PKTS)
            </button>
            <button
              onClick={() => processTick(0)}
              className="px-3 py-1.5 border border-neutral-300 bg-neutral-50 text-neutral-700 hover:border-neutral-900"
            >
              ADVANCE 1 TICK (0 PKT)
            </button>
          </div>

          <button
            onClick={() => {
              setLeakyQueue(0);
              setTokens(bucketCapacity);
              setStats({ leakySent: 0, leakyDropped: 0, tokenSent: 0, tokenDropped: 0 });
              setLastEvent('버킷 상태 및 통계가 초기화되었습니다.');
            }}
            className="px-2.5 py-1.5 border border-neutral-200 text-neutral-500 hover:border-neutral-900"
          >
            RESET BUCKETS
          </button>
        </div>

        {/* 2열 버킷 시각화 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-mono text-xs">
          {/* 1. Leaky Bucket */}
          <div className="border border-neutral-200 bg-[#FCFCFD] p-4 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-neutral-900">1. LEAKY BUCKET (FIFO Queue)</span>
                <span className="text-[11px] text-neutral-500">
                  Queued: {leakyQueue} / {bucketCapacity}
                </span>
              </div>

              {/* 버킷 슬롯 게이지 */}
              <div className="grid grid-cols-8 gap-1 my-4">
                {Array.from({ length: bucketCapacity }, (_, i) => {
                  const filled = i < leakyQueue;
                  return (
                    <div
                      key={i}
                      className={`h-10 border flex items-center justify-center text-[10px] ${
                        filled
                          ? 'border-blue-600 bg-blue-600 text-white font-bold'
                          : 'border-neutral-200 bg-white text-neutral-300'
                      }`}
                    >
                      {filled ? 'PKT' : '—'}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-2.5 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-neutral-500">출력 특성:</span>
                <span className="font-semibold text-neutral-900">항상 최대 {outputRate} pkts/tick 일정 출력</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">누적 전송 / 폐기(Drop):</span>
                <span>
                  <strong className="text-blue-600">{stats.leakySent}</strong> /{' '}
                  <strong className="text-red-600">{stats.leakyDropped}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* 2. Token Bucket */}
          <div className="border border-neutral-200 bg-[#FCFCFD] p-4 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-neutral-900">2. TOKEN BUCKET (Credit Pool)</span>
                <span className="text-[11px] text-emerald-700 font-semibold">
                  Tokens: {tokens} / {bucketCapacity}
                </span>
              </div>

              {/* 토큰 슬롯 게이지 */}
              <div className="grid grid-cols-8 gap-1 my-4">
                {Array.from({ length: bucketCapacity }, (_, i) => {
                  const hasToken = i < tokens;
                  return (
                    <div
                      key={i}
                      className={`h-10 border flex items-center justify-center text-[10px] ${
                        hasToken
                          ? 'border-emerald-600 bg-emerald-600 text-white font-bold'
                          : 'border-neutral-200 bg-white text-neutral-300'
                      }`}
                    >
                      {hasToken ? 'TOK' : '—'}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-2.5 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-neutral-500">출력 특성:</span>
                <span className="font-semibold text-emerald-700">유휴 시 적립된 토큰만큼 버스트 허용</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">누적 전송 / 폐기(Drop):</span>
                <span>
                  <strong className="text-emerald-600">{stats.tokenSent}</strong> /{' '}
                  <strong className="text-red-600">{stats.tokenDropped}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 pt-3 border-t border-neutral-200 text-xs text-neutral-700">
          {lastEvent}
        </p>
      </div>
    </div>
  );
}