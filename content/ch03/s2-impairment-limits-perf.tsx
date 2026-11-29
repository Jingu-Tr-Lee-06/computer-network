'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function ChannelAndDelayLab() {
  // 1. 나이퀴스트 & 섀넌 채널 용량 상태
  const [bandwidthKhz, setBandwidthKhz] = useState(4); // kHz
  const [levelsL, setLevelsL] = useState(8);           // 신호 준위 수 L
  const [snrDb, setSnrDb] = useState(30);              // dB

  const bwHz = bandwidthKhz * 1000;
  const nyquistRate = 2 * bwHz * Math.log2(levelsL);
  const snrLinear = Math.pow(10, snrDb / 10);
  const shannonCap = bwHz * Math.log2(1 + snrLinear);

  // 2. 4대 네트워크 지연 계산기 상태
  const [distanceKm, setDistanceKm] = useState(2000);
  const [packetBytes, setPacketBytes] = useState(1500);
  const [linkMbps, setLinkMbps] = useState(10);

  const propSpeed = 2e8; // 광섬유/구리선 평균 전파 속도 2 × 10^8 m/s
  const propDelayMs = ((distanceKm * 1000) / propSpeed) * 1000;
  const transDelayMs = ((packetBytes * 8) / (linkMbps * 1e6)) * 1000;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 상단: 나이퀴스트 & 섀넌 채널 용량 계산기 */}
      <div>
        <div className="text-xs font-mono font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-3">
          [LAB 3.5] NYQUIST (NOISELESS) & SHANNON (NOISY) CAPACITY CALCULATOR
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs mb-3">
          <div className="border border-neutral-200 p-2.5 bg-neutral-50">
            <div className="text-[10px] text-neutral-500">BANDWIDTH B (kHz)</div>
            <input
              type="number"
              min={1}
              max={1000}
              value={bandwidthKhz}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setBandwidthKhz(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
          <div className="border border-neutral-200 p-2.5 bg-neutral-50">
            <div className="text-[10px] text-neutral-500">SIGNAL LEVELS (L)</div>
            <select
              value={levelsL}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLevelsL(Number(e.target.value))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold"
            >
              {[2, 4, 8, 16, 32, 64].map((l) => (
                <option key={l} value={l}>L = {l} ({Math.log2(l)} bits/level)</option>
              ))}
            </select>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-neutral-50">
            <div className="text-[10px] text-neutral-500">SNR_dB (신호 대 잡음비)</div>
            <input
              type="number"
              min={0}
              max={60}
              value={snrDb}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSnrDb(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          <div className="border border-blue-200 bg-blue-50/40 p-3">
            <div className="text-[10px] text-blue-700 font-bold">NYQUIST BIT RATE (무잡음 채널)</div>
            <div className="text-sm font-bold text-neutral-900 mt-1">
              {(nyquistRate / 1000).toFixed(2)} kbps
            </div>
            <div className="text-[10px] text-neutral-500 mt-0.5">2 × B × log₂(L)</div>
          </div>
          <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
            <div className="text-[10px] text-neutral-400 font-bold">SHANNON CAPACITY (유잡음 채널 상한)</div>
            <div className="text-sm font-bold text-emerald-400 mt-1">
              {(shannonCap / 1000).toFixed(2)} kbps
            </div>
            <div className="text-[10px] text-neutral-300 mt-0.5">
              SNR = 10^({snrDb}/10) = {snrLinear.toFixed(1)} | B × log₂(1 + SNR)
            </div>
          </div>
        </div>
      </div>

      {/* 하단: 전파 지연 vs 전송 지연 비교기 */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="text-xs font-mono font-bold text-neutral-900 mb-3">
          [LAB 3.6] PROPAGATION DELAY vs. TRANSMISSION DELAY (전파 속도 = 2 × 10⁸ m/s)
        </div>
        <div className="grid grid-cols-3 gap-3 font-mono text-xs mb-3">
          <div>
            <span className="text-[10px] text-neutral-500 block">DISTANCE (km)</span>
            <input
              type="number"
              value={distanceKm}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setDistanceKm(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">PACKET SIZE (Bytes)</span>
            <input
              type="number"
              value={packetBytes}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setPacketBytes(Math.max(1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 block">BANDWIDTH (Mbps)</span>
            <input
              type="number"
              value={linkMbps}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLinkMbps(Math.max(0.1, Number(e.target.value)))}
              className="mt-1 w-full px-2 py-1 border border-neutral-300 bg-neutral-50 select-text"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">전파 지연 (Propagation = Distance / Speed)</div>
            <div className="font-bold text-neutral-900 mt-0.5">{propDelayMs.toFixed(3)} ms</div>
          </div>
          <div className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">전송 지연 (Transmission = Size / Bandwidth)</div>
            <div className="font-bold text-blue-600 mt-0.5">{transDelayMs.toFixed(3)} ms</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s3_2: SectionModule = {
  id: '3.2',
  sectionNum: '3.4 ~ 3.6',
  title: '전송 손상, 채널 용량(나이퀴스트·섀넌) 및 성능 지연',
  lead: '실제 전송 매체는 불완전하여 신호의 감쇠, 왜곡, 잡음을 일으킵니다. 이로 인해 결정되는 이론적 최대 데이터 전송률과 네트워크 4대 지연 요소를 계산합니다.',
  subsections: [
    {
      subNum: '3.4',
      title: '전송 손상 (Transmission Impairment)과 데시벨(dB)',
      paragraphs: [
        '매체를 통과하는 신호는 다음 세 가지 손상을 겪습니다.',
      ],
      bullets: [
        { label: '감쇠 (Attenuation)', text: '매체의 저항을 이겨내며 에너지가 열로 손실되어 신호 세기가 약해지는 현상. 증폭기(Amplifier)로 보상하며, 손실/이득은 상대 단위인 데시벨(dB)로 측정합니다.' },
        { label: '왜곡 (Distortion)', text: '복합 신호를 구성하는 각 주파수 성분의 전파 속도가 매체 내에서 서로 달라 수신측에 도착할 때 위상 차이가 생겨 신호 모양이 일그러지는 현상입니다.' },
        { label: '잡음 (Noise)', text: '열잡음(Thermal Noise: 전자의 무작위 열운동), 유도 잡음(모터/가전제품), 누화(Crosstalk: 인접 전선 간 간섭), 충격 잡음(Impulse Noise: 번개·전력 스파이크)이 원신호에 섞여 비트 오류를 유발합니다.' },
      ],
      formula: 'dB = 10 × log₁₀(P₂ / P₁)   |   SNR = 평균 신호 전력 / 평균 잡음 전력   |   SNR_dB = 10 × log₁₀(SNR)',
    },
    {
      subNum: '3.5',
      title: '데이터 전송률 한계: 나이퀴스트(Nyquist)와 섀넌(Shannon)',
      paragraphs: [
        '데이터 전송률은 가용 대역폭(B), 사용 가능한 신호 준위 수(L), 그리고 채널의 품질(잡음 수준, SNR)에 의해 제한됩니다.',
        '무잡음(Noiseless) 채널의 이론적 최대 전송률은 나이퀴스트 공식으로 구하며, 잡음이 있는(Noisy) 실제 채널의 절대적인 이론 상한은 섀넌 용량 공식으로 구합니다. 실제 설계 시에는 두 공식을 모두 사용하여 섀넌으로 최대 용량을 먼저 찾은 뒤 나이퀴스트로 필요한 신호 준위 L을 결정합니다.',
      ],
      formula: '나이퀴스트 (무잡음): BitRate = 2 × B × log₂(L)   |   섀넌 용량 (유잡음): C = B × log₂(1 + SNR)',
    },
    {
      subNum: '3.6',
      title: '네트워크 성능과 4대 지연(Latency) 요소',
      paragraphs: [
        '메시지 전체가 발신지를 떠나 목적지에 완전히 도착하기까지 걸리는 총 지연(Latency)은 네 가지 지연의 합으로 구성됩니다.',
      ],
      bullets: [
        { label: '1. 전파 시간 (Propagation Time)', text: '단일 비트가 매체의 시작점에서 끝점까지 이동하는 데 걸리는 시간 = 거리 / 전파 속도.' },
        { label: '2. 전송 시간 (Transmission Time)', text: '첫 번째 비트가 매체에 실린 순간부터 마지막 비트가 매체에 실릴 때까지 걸리는 시간 = 메시지 크기(bits) / 대역폭(bps).' },
        { label: '3. 큐잉 시간 (Queuing Time)', text: '라우터나 스위치 같은 중간 장치가 패킷을 처리하기 전 입력/출력 버퍼 대기열에서 기다리는 시간(트래픽 부하에 따라 가변).' },
        { label: '4. 처리 지연 (Processing Delay)', text: '중간 장치가 패킷 헤더의 오류를 검사하고 라우팅 테이블을 조회해 출력 포트를 결정하는 시간.' },
      ],
      formula: 'Latency = Propagation Time + Transmission Time + Queuing Time + Processing Delay',
    },
  ],
  examples: [
    {
      title: '예제 3.22 — 섀넌 용량과 나이퀴스트 공식을 결합한 신호 준위(L) 설계',
      problem: '대역폭이 20 kHz이고 SNR_dB = 40 dB인 채널이 있다. 이 채널의 이론적 최대 전송률(섀넌 용량)을 구하고, 이 전송률을 달성하기 위해 필요한 신호 준위 수(L)를 구하시오.',
      solutionSteps: [
        '먼저 SNR_dB = 40을 선형 SNR로 변환합니다: SNR = 10^(40/10) = 10,000.',
        '섀넌 용량 공식 적용: C = 20,000 × log₂(1 + 10,000) ≈ 20,000 × 13.29 ≈ 265.8 kbps.',
        '실제 설계를 위해 여유를 두고 260 kbps를 목표로 나이퀴스트 공식 적용: 260,000 = 2 × 20,000 × log₂(L) → log₂(L) = 6.5 → L = 2^6.5 ≈ 90.5.',
      ],
      answer: '최대 전송률은 약 265.8 kbps이며, 신호 준위는 2의 거듭제곱인 L = 64 또는 L = 128 준위를 선택합니다.',
    },
  ],
  problems: [
    {
      code: 'P-25',
      question: '길이 5,000 km의 광케이블(전파 속도 2 × 10^8 m/s)을 통해 1,000바이트 크기의 패킷을 1 Mbps 대역폭으로 전송할 때, 전파 지연과 전송 지연은 각각 얼마인가?',
      solution: '전파 지연 = (5,000 × 1,000 m) / (2 × 10^8 m/s) = 0.025 s = 25 ms. 전송 지연 = (1,000 × 8 bits) / (10^6 bps) = 0.008 s = 8 ms입니다.',
    },
  ],
  LabComponent: ChannelAndDelayLab,
};