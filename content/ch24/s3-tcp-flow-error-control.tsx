'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function TcpRttAndWindowLab() {
  const [estRtt, setEstRtt] = useState(100); // ms
  const [devRtt, setDevRtt] = useState(10);  // ms
  const [sampleRtt, setSampleRtt] = useState(140);

  // Jacobson / Karels 알고리즘 (α = 1/8 = 0.125, β = 1/4 = 0.25)
  const nextEstRtt = (1 - 0.125) * estRtt + 0.125 * sampleRtt;
  const nextDevRtt = (1 - 0.25) * devRtt + 0.25 * Math.abs(sampleRtt - estRtt);
  const nextRto = nextEstRtt + 4 * nextDevRtt;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 24.3.6] TCP JACOBSON/KARELS RTO (RETRANSMISSION TIMEOUT) ESTIMATOR
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>새 측정 SampleRTT (ms):</span>
          <input
            type="number"
            min={10}
            max={1000}
            value={sampleRtt}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setSampleRtt(Math.max(10, Number(e.target.value)))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
          <button
            onClick={() => {
              setEstRtt(Number(nextEstRtt.toFixed(1)));
              setDevRtt(Number(nextDevRtt.toFixed(1)));
            }}
            className="px-2.5 py-1 bg-neutral-900 text-white font-bold"
          >
            UPDATE RTT STATE
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">평활화된 EstimatedRTT (α=1/8)</div>
          <div className="text-sm font-bold text-neutral-900 mt-0.5">{nextEstRtt.toFixed(1)} ms</div>
          <div className="text-[10px] text-neutral-500 mt-0.5">0.875×{estRtt} + 0.125×{sampleRtt}</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">RTT 편차 DevRTT (β=1/4)</div>
          <div className="text-sm font-bold text-blue-950 mt-0.5">{nextDevRtt.toFixed(1)} ms</div>
          <div className="text-[10px] text-neutral-600 mt-0.5">0.75×{devRtt} + 0.25×|Sample - Est|</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400 font-bold">재전송 타임아웃 RTO = Est + 4×Dev</div>
          <div className="text-sm font-bold text-emerald-400 mt-0.5">{nextRto.toFixed(1)} ms</div>
          <div className="text-[10px] text-neutral-300 mt-0.5">카른 알고리즘: 재전송 세그먼트는 SampleRTT 제외</div>
        </div>
      </div>
    </div>
  );
}

export const s24_3: SectionModule = {
  id: '24.3',
  sectionNum: '24.3.5 ~ 24.3.6',
  title: 'TCP 흐름 제어 (rwnd · 바보 창 증후군) 및 오류 제어 (RTT · 카른 알고리즘)',
  lead: '수신측 버퍼 오버플로를 방지하는 바이트 지향 슬라이딩 윈도우 흐름 제어와, 동적으로 변하는 인터넷 지연에 맞춰 재전송 타이머를 산출하는 오류 제어 기법을 학습합니다.',
  subsections: [
    {
      subNum: '24.3.5',
      title: '흐름 제어(rwnd) 및 바보 창 증후군(Silly Window Syndrome) 해결책',
      paragraphs: [
        '수신측은 자신의 버퍼 여유 공간인 수신 윈도우(rwnd) 값을 TCP 헤더의 Window Size 필드에 실어 보냅니다. 만약 송신측 응용 프로그램이 1바이트씩 천천히 데이터를 생성하거나, 수신측 응용 프로그램이 버퍼에서 1바이트씩만 꺼내어 rwnd=1을 광고하면 40바이트(IP+TCP) 헤더 오버헤드를 달고 1바이트 데이터만 계속 오가는 바보 창 증후군(Silly Window Syndrome)이 발생합니다.',
      ],
      bullets: [
        { label: '송신측 해결책 — 네이글 알고리즘 (Nagle’s Algorithm)', text: '첫 번째 데이터 조각은 크기와 무관하게 즉시 전송하되, 이후에는 먼저 보낸 세그먼트의 ACK가 도착하거나 버퍼에 최대 세그먼트 크기(MSS)만큼 데이터가 모일 때까지 기다렸다가 한 번에 묶어 전송합니다.' },
        { label: '수신측 해결책 — 클라크 해결책 (Clark’s Solution)', text: '버퍼 여유 공간이 MSS만큼 확보되거나 전체 수신 버퍼의 절반 이상이 빌 때까지는 rwnd = 0을 광고하여 송신측이 작은 세그먼트를 보내지 못하도록 차단합니다.' },
      ],
    },
    {
      subNum: '24.3.6',
      title: '오류 제어: 재전송 타임아웃(RTO), 카른(Karn) 알고리즘 및 빠른 재전송',
      paragraphs: [
        '카른 알고리즘(Karn’s Algorithm)은 재전송된 세그먼트에 대해 돌아온 ACK가 최초 전송에 대한 응답인지 재전송에 대한 응답인지 구별할 수 없는 모호성(ACK Ambiguity)을 피하기 위해, 재전송된 세그먼트의 측정값은 RTT 갱신에 반영하지 않고 RTO 값을 지수적으로 2배씩 백오프(Exponential Backoff)합니다.',
        '또한 수신측은 순서가 어긋난 세그먼트를 받으면 즉시 마지막으로 정상 수신한 순서 번호에 대한 중복 ACK(Duplicate ACK)를 보내며, 송신측은 동일한 중복 ACK를 연속 3번 수신하면 타임아웃 만료 전이라도 즉시 해당 세그먼트를 재전송(Fast Retransmit)합니다.',
      ],
      formula: 'EstimatedRTT = (1 - α)EstimatedRTT + α·SampleRTT   |   RTO = EstimatedRTT + 4 × DevRTT',
    },
  ],
  LabComponent: TcpRttAndWindowLab,
};