'use client';

import React, { useState } from 'react';

export default function Ch07MediaSim() {
  const [loss1, setLoss1] = useState(-3);
  const [ampGain, setAmpGain] = useState(7);
  const [loss2, setLoss2] = useState(-3);
  const [incidentAngle, setIncidentAngle] = useState(65); // 입사각 (도)

  const totalDb = loss1 + ampGain + loss2;
  const powerRatio = Math.pow(10, totalDb / 10);
  const criticalAngle = 60; // 코어-클래딩 임계각 예시 (60도)
  const isTotalReflection = incidentAngle > criticalAngle;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        <div className="border-b border-neutral-200 pb-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
            Chapter 07 — Transmission Media (Decibel Attenuation & Optical Fiber Refraction)
          </span>
          <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
            다구간 데시벨(dB) 신호 전력 이득/손실 및 광섬유 임계각 실험
          </h3>
        </div>

        {/* 상단: 구간별 dB 누적 계산기 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">1. CABLE SEGMENT 1 (dB)</div>
            <input
              type="number"
              value={loss1}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLoss1(Number(e.target.value))}
              className="mt-1.5 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">2. AMPLIFIER GAIN (dB)</div>
            <input
              type="number"
              value={ampGain}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setAmpGain(Number(e.target.value))}
              className="mt-1.5 w-full px-2 py-1 border border-neutral-300 bg-white font-bold text-blue-600 select-text"
            />
          </div>
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">3. CABLE SEGMENT 2 (dB)</div>
            <input
              type="number"
              value={loss2}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLoss2(Number(e.target.value))}
              className="mt-1.5 w-full px-2 py-1 border border-neutral-300 bg-white font-bold select-text"
            />
          </div>
          <div className="border border-neutral-900 p-3 bg-neutral-900 text-white">
            <div className="text-[10px] text-neutral-400">NET GAIN / POWER RATIO</div>
            <div className="text-sm font-bold text-emerald-400 mt-1">
              {totalDb >= 0 ? `+${totalDb}` : totalDb} dB ({powerRatio.toFixed(2)}×)
            </div>
          </div>
        </div>

        {/* 하단: 광섬유(Optical Fiber) 입사각 및 전반사 시각화 */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 font-mono text-xs">
            <span className="font-semibold text-neutral-800">
              OPTICAL FIBER TOTAL INTERNAL REFLECTION (Critical Angle = {criticalAngle}°)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500">INCIDENT ANGLE (I): {incidentAngle}°</span>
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

          <svg viewBox="0 0 600 130" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
            {/* Cladding & Core */}
            <rect x="0" y="0" width="600" height="30" fill="#F4F4F5" />
            <rect x="0" y="100" width="600" height="30" fill="#F4F4F5" />
            <line x1="0" y1="30" x2="600" y2="30" stroke="#71717A" strokeWidth="1.5" />
            <line x1="0" y1="100" x2="600" y2="100" stroke="#71717A" strokeWidth="1.5" />

            <text x="12" y="20" className="fill-neutral-500 text-[10px] font-mono">Cladding (Low Density)</text>
            <text x="12" y="68" className="fill-neutral-400 text-[10px] font-mono">Core (High Density)</text>

            {/* 광선 경로 */}
            {isTotalReflection ? (
              <polyline
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.4"
                points="60,85 200,30 360,100 520,30"
              />
            ) : (
              <>
                <line x1="60" y1="85" x2="200" y2="30" stroke="#DC2626" strokeWidth="2.2" />
                <line x1="200" y1="30" x2="290" y2="5" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 2" />
                <text x="305" y="18" className="fill-red-600 text-[10px] font-mono font-bold">
                  REFRACTED OUT (I ≤ Critical Angle → Signal Loss!)
                </text>
              </>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}