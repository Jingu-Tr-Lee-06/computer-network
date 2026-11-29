'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function GuidedMediaLab() {
  const [incidentAngle, setIncidentAngle] = useState(66);
  const [wavelengthNm, setWavelengthNm] = useState(1100);
  const [utpDistKm, setUtpDistKm] = useState(10);

  const criticalAngle = 60;
  const isTotalReflection = incidentAngle > criticalAngle;

  // 광섬유 파장 기반 대역폭 계산 (P-3 모델: c = 2 * 10^8 m/s)
  const cFiber = 2e8;
  const fHighThz = cFiber / (1000 * 1e-9) / 1e12; // 200 THz
  const fLowThz = cFiber / (wavelengthNm * 1e-9) / 1e12;
  const opticalBwThz = fHighThz - fLowThz;

  // 18-gauge UTP 거리별 감쇠 근사 (1kHz, 10kHz, 100kHz)
  const att1k = (utpDistKm * 0.7).toFixed(1);
  const att10k = (utpDistKm * 2.1).toFixed(1);
  const att100k = (utpDistKm * 6.5).toFixed(1);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. 광섬유(Optical Fiber) 임계각 & 전반사 시뮬레이터 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 7.2.3] OPTICAL FIBER TOTAL INTERNAL REFLECTION (임계각 = {criticalAngle}°)
          </span>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-neutral-500">입사각 (I): {incidentAngle}°</span>
            <input
              type="range"
              min={30}
              max={85}
              value={incidentAngle}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setIncidentAngle(Number(e.target.value))}
              className="w-28 accent-blue-600"
            />
          </div>
        </div>

        <svg viewBox="0 0 600 120" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
          <rect x="0" y="0" width="600" height="28" fill="#F4F4F5" />
          <rect x="0" y="92" width="600" height="28" fill="#F4F4F5" />
          <line x1="0" y1="28" x2="600" y2="28" stroke="#71717A" strokeWidth="1.5" />
          <line x1="0" y1="92" x2="600" y2="92" stroke="#71717A" strokeWidth="1.5" />
          <text x="12" y="18" className="fill-neutral-500 text-[10px] font-mono">Cladding (저밀도 유리/플라스틱)</text>
          <text x="12" y="64" className="fill-neutral-400 text-[10px] font-mono">Core (고밀도 유리 코어)</text>

          {isTotalReflection ? (
            <polyline fill="none" stroke="#2563EB" strokeWidth="2.4" points="50,80 190,28 350,92 510,28" />
          ) : (
            <>
              <line x1="50" y1="80" x2="190" y2="28" stroke="#DC2626" strokeWidth="2.2" />
              <line x1="190" y1="28" x2="275" y2="4" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 2" />
              <text x="290" y="17" className="fill-red-600 text-[10px] font-mono font-bold">
                REFRACTED OUT (I ≤ 임계각 → 클래딩 외부로 굴절 손실)
              </text>
            </>
          )}
        </svg>
      </div>

      {/* 2. UTP 거리별 감쇠 및 광파장 대역폭 계산기 (P-1, P-3 모델) */}
      <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-2">
          <div className="text-[10px] text-neutral-500 font-bold">18-GAUGE UTP 거리별 감쇠 (문제 P-1 모델)</div>
          <div className="flex items-center justify-between">
            <span>케이블 거리 (km):</span>
            <select
              value={utpDistKm}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setUtpDistKm(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-white"
            >
              {[1, 10, 15, 20].map((d) => (
                <option key={d} value={d}>{d} km</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-1 text-center pt-1">
            <div className="p-1.5 bg-white border border-neutral-200">1 kHz: <strong>{att1k} dB</strong></div>
            <div className="p-1.5 bg-white border border-neutral-200">10 kHz: <strong>{att10k} dB</strong></div>
            <div className="p-1.5 bg-white border border-neutral-200">100 kHz: <strong>{att100k} dB</strong></div>
          </div>
        </div>

        <div className="border border-blue-200 p-3 bg-blue-50/30 space-y-2">
          <div className="text-[10px] text-blue-700 font-bold">광파장(1000nm ~ λ) 대역폭 (문제 P-3 모델)</div>
          <div className="flex items-center justify-between">
            <span>상한 파장 λ (nm):</span>
            <select
              value={wavelengthNm}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setWavelengthNm(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-white"
            >
              {[1100, 1200, 1300, 1400].map((w) => (
                <option key={w} value={w}>{w} nm</option>
              ))}
            </select>
          </div>
          <div className="p-1.5 bg-white border border-blue-200 text-center">
            가용 대역폭 B = <strong>{opticalBwThz.toFixed(2)} THz</strong> ({(opticalBwThz * 1000).toFixed(0)} GHz)
          </div>
        </div>
      </div>
    </div>
  );
}

export const s7_1: SectionModule = {
  id: '7.1',
  sectionNum: '7.1 ~ 7.2',
  title: '전송 매체 개요 및 유도 매체 (꼬임쌍선 · 동축 · 광섬유)',
  lead: '전송 매체(Transmission Media)는 인터넷 모델에서 물리층 아래(계층 0)에 위치하며 물리층에 의해 직접 제어됩니다. 물리적 도체를 사용하는 유도 매체(Guided Media) 세 가지를 상세히 비교합니다.',
  subsections: [
    {
      subNum: '7.1 ~ 7.2.1',
      title: '전송 매체 위치와 꼬임쌍선 케이블 (Twisted-Pair Cable)',
      paragraphs: [
        '꼬임쌍선(Twisted-Pair)은 각각 플라스틱 피복으로 절연된 두 개의 구리 도선을 서로 나선형으로 꼬아 만든 케이블입니다. 두 선을 꼬는 핵심 이유는 외부 전자기 잡음과 누화(Crosstalk)가 두 선에 미치는 영향을 균등하게 상쇄시켜 수신측 차동 신호의 잡음 간섭을 줄이기 위함입니다.',
        '비차폐 꼬임쌍선(UTP)은 가장 널리 쓰이며 EIA 등급(Cat 5e, Cat 6, Cat 6A 등)과 RJ-45 커넥터를 사용합니다. 차폐 꼬임쌍선(STP)은 금속 포일 차폐막을 추가해 잡음 내성을 높였으나 부피가 크고 비쌉니다.',
      ],
    },
    {
      subNum: '7.2.2 ~ 7.2.3',
      title: '동축 케이블(Coaxial) 및 광섬유 케이블(Fiber-Optic Cable)',
      paragraphs: [
        '동축 케이블(Coaxial Cable)은 중앙의 구리 심선과 이를 둘러싼 절연체, 외부 금속 그물망 차폐 도체, 플라스틱 외피로 구성되며 RG 등급(RG-59, RG-11)과 BNC 커넥터를 사용합니다. 외부 도체가 잡음 차폐 역할을 수행해 꼬임쌍선보다 높은 주파수 대역폭을 지원합니다.',
        '광섬유 케이블(Fiber-Optic Cable)은 고밀도 유리/플라스틱 코어(Core)와 그보다 굴절률이 낮은 클래딩(Cladding)으로 이루어지며, 빛의 전반사(Total Internal Reflection: 입사각이 임계각보다 클 때 경계면에서 100% 반사) 원리를 이용해 빛 펄스로 데이터를 전송합니다. SC, ST, MT-RJ 커넥터를 사용합니다.',
      ],
      table: {
        headers: ['유도 매체 유형', '전송 신호 형태', '주요 커넥터 / 규격', '핵심 장점 및 응용 분야'],
        rows: [
          ['꼬임쌍선 (UTP / STP)', '전기 신호 (구리선)', 'RJ-45 / Cat 5e, 6, 6A', '저렴하고 설치 용이. 현대 이더넷 LAN(10BASE-T ~ 10GBASE-T), 전화 가입자선'],
          ['동축 케이블 (Coaxial)', '전기 신호 (중앙 심선)', 'BNC / RG-59, RG-11', '외부 도체 차폐로 잡음 억제. 케이블 TV(CATV) 망, 구형 버스형 이더넷'],
          ['광섬유 (Single / Multimode)', '빛 펄스 (레이저/LED)', 'SC, ST, LC / SMF, MMF', '초광대역폭, 극저감쇠, 전자기 간섭(EMI) 완전 면역, 도청 불가. 장거리 백본망'],
        ],
      },
      formula: '광파장-주파수 대역폭 변환: f = c / λ   (광섬유 내 빛의 속도 c ≈ 2 × 10⁸ m/s)',
    },
  ],
  examples: [
    {
      title: '예제 (심화문제 P-3) — 광섬유 파장 범위에 따른 가용 대역폭(Hz) 계산',
      problem: '전파 속도가 2 × 10^8 m/s인 광섬유에서 1,000 nm부터 1,200 nm까지의 파장 범위를 갖는 빛의 대역폭(Hz)을 계산하시오.',
      solutionSteps: [
        '파장이 짧을수록 주파수가 높으므로 최고 주파수 f_high = (2 × 10^8) / (1,000 × 10^-9) = 2 × 10^14 Hz = 200 THz입니다.',
        '최저 주파수 f_low = (2 × 10^8) / (1,200 × 10^-9) ≈ 1.6667 × 10^14 Hz = 166.67 THz입니다.',
        '대역폭 B = f_high - f_low = 200 THz - 166.67 THz = 33.33 THz입니다.',
      ],
      answer: '가용 대역폭은 약 33.33 THz (33,333 GHz)입니다.',
    },
  ],
  problems: [
    {
      code: 'P-2',
      question: '18-gauge UTP 케이블의 길이가 1 km에서 20 km로 증가함에 따라 주파수별 감쇠(dB)가 급격히 커진다. 길이가 증가함에 따라 UTP 케이블의 유효 대역폭이 감소하는 이유를 추론하시오.',
      solution: '감쇠는 주파수가 높을수록, 그리고 케이블 길이가 길수록 급격히 증가합니다. 케이블 길이가 길어지면 높은 주파수 대역의 신호 세기가 수신측 잡음 수준 이하로 떨어져 복원이 불가능해지므로, 실질적으로 통과시킬 수 있는 유효 대역폭(Bandwidth)이 좁아집니다.',
    },
  ],
  LabComponent: GuidedMediaLab,
};