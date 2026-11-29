'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SatelliteOrbitLab() {
  const [orbit, setOrbit] = useState<'GEO' | 'MEO' | 'LEO'>('GEO');

  const specs = {
    GEO: {
      name: '정지궤도 위성 (Geostationary Earth Orbit)',
      altitudeKm: 35786,
      period: '24시간 (지구 자전 주기와 동일 → 지상에서 정지해 보임)',
      satellites: '적도 상공 120° 간격으로 3기 배치 시 전 지구(극지방 제외) 커버',
      apps: '위성 TV 방송, 기상 관측, 대륙간 중계',
    },
    MEO: {
      name: '중궤도 위성 (Medium Earth Orbit)',
      altitudeKm: 10000,
      period: '약 6 ~ 8시간',
      satellites: '약 24 ~ 32기 성상 구성',
      apps: 'GPS (미국, 고도 약 20,200km, 6개 궤도면 24기), GLONASS, Galileo',
    },
    LEO: {
      name: '저궤도 위성 (Low Earth Orbit)',
      altitudeKm: 780,
      period: '약 90 ~ 120분 (고속 공전 → 위성간 핸드오프 필수)',
      satellites: '수십 ~ 수천 기 성상 (Iridium 66기, Globalstar 48기, Starlink 등)',
      apps: '저지연 위성 광대역 인터넷, 위성 전화, 지구 관측',
    },
  };

  const cur = specs[orbit];
  // 왕복 전파 지연 RTT (지구 → 위성 → 지구 왕복 2회 = 4 × 고도 / 광속 3×10^8 m/s)
  const oneWayUpDownMs = ((2 * cur.altitudeKm * 1000) / 3e8) * 1000;
  const rttMs = oneWayUpDownMs * 2;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 16.3] SATELLITE ORBIT ALTITUDE & PROPAGATION DELAY (RTT) SIMULATOR
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {(['GEO', 'MEO', 'LEO'] as const).map((o) => (
            <button
              key={o}
              onClick={() => setOrbit(o)}
              className={`px-3 py-1 border ${
                orbit === o ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">평균 궤도 고도 (Altitude)</div>
          <div className="text-base font-bold text-neutral-900 mt-0.5">{cur.altitudeKm.toLocaleString()} km</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">단방향 위성 경유 지연 (Up + Down)</div>
          <div className="text-base font-bold text-blue-950 mt-0.5">{oneWayUpDownMs.toFixed(1)} ms</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400">왕복 전파 지연 (RTT)</div>
          <div className="text-base font-bold text-emerald-400 mt-0.5">{rttMs.toFixed(1)} ms</div>
        </div>
      </div>

      <div className="border border-neutral-200 p-3 bg-neutral-50 text-xs space-y-1 text-neutral-700">
        <div><strong>궤도 명칭:</strong> {cur.name}</div>
        <div><strong>공전 주기:</strong> {cur.period}</div>
        <div><strong>위성 구성 및 응용:</strong> {cur.satellites} — {cur.apps}</div>
      </div>
    </div>
  );
}

export const s16_2: SectionModule = {
  id: '16.2',
  sectionNum: '16.3',
  title: '위성 네트워크 (GEO · MEO · LEO 궤도 및 GPS · 위성 인터넷)',
  lead: '인공위성은 상공에서 마이크로파 중계기(트랜스폰더) 역할을 수행합니다. 궤도 고도에 따른 GEO, MEO, LEO 위성 시스템의 공전 주기, 지연 시간 및 대표 응용을 학습합니다.',
  subsections: [
    {
      subNum: '16.3.1 ~ 16.3.4',
      title: '궤도 유형(적도·경사·극궤도)과 3대 위성 시스템 (GEO · MEO · LEO)',
      paragraphs: [
        '위성 궤도는 적도면과의 각도에 따라 적도 궤도(Equatorial), 극궤도(Polar), 경사 궤도(Inclined)로 나뉘며, 지구 표면으로부터의 고도에 따라 GEO, MEO, LEO 세 범주로 분류됩니다.',
        '정지궤도(GEO) 위성은 적도 상공 약 35,786 km에서 지구 자전 속도와 동일한 주기로 공전하므로 지상 안테나를 추적 회전시킬 필요가 없으나 전파 왕복 지연(RTT)이 약 480~550 ms로 길어 실시간 음성 통화에는 불리합니다. 반면 저궤도(LEO, 500~2,000 km) 위성은 지연 시간이 수십 ms로 매우 짧지만 위성이 빠르게 이동하므로 위성 간 링크(ISL)와 빈번한 핸드오프가 필요합니다.',
      ],
      formula: '전파 지연 = 거리 / 광속(c = 3 × 10⁸ m/s)   |   상향 링크(Uplink) 주파수 > 하향 링크(Downlink) 주파수',
    },
  ],
  problems: [
    {
      code: 'P-14',
      question: '고도 35,786 km 상공의 GEO 위성을 통해 한 지상국에서 다른 지상국으로 메시지를 보낼 때, 최소 전파 지연(단방향: 지상→위성→지상)은 얼마인가?(광속 c = 3 × 10^8 m/s)',
      solution: '총 이동 거리 = 2 × 35,786 km = 71,572 km = 7.1572 × 10^7 m. 최소 전파 지연 = (7.1572 × 10^7) / (3 × 10^8) ≈ 0.2386 s = 약 238.6 ms (왕복 RTT는 약 477 ms)입니다.',
    },
  ],
  LabComponent: SatelliteOrbitLab,
};