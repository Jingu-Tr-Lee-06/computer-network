'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SlidingWindowArqLab() {
  const [mode, setMode] = useState<'GBN' | 'SR'>('GBN');
  const [mBits, setMBits] = useState<number>(3);
  const [lostSeq, setLostSeq] = useState<number | null>(1);

  const maxSeq = Math.pow(2, mBits);
  const gbnMaxWindow = maxSeq - 1;
  const srMaxWindow = Math.pow(2, mBits - 1);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 11.2.4] SLIDING WINDOW ARQ (GO-BACK-N vs. SELECTIVE REPEAT)
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button
            onClick={() => setMode('GBN')}
            className={`px-2.5 py-1 border ${
              mode === 'GBN' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            Go-Back-N ARQ
          </button>
          <button
            onClick={() => setMode('SR')}
            className={`px-2.5 py-1 border ${
              mode === 'SR' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            Selective Repeat ARQ
          </button>
        </div>
      </div>

      {/* 순서 번호 비트 수(m)에 따른 최대 윈도우 크기 공식 검증 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs bg-neutral-50 p-3 border border-neutral-200">
        <div>
          <span className="text-[10px] text-neutral-500 block">순서 번호 필드 길이 (m bits)</span>
          <select
            value={mBits}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setMBits(Number(e.target.value))}
            className="mt-1 px-2 py-0.5 border border-neutral-300 bg-white font-bold"
          >
            {[2, 3, 4, 5].map((m) => (
              <option key={m} value={m}>m = {m} bits (0 ~ {Math.pow(2, m) - 1})</option>
            ))}
          </select>
        </div>
        <div>
          <span className="text-[10px] text-neutral-500 block">Go-Back-N 최대 송신 윈도우</span>
          <strong className="text-blue-600 text-sm">2^m - 1 = {gbnMaxWindow} (수신 윈도우 = 1)</strong>
        </div>
        <div>
          <span className="text-[10px] text-neutral-500 block">Selective Repeat 최대 윈도우</span>
          <strong className="text-emerald-700 text-sm">2^(m-1) = {srMaxWindow} (송·수신 동일)</strong>
        </div>
      </div>

      {/* 프레임 손실 시 수신측 동작 비교 */}
      <div className="grid grid-cols-6 gap-2 font-mono text-xs text-center">
        {[0, 1, 2, 3, 4, 5].map((seq) => {
          const isLost = lostSeq === seq;
          const isAfterLost = lostSeq !== null && seq > lostSeq && seq <= lostSeq + 2;
          return (
            <button
              key={seq}
              onClick={() => setLostSeq(isLost ? null : seq)}
              className={`p-2.5 border transition-colors ${
                isLost
                  ? 'border-red-600 bg-red-50 text-red-700 font-bold'
                  : isAfterLost
                  ? mode === 'GBN'
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-blue-400 bg-blue-50 text-blue-900'
                  : 'border-neutral-200 bg-white'
              }`}
            >
              <div>Frame {seq}</div>
              <div className="text-[10px] mt-1">
                {isLost
                  ? 'LOST (클릭해 복구)'
                  : isAfterLost
                  ? mode === 'GBN'
                    ? '폐기 (Discard)'
                    : '버퍼 저장 (Buffer)'
                  : '정상 수신 (ACK)'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const s11_3: SectionModule = {
  id: '11.3',
  sectionNum: '11.2.4',
  title: '파이프라이닝 ARQ: Go-Back-N 대 Selective Repeat',
  lead: '정지/대기 프로토콜의 낮은 링크 이용률을 극복하기 위해 확인응답을 기다리지 않고 여러 프레임을 연속 전송(Pipelining)하는 슬라이딩 윈도우 ARQ 기법을 비교합니다.',
  subsections: [
    {
      subNum: '11.2.4',
      title: '순서 번호 범위(2^m)와 최대 윈도우 크기 제한의 수학적 이유',
      paragraphs: [
        'm비트 순서 번호 필드를 사용할 때 순서 번호는 0부터 2^m - 1까지 순환합니다. 만약 윈도우 크기를 너무 크게 잡으면 이전 사이클의 지연 프레임이나 ACK 유실 시 새 프레임과 구 프레임의 순서 번호가 겹쳐 수신측이 구분할 수 없게 됩니다.',
      ],
      table: {
        headers: ['비교 항목', 'Go-Back-N ARQ', 'Selective Repeat ARQ'],
        rows: [
          ['송신 윈도우 최대 크기', '2^m - 1 (예: m=3이면 최대 7)', '2^(m - 1) (예: m=3이면 최대 4)'],
          ['수신 윈도우 크기', '1 (오직 기대하는 순서 번호 Rn 1개만 수락)', '2^(m - 1) (송신 윈도우와 동일 크기 버퍼 유지)'],
          ['순서 어긋난 프레임 처리', '모두 즉시 폐기(Discard)하고 기대 번호만 기다림', '수신 버퍼에 저장해 두고 손실된 프레임만 NAK로 요청'],
          ['확인응답 및 재전송 방식', '누적 ACK 사용, 타임아웃 시 손실 프레임부터 이후 전부 재전송', '개별 ACK + 부정응답(NAK) 사용, 손실 프레임 1개만 선별 재전송'],
        ],
      },
      formula: 'Go-Back-N 최대 윈도우 = 2^m - 1   |   Selective Repeat 최대 송수신 윈도우 = 2^(m - 1)',
    },
  ],
  LabComponent: SlidingWindowArqLab,
};