'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function RandomAccessLab() {
  const [loadG, setLoadG] = useState<number>(1.0);
  const [collisionCountK, setCollisionCountK] = useState<number>(3);
  const [slotTimeUs, setSlotTimeUs] = useState<number>(51.2); // 10Mbps 표준 이더넷 512 bits = 51.2 μs

  const pureS = loadG * Math.exp(-2 * loadG);
  const slottedS = loadG * Math.exp(-loadG);
  const a = 0.05;
  const csmaCdS =
    (loadG * Math.exp(-a * loadG)) /
    (loadG * (1 + 2 * a) + Math.exp(-a * loadG));

  // 이진 지수 백오프 (Binary Exponential Backoff) 계산
  const maxR = Math.pow(2, Math.min(collisionCountK, 10)) - 1;
  const maxBackoffUs = maxR * slotTimeUs;

  const w = 460;
  const h = 190;
  const padL = 42;
  const padB = 26;
  const plotW = w - padL - 20;
  const plotH = h - padB - 18;
  const toX = (g: number) => padL + (g / 3.0) * plotW;
  const toY = (s: number) => 18 + plotH - s * plotH;

  const buildCurve = (fn: (g: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const g = (i / 60) * 3.0;
      pts.push(`${toX(g)},${toY(Math.min(1, fn(g)))}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. ALOHA & CSMA/CD 처리율(S vs G) 그래프 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 12.1.1] RANDOM ACCESS THROUGHPUT CURVE (S vs. G)
          </span>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-neutral-500">OFFERED LOAD (G):</span>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={loadG}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLoadG(parseFloat(e.target.value))}
              className="w-28 accent-neutral-900"
            />
            <span className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 font-bold">
              G = {loadG.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-2.5">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              <line x1={padL} y1="18" x2={padL} y2={18 + plotH} stroke="#71717A" />
              <line x1={padL} y1={18 + plotH} x2={padL + plotW} y2={18 + plotH} stroke="#71717A" />
              {[0.2, 0.4, 0.6, 0.8].map((val) => (
                <g key={val}>
                  <line x1={padL} y1={toY(val)} x2={padL + plotW} y2={toY(val)} stroke="#E4E4E7" strokeDasharray="3 3" />
                  <text x={padL - 5} y={toY(val) + 3} textAnchor="end" className="fill-neutral-400 text-[9px] font-mono">
                    {val.toFixed(1)}
                  </text>
                </g>
              ))}
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="2"
                points={buildCurve((g) => (g * Math.exp(-a * g)) / (g * (1 + 2 * a) + Math.exp(-a * g)))}
              />
              <polyline fill="none" stroke="#2563EB" strokeWidth="2" points={buildCurve((g) => g * Math.exp(-g))} />
              <polyline fill="none" stroke="#18181B" strokeWidth="2" strokeDasharray="4 2" points={buildCurve((g) => g * Math.exp(-2 * g))} />
              <line x1={toX(loadG)} y1="18" x2={toX(loadG)} y2={18 + plotH} stroke="#DC2626" strokeDasharray="2 2" />
              <circle cx={toX(loadG)} cy={toY(csmaCdS)} r="3.5" fill="#059669" />
              <circle cx={toX(loadG)} cy={toY(slottedS)} r="3.5" fill="#2563EB" />
              <circle cx={toX(loadG)} cy={toY(pureS)} r="3.5" fill="#18181B" />
            </svg>
          </div>

          <div className="md:col-span-4 space-y-2 font-mono text-xs">
            <div className="border border-emerald-200 bg-emerald-50/40 p-2.5">
              <div className="text-[10px] text-emerald-700 font-bold">CSMA/CD</div>
              <div className="text-sm font-bold">S = {(csmaCdS * 100).toFixed(1)}%</div>
            </div>
            <div className="border border-blue-200 bg-blue-50/40 p-2.5">
              <div className="text-[10px] text-blue-700 font-bold">SLOTTED ALOHA (최대 36.8%)</div>
              <div className="text-sm font-bold">S = {(slottedS * 100).toFixed(1)}%</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5">
              <div className="text-[10px] text-neutral-700 font-bold">PURE ALOHA (최대 18.4%)</div>
              <div className="text-sm font-bold">S = {(pureS * 100).toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 이진 지수 백오프 (Binary Exponential Backoff) 계산기 */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="text-xs font-mono font-bold text-neutral-900 mb-3">
          [LAB 12.1.3] BINARY EXPONENTIAL BACKOFF CALCULATOR (충돌 횟수 K에 따른 대기 슬롯)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-2.5 bg-neutral-50">
            <span className="text-[10px] text-neutral-500 block">충돌 횟수 (K, max 15)</span>
            <input
              type="number"
              min={1}
              max={15}
              value={collisionCountK}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setCollisionCountK(Math.min(15, Math.max(1, Number(e.target.value))))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
          <div className="border border-neutral-200 p-2.5 bg-neutral-50">
            <span className="text-[10px] text-neutral-500 block">1 Slot Time (T_fr, μs)</span>
            <input
              type="number"
              step="0.1"
              value={slotTimeUs}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSlotTimeUs(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
          <div className="border border-neutral-900 bg-neutral-900 text-white p-2.5">
            <div className="text-[10px] text-neutral-400">선택 가능한 난수 R 범위 및 최대 대기 시간</div>
            <div className="font-bold text-emerald-400 mt-1">
              R ∈ [0, {maxR}] (최대 {maxBackoffUs.toFixed(1)} μs)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s12_1: SectionModule = {
  id: '12.1',
  sectionNum: '12.1',
  title: '임의 접근 (ALOHA · CSMA · CSMA/CD · CSMA/CA)',
  lead: '임의 접근(Random Access / Contention) 방식에서는 어느 지국도 다른 지국보다 우월하지 않으며, 전송할 데이터가 있는 지국이 매체 상태를 감지하여 경쟁적으로 전송합니다.',
  subsections: [
    {
      subNum: '12.1.1',
      title: '순수 ALOHA (Pure ALOHA)와 틈새 ALOHA (Slotted ALOHA)',
      paragraphs: [
        '순수 ALOHA에서는 각 지국이 보낼 프레임이 생기면 매체를 확인하지 않고 즉시 전송하며, 시간 초과(T_out = 2 × T_p) 내에 ACK가 오지 않으면 임의의 백오프 시간(T_B)만큼 기다린 후 재전송합니다. 한 프레임 전송 시간(T_fr) 전후로 다른 프레임이 겹치면 충돌하므로 취약 시간(Vulnerable Time)은 2 × T_fr입니다.',
        '틈새 ALOHA는 시간을 T_fr 크기의 고정 슬롯으로 나누어 지국이 슬롯 시작 시점에만 전송하도록 동기화함으로써 취약 시간을 T_fr로 절반 줄이고 최대 처리율을 2배 높였습니다.',
      ],
      formula: 'Pure ALOHA: S = G × e^(-2G) (G = 0.5일 때 최대 18.4%)   |   Slotted ALOHA: S = G × e^(-G) (G = 1.0일 때 최대 36.8%)',
    },
    {
      subNum: '12.1.2 ~ 12.1.4',
      title: 'CSMA, CSMA/CD(유선 이더넷) 및 CSMA/CA(무선 LAN)',
      paragraphs: [
        'CSMA(반송파 감지 다중 접근)는 "전송 전 듣기(Listen Before Talk)" 원리를 적용합니다. 채널이 사용 중일 때의 대응 전략에 따라 1-지속성(유휴해질 때까지 계속 감지 후 즉시 전송), 비지속성(임의 시간 대기 후 재감지), p-지속성(슬롯 채널에서 확률 p로 전송)으로 나뉩니다.',
        'CSMA/CD(충돌 검출)는 전송 도중에도 매체 신호의 에너지 준위를 계속 모니터링하여 충돌이 감지되면 즉시 전송을 중단하고 잼 신호(Jamming Signal)를 보낸 뒤 이진 지수 백오프(0 ~ 2^K - 1 슬롯 대기, K_max = 15)를 수행합니다. 송신 완료 전에 충돌을 반드시 감지하려면 프레임 전송 시간(T_fr)이 최대 왕복 전파 시간(2 × T_p)보다 크거나 같아야 합니다.',
        'CSMA/CA(충돌 회피)는 전파 감쇠와 숨겨진 터미널 문제로 인해 전송 중 충돌 검출이 불가능한 무선 LAN을 위해 고안되었으며, 프레임 간 공간(IFS), 경쟁 윈도우(Contention Window), ACK 응답 및 RTS/CTS 핸드셰이크의 세 가지 전략으로 충돌을 회피합니다.',
      ],
      formula: 'CSMA/CD 최소 프레임 크기 조건: T_fr ≥ 2 × T_p  →  L_min = Bandwidth × (2 × T_p)',
    },
  ],
  examples: [
    {
      title: '예제 12.5 — CSMA/CD 최소 프레임 크기(L_min) 계산',
      problem: 'CSMA/CD를 사용하는 네트워크의 대역폭이 10 Mbps이고, 두 지국 간 최대 전파 시간(T_p)이 25.6 μs이다. 이 네트워크에서 충돌 검출이 보장되기 위한 최소 프레임 크기(비트 및 바이트)는 얼마인가?',
      solutionSteps: [
        '최소 프레임 전송 시간 T_fr = 2 × T_p = 2 × 25.6 μs = 51.2 μs입니다.',
        '최소 프레임 비트 수 = 대역폭 × T_fr = (10 × 10^6 bps) × (51.2 × 10^-6 s) = 512 bits입니다.',
        '바이트로 환산하면 512 / 8 = 64 Bytes입니다(이것이 표준 이더넷 최소 프레임 크기가 64바이트인 이유입니다).',
      ],
      answer: '최소 프레임 크기는 512 bits (64 Bytes)입니다.',
    },
  ],
  LabComponent: RandomAccessLab,
};