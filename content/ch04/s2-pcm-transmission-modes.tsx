'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function PcmSamplingLab() {
  const [maxFreqKhz, setMaxFreqKhz] = useState(4); // 음성 4 kHz
  const [bitsPerSample, setBitsPerSample] = useState(8); // PCM 8 bits

  const nyquistSampleRate = 2 * maxFreqKhz * 1000; // samples/sec
  const pcmBitRateKbps = (nyquistSampleRate * bitsPerSample) / 1000;
  const snrDb = 6.02 * bitsPerSample + 1.76;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 4.2] PCM NYQUIST SAMPLING & QUANTIZATION SNR CALCULATOR
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-neutral-50">
          <div className="text-[10px] text-neutral-500">아날로그 신호 최고 주파수 f_max (kHz)</div>
          <input
            type="number"
            min={1}
            max={50}
            value={maxFreqKhz}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setMaxFreqKhz(Math.max(1, Number(e.target.value)))}
            className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
          />
        </div>
        <div className="border border-neutral-200 p-3 bg-neutral-50">
          <div className="text-[10px] text-neutral-500">표본당 양자화 비트 수 (n_b bits/sample)</div>
          <select
            value={bitsPerSample}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBitsPerSample(Number(e.target.value))}
            className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold"
          >
            {[4, 8, 12, 16, 24].map((b) => (
              <option key={b} value={b}>
                {b} bits (L = {Math.pow(2, b).toLocaleString()} levels)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">NYQUIST SAMPLING RATE (f_s)</div>
          <div className="text-sm font-bold text-neutral-900 mt-1">
            {nyquistSampleRate.toLocaleString()} samples/s
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">f_s = 2 × f_max</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">PCM OUTPUT BIT RATE (N)</div>
          <div className="text-sm font-bold text-neutral-900 mt-1">
            {pcmBitRateKbps.toLocaleString()} kbps
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">f_s × n_b (전화 음성 = 64 kbps)</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400">QUANTIZATION SNR_dB</div>
          <div className="text-sm font-bold text-emerald-400 mt-1">
            {snrDb.toFixed(2)} dB
          </div>
          <div className="text-[10px] text-neutral-300 mt-0.5">6.02 × n_b + 1.76</div>
        </div>
      </div>
    </div>
  );
}

export const s4_2: SectionModule = {
  id: '4.2',
  sectionNum: '4.2 ~ 4.3',
  title: '아날로그-대-디지털 변환(PCM) 및 병렬·직렬 전송 모드',
  lead: '마이크로폰의 음성 같은 연속적인 아날로그 신호를 디지털 비트열로 변환하는 펄스 코드 변조(PCM) 3단계와, 회선 구성에 따른 병렬/직렬 전송 모드를 다룹니다.',
  subsections: [
    {
      subNum: '4.2.1',
      title: '펄스 코드 변조 (PCM: Pulse Code Modulation)의 3단계',
      paragraphs: [
        'PCM 인코더는 표본화(Sampling) → 양자화(Quantization) → 부호화(Encoding)의 세 과정을 거칩니다.',
        '나이퀴스트 표본화 정리(Nyquist Theorem)에 따르면, 원래의 아날로그 신호를 왜곡 없이 완벽히 복원하려면 표본화 주파수(f_s)가 신호 최고 주파수(f_max)의 최소 2배 이상이어야 합니다. 표본화율이 부족하면 에일리어싱(Aliasing) 왜곡이 발생합니다.',
      ],
      formula: '나이퀴스트 표본화율: f_s ≥ 2 × f_max   |   PCM 전송률: N = f_s × n_b   |   양자화 SNR_dB = 6.02 n_b + 1.76',
    },
    {
      subNum: '4.3.1 ~ 4.3.2',
      title: '전송 모드: 병렬 전송(Parallel) 대 직렬 전송(Serial)',
      paragraphs: [
        '이진 데이터를 한 장치에서 다른 장치로 보낼 때는 회선 수와 동기화 방식에 따라 전송 모드가 결정됩니다.',
      ],
      table: {
        headers: ['전송 모드', '세부 유형', '동작 방식 및 특징', '주요 응용'],
        rows: [
          ['병렬 전송 (Parallel)', 'n-bit 동시 전송', 'n개의 전선을 사용해 매 클록마다 n비트를 동시에 전송. 속도는 n배 빠르나 장거리에서 전선 간 도착 시간차(Skew) 발생으로 비용 비쌈', '컴퓨터 내부 데이터 버스 (CPU ↔ RAM)'],
          ['직렬 전송 (Serial)', '비동기식 (Asynchronous)', '1바이트 단위로 시작 비트(0)와 정지 비트(1)를 붙여 바이트 단위로 재동기화. 바이트 간 유휴 간격(Gap) 허용', '저속 키보드, 시리얼 터미널 (RS-232)'],
          ['직렬 전송 (Serial)', '동기식 (Synchronous)', '시작/정지 비트나 간격 없이 비트 스트림을 거대한 프레임으로 묶어 연속 전송. 수신측이 비트 경계를 추출해야 함', '고속 이더넷, SONET, 광통신 백본'],
          ['직렬 전송 (Serial)', '등시식 (Isochronous)', '실시간 오디오/비디오 스트리밍을 위해 전체 스트림에 걸쳐 일정하고 균일한 데이터 전송률을 엄격히 보장', '실시간 멀티미디어 방송, VoIP'],
        ],
      },
    },
  ],
  examples: [
    {
      title: '예제 4.8 — 표준 디지털 전화 음성 채널의 PCM 비트율 계산',
      problem: '인간의 음성 신호는 최대 4,000 Hz(4 kHz)의 주파수 대역을 갖는다. 나이퀴스트 표본화 정리에 따라 표본화하고 표본당 8비트로 양자화할 때 생성되는 디지털 비트율은 얼마인가?',
      solutionSteps: [
        '나이퀴스트 표본화율 f_s = 2 × 4,000 Hz = 8,000 samples/s.',
        '각 표본을 8비트로 부호화하므로 비트율 N = 8,000 samples/s × 8 bits/sample = 64,000 bps.',
      ],
      answer: '표준 디지털 음성 채널(DS-0)의 비트율은 64 kbps입니다.',
    },
  ],
  LabComponent: PcmSamplingLab,
};