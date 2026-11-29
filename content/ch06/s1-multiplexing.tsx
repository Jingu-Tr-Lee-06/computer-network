'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function MultiplexingCalcLab() {
  const [channels, setChannels] = useState(5);
  const [chBwKhz, setChBwKhz] = useState(100);
  const [guardKhz, setGuardKhz] = useState(10);

  // 예제 6.2 공식: n개 채널, (n-1)개 보호 대역
  const totalFdmBw = channels * chBwKhz + Math.max(0, channels - 1) * guardKhz;

  // P-1 / P-10 동기 TDM 프레임 계산기
  const [tdmSources, setTdmSources] = useState(20);
  const [srcKbps, setSrcKbps] = useState(200);
  const [bitsPerSlot, setBitsPerSlot] = useState(2);

  const frameBits = tdmSources * bitsPerSlot + 1; // +1 framing bit
  const frameRate = (srcKbps * 1000) / bitsPerSlot; // frames/sec
  const frameDurationUs = (1 / frameRate) * 1e6;
  const outputBitRateMbps = (frameBits * frameRate) / 1e6;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. FDM 보호 대역 포함 대역폭 계산기 (예제 6.2) */}
      <div>
        <div className="text-xs font-mono font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-3">
          [LAB 6.1.1] FDM TOTAL BANDWIDTH CALCULATOR (예제 6.2 모델)
        </div>
        <div className="grid grid-cols-3 gap-3 font-mono text-xs mb-3">
          <div>
            <span className="text-[10px] text-neutral-500 block">채널 수 (n)</span>
            <input
              type="number"
              min={1}
              max={100}
              value={channels}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setChannels(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">채널당 대역폭 (kHz)</span>
            <input
              type="number"
              min={1}
              max={1000}
              value={chBwKhz}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setChBwKhz(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">보호 대역 (kHz)</span>
            <input
              type="number"
              min={0}
              max={500}
              value={guardKhz}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setGuardKhz(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
        </div>
        <div className="p-3 border border-blue-200 bg-blue-50/40 font-mono text-xs flex justify-between items-center">
          <span>
            필요 보호 대역 수: <strong>{Math.max(0, channels - 1)}개 (n - 1)</strong>
          </span>
          <span className="text-blue-950 font-bold text-sm">
            최소 요구 대역폭 = {totalFdmBw.toLocaleString()} kHz
          </span>
        </div>
      </div>

      {/* 2. 동기식 TDM 프레임률 및 출력 데이터율 계산기 (심화문제 P-1 모델) */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="text-xs font-mono font-bold text-neutral-900 mb-3">
          [LAB 6.1.3] SYNCHRONOUS TDM FRAME & BIT RATE CALCULATOR (문제 P-1 모델)
        </div>
        <div className="grid grid-cols-3 gap-3 font-mono text-xs mb-3">
          <div>
            <span className="text-[10px] text-neutral-500 block">입력 소스 수 (n)</span>
            <input
              type="number"
              min={1}
              max={100}
              value={tdmSources}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setTdmSources(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">소스당 데이터율 (kbps)</span>
            <input
              type="number"
              min={1}
              max={10000}
              value={srcKbps}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSrcKbps(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">슬롯당 비트 수 (bits)</span>
            <input
              type="number"
              min={1}
              max={16}
              value={bitsPerSlot}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setBitsPerSlot(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 font-mono text-xs">
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">a. 출력 프레임 크기</div>
            <div className="font-bold text-neutral-900 mt-0.5">{frameBits} bits</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">b. 출력 프레임율</div>
            <div className="font-bold text-neutral-900 mt-0.5">{frameRate.toLocaleString()} frames/s</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">c. 출력 프레임 기간</div>
            <div className="font-bold text-neutral-900 mt-0.5">{frameDurationUs.toFixed(2)} μs</div>
          </div>
          <div className="border border-neutral-900 p-2.5 bg-neutral-900 text-white">
            <div className="text-[10px] text-neutral-400">d. 출력 데이터율</div>
            <div className="font-bold text-emerald-400 mt-0.5">{outputBitRateMbps.toFixed(3)} Mbps</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s6_1: SectionModule = {
  id: '6.1',
  sectionNum: '6.1',
  title: '다중화 (FDM · WDM · 동기식 TDM · 통계적 TDM)',
  lead: '다중화(Multiplexing)는 단일 고속 링크의 대역폭을 여러 개의 논리적 채널로 나누어 다수의 신호를 동시에 전송함으로써 자원 효율성을 극대화하는 기술입니다.',
  subsections: [
    {
      subNum: '6.1.1 ~ 6.1.2',
      title: '주파수 분할 다중화(FDM)와 파장 분할 다중화(WDM)',
      paragraphs: [
        'FDM은 전송할 신호들의 대역폭 합보다 링크의 대역폭이 클 때 적용하는 아날로그 다중화 기술입니다. 각 입력 신호를 서로 다른 반송파 주파수로 변조하여 하나의 복합 아날로그 신호로 합치며, 인접 채널 간 간섭을 막기 위해 사용하지 않는 주파수 공간인 보호 대역(Guard Band)을 둡니다.',
        'WDM(Wavelength-Division Multiplexing)은 광섬유 케이블의 초고속 데이터 전송률을 활용하기 위한 아날로그 광학 다중화 기법으로, 개념적으로 FDM과 동일하되 매우 높은 주파수의 빛(파장 λ₁, λ₂, λ₃)을 프리즘으로 결합하고 분리합니다. 채널 간격을 극도로 좁힌 방식을 DWDM(밀집 WDM)이라 합니다.',
      ],
      formula: 'n개 채널(각 B Hz) + 보호 대역(G Hz) 사용 시 FDM 최소 대역폭 = n × B + (n - 1) × G',
    },
    {
      subNum: '6.1.3',
      title: '시분할 다중화(TDM): 동기식 TDM 대 통계적 TDM',
      paragraphs: [
        'TDM은 링크의 높은 대역폭을 여러 연결이 시간(Time Slot) 단위로 나누어 공유하는 디지털 다중화 기술입니다.',
      ],
      table: {
        headers: ['비교 항목', '동기식 TDM (Synchronous TDM)', '통계적 TDM (Statistical TDM)'],
        rows: [
          ['슬롯 할당 방식', '모든 입력 라인에 고정된 타임슬롯을 미리 할당', '실제로 전송할 데이터가 있는 활성 입력에만 슬롯을 동적 할당'],
          ['유휴 입력 처리', '보낼 데이터가 없어도 빈 슬롯(Empty Slot)을 점유하여 대역폭 낭비', '빈 슬롯이 없으므로 대역폭 활용도가 매우 높음'],
          ['주소 정보 필요 여부', '슬롯 위치(순서)가 수신처를 의미하므로 주소 필드 불필요', '슬롯마다 어느 목적지 데이터인지 식별하기 위한 주소(Address) 필드 필수'],
          ['출력 링크 속도', '각 입력 속도의 최소 n배 이상이어야 함', '모든 입력 속도 합보다 작게 설계 가능 (통계적 다중화 이득)'],
        ],
      },
    },
  ],
  examples: [
    {
      title: '예제 6.2 — 보호 대역을 포함한 FDM 최소 대역폭 계산',
      problem: '각각 100 kHz의 대역폭을 갖는 5개의 채널을 함께 다중화해서 보낸다. 서로 간의 간섭을 피하기 위해 채널 사이에 10 kHz의 보호 대역이 필요하다면 최소 얼마만큼의 대역폭이 필요한가?',
      solutionSteps: [
        '5개의 채널 사이에는 총 (5 - 1) = 4개의 보호 대역이 배치됩니다.',
        '총 필요 대역폭 = (5 × 100 kHz) + (4 × 10 kHz) = 500 + 40 = 540 kHz입니다.',
      ],
      answer: '최소 540 kHz의 대역폭이 필요합니다.',
    },
  ],
  problems: [
    {
      code: 'P-1',
      question: '동기 TDM을 사용하여 각 200 kbps의 20개의 디지털 소스를 합하려고 한다. 각 출력 슬롯은 각 디지털 소스로부터 2비트를 나르며 프레임을 동기화하기 위해 프레임마다 1비트를 추가한다. (a) 출력 프레임 크기, (b) 출력 프레임율, (c) 출력 프레임 기간, (d) 출력 데이터율을 구하시오.',
      solution: '(a) 프레임 크기 = 20 × 2 + 1 = 41 bits. (b) 각 소스가 초당 200,000 bits를 생성하고 슬롯당 2비트를 실으므로 프레임율 = 200,000 / 2 = 100,000 frames/s. (c) 프레임 기간 = 1 / 100,000 = 10 μs. (d) 출력 데이터율 = 100,000 frames/s × 41 bits = 4.1 Mbps입니다.',
    },
  ],
  LabComponent: MultiplexingCalcLab,
};