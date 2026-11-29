'use client';

import React, { useState } from 'react';

export default function Ch16CellularSatSim() {
  const [clusterN, setClusterN] = useState<3 | 4 | 7>(7);
  const [orbit, setOrbit] = useState<'GEO' | 'MEO' | 'LEO'>('LEO');

  const orbitSpecs = {
    GEO: { alt: '35,786 km (적도 정지궤도)', rtt: '약 240 ~ 280 ms', count: '3기로 전 지구 커버', use: '위성 방송, 기상 관측' },
    MEO: { alt: '5,000 ~ 15,000 km (중궤도)', rtt: '약 50 ~ 100 ms', count: '24 ~ 32기 성상', use: 'GPS / Galileo 항법 시스템' },
    LEO: { alt: '500 ~ 2,000 km (저궤도)', rtt: '약 15 ~ 40 ms', count: '수백 ~ 수천 기 성상', use: '저지연 위성 인터넷 (Starlink 등)' },
  };

  const reuseRatio = Math.sqrt(3 * clusterN).toFixed(2);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 16 — Cellular Frequency Reuse & Satellite Orbits (GEO / MEO / LEO)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              셀룰러 주파수 재사용 클러스터(N={clusterN}) 및 위성 궤도별 전파 지연 비교
            </h3>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="text-neutral-500">CLUSTER SIZE (N):</span>
            {([3, 4, 7] as const).map((n) => (
              <button
                key={n}
                onClick={() => setClusterN(n)}
                className={`px-2.5 py-1 border ${
                  clusterN === n
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                N = {n}
              </button>
            ))}
          </div>
        </div>

        {/* 셀룰러 클러스터 채널 배분 & 재사용 비 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs">
          <div className="md:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-3 flex flex-wrap gap-2 items-center justify-center">
            {Array.from({ length: clusterN }, (_, idx) => (
              <div
                key={idx}
                className="w-20 h-16 border border-neutral-900 bg-white flex flex-col items-center justify-center"
              >
                <span className="text-[10px] text-neutral-400">CELL {idx + 1}</span>
                <span className="text-sm font-bold text-blue-600">Band f{idx + 1}</span>
              </div>
            ))}
          </div>

          <div className="md:col-span-5 border border-neutral-200 p-3.5 flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400">FREQUENCY REUSE METRICS</div>
              <div className="mt-1.5">클러스터 크기: <strong>N = {clusterN} cells</strong></div>
              <div>동일 채널 재사용 비 (D/R = √3N): <strong className="text-blue-600">{reuseRatio}</strong></div>
            </div>
            <p className="font-sans text-[11px] text-neutral-500 mt-2">
              N이 작을수록 단위 면적당 주파수 용량은 커지지만 동일 채널 간섭(Co-channel Interference)이 증가합니다.
            </p>
          </div>
        </div>

        {/* 위성 궤도 비교 (GEO / MEO / LEO) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex gap-1.5 mb-3 font-mono text-xs">
            {(['GEO', 'MEO', 'LEO'] as const).map((o) => (
              <button
                key={o}
                onClick={() => setOrbit(o)}
                className={`px-3 py-1.5 border ${
                  orbit === o
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                {o} SATELLITE
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs border border-neutral-200 bg-[#FCFCFD] p-3">
            <div>
              <div className="text-[10px] text-neutral-400">ALTITUDE</div>
              <div className="font-bold text-neutral-900 mt-0.5">{orbitSpecs[orbit].alt}</div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-400">PROPAGATION RTT</div>
              <div className="font-bold text-blue-600 mt-0.5">{orbitSpecs[orbit].rtt}</div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-400">CONSTELLATION</div>
              <div className="text-neutral-800 mt-0.5">{orbitSpecs[orbit].count}</div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-400">APPLICATION</div>
              <div className="text-neutral-800 mt-0.5">{orbitSpecs[orbit].use}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}