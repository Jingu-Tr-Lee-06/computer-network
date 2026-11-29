'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function CdmaOrthogonalLab() {
  const [bits, setBits] = useState<[number, number, number, number]>([1, -1, 0, 1]);
  const walsh = [
    [1, 1, 1, 1],
    [1, -1, 1, -1],
    [1, 1, -1, -1],
    [1, -1, -1, 1],
  ];

  const channelS = [0, 1, 2, 3].map((k) =>
    bits.reduce((sum, d, idx) => sum + d * walsh[idx][k], 0)
  );

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="text-xs font-mono font-bold text-neutral-900 border-b border-neutral-200 pb-2">
        [LAB 12.3.3] CDMA WALSH ORTHOGONAL CODE ENCODER & INNER-PRODUCT DECODER
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3 space-y-2">
          <div className="text-[10px] text-neutral-400">STATION INPUTS (+1: Bit 1, -1: Bit 0, 0: Silent)</div>
          {walsh.map((code, idx) => {
            const val = bits[idx];
            const next = val === 1 ? -1 : val === -1 ? 0 : 1;
            return (
              <div key={idx} className="flex justify-between items-center border-b border-neutral-100 pb-1">
                <span>
                  Station {idx + 1} <span className="text-neutral-400">c{idx + 1}=[{code.join(',')}]</span>
                </span>
                <button
                  onClick={() => {
                    const copy = [...bits] as [number, number, number, number];
                    copy[idx] = next;
                    setBits(copy);
                  }}
                  className={`px-2 py-0.5 border font-bold ${
                    val === 1
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : val === -1
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 text-neutral-400'
                  }`}
                >
                  d{idx + 1} = {val === 1 ? '+1' : val === -1 ? '-1' : '0'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="border border-neutral-200 p-3 bg-[#FCFCFD] flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-neutral-400 mb-1">COMPOSITE CHANNEL SIGNAL S = Σ d_i · c_i</div>
            <div className="p-2 bg-neutral-900 text-emerald-400 text-center font-bold">
              S = [{channelS.join(', ')}]
            </div>
          </div>
          <div className="mt-2 space-y-1">
            <div className="text-[10px] text-neutral-400">DECODED OUTPUT (S · c_i / 4)</div>
            {walsh.map((code, idx) => {
              const recovered = channelS.reduce((acc, v, k) => acc + v * code[k], 0) / 4;
              return (
                <div key={idx} className="flex justify-between text-[11px]">
                  <span>Station {idx + 1} 복원 값:</span>
                  <strong className="text-blue-600">
                    {recovered === 1 ? '+1 (Bit 1)' : recovered === -1 ? '-1 (Bit 0)' : '0 (침묵)'}
                  </strong>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export const s12_2: SectionModule = {
  id: '12.2',
  sectionNum: '12.2 ~ 12.3',
  title: '제어 접근 (예약 · 폴링 · 토큰 통과) 및 채널화 (FDMA · TDMA · CDMA)',
  lead: '임의 접근의 충돌 문제를 근본적으로 없애기 위해 전송 권한을 사전 조율하는 제어 접근(Controlled Access)과, 링크 대역폭을 주파수·시간·코드로 분할하는 채널화(Channelization) 기법을 학습합니다.',
  subsections: [
    {
      subNum: '12.2.1 ~ 12.2.3',
      title: '제어 접근 프로토콜 3종 (Reservation · Polling · Token Passing)',
      paragraphs: [
        '제어 접근에서는 지국들이 서로 상의하여 전송 권한을 얻은 지국만 프레임을 전송하므로 충돌이 전혀 발생하지 않습니다.',
      ],
      bullets: [
        { label: '예약 (Reservation)', text: '데이터 전송 구간 앞에 N개의 예약 미니슬롯(각 지국당 1개)이 놓인 예약 프레임이 배치됩니다. 전송할 데이터가 있는 지국은 자신의 미니슬롯에 예약 비트를 표시한 뒤 순서대로 데이터를 보냅니다.' },
        { label: '폴링 (Polling)', text: '하나의 주국(Primary)이 링크를 제어하고 나머지 지국들이 종속국(Secondary)으로 동작합니다. 주국이 종속국에게 데이터를 보낼 때는 선택(SEL) 프레임을 먼저 보내 수신 준비를 확인하고, 종속국으로부터 데이터를 모을 때는 차례대로 폴(Poll) 프레임을 보내 전송할 데이터가 있는지 묻습니다(데이터 없으면 NAK 응답).' },
        { label: '토큰 통과 (Token Passing)', text: '논리적 링(Logical Ring) 구조에서 토큰(Token)이라 불리는 특수 제어 프레임이 지국 간에 순환합니다. 토큰을 보유한 지국만 데이터를 전송할 수 있으며, 전송 완료 후 다음 지국으로 토큰을 넘깁니다(토큰 링, FDDI).' },
      ],
    },
    {
      subNum: '12.3.1 ~ 12.3.3',
      title: '채널화 (Channelization): FDMA · TDMA · CDMA',
      paragraphs: [
        '채널화는 링크의 가용 대역폭을 주파수, 시간, 또는 직교 코드를 통해 여러 지국이 동시에 공유할 수 있도록 분할하는 다중 접근 방식입니다.',
        '특히 CDMA(코드 분할 다중 접근)는 모든 지국이 전체 대역폭을 동시에 사용하되, 서로 직교(Orthogonal: 자기 자신과의 내적은 N, 다른 코드와의 내적은 0)하는 N비트 칩 시퀀스(Walsh Table)를 데이터에 곱하여 합성 전송하므로 수신측에서 내적 연산만으로 원하는 지국의 신호만 분리해낼 수 있습니다.',
      ],
      formula: 'Walsh 직교성 조건: (1) c_i · c_i = N   |   (2) c_i · c_j = 0 (i ≠ j)   |   복원: d_i = (S · c_i) / N',
    },
  ],
  LabComponent: CdmaOrthogonalLab,
};