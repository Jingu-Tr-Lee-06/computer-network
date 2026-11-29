'use client';

import React, { useState } from 'react';

export default function Ch12MacSim() {
  const [loadG, setLoadG] = useState<number>(1.0);

  // 이론적 처리율 공식
  const pureAlohaS = loadG * Math.exp(-2 * loadG);
  const slottedAlohaS = loadG * Math.exp(-loadG);
  // 1-persistent / non-persistent 근사 처리율 곡선 (a = 0.05 가정)
  const a = 0.05;
  const csmaCdS =
    (loadG * Math.exp(-a * loadG)) /
    (loadG * (1 + 2 * a) + Math.exp(-a * loadG));

  // 그래프 좌표 생성 (G: 0 ~ 3.0)
  const w = 480;
  const h = 210;
  const padL = 45;
  const padB = 30;
  const plotW = w - padL - 20;
  const plotH = h - padB - 20;

  const toX = (g: number) => padL + (g / 3.0) * plotW;
  const toY = (s: number) => 20 + plotH - s * plotH;

  const buildCurve = (fn: (g: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const g = (i / 60) * 3.0;
      pts.push(`${toX(g)},${toY(Math.min(1, fn(g)))}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 12.6 & 12.16 — Random Access Throughput (S vs. G)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              매체 접근 제어(ALOHA / Slotted ALOHA / CSMA) 처리율 비교 실험
            </h3>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-neutral-500">OFFERED LOAD (G):</span>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={loadG}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setLoadG(parseFloat(e.target.value))}
              className="w-28 accent-neutral-900"
            />
            <span className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 font-bold">
              G = {loadG.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 처리율 곡선 SVG */}
          <div className="lg:col-span-8 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              {/* 축선 */}
              <line x1={padL} y1="20" x2={padL} y2={20 + plotH} stroke="#71717A" strokeWidth="1.2" />
              <line x1={padL} y1={20 + plotH} x2={padL + plotW} y2={20 + plotH} stroke="#71717A" strokeWidth="1.2" />

              {/* Y축 눈금 */}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={toY(val)}
                    x2={padL + plotW}
                    y2={toY(val)}
                    stroke="#E4E4E7"
                    strokeDasharray="3 3"
                  />
                  <text x={padL - 6} y={toY(val) + 3} textAnchor="end" className="fill-neutral-400 text-[9px] font-mono">
                    {val.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* X축 눈금 */}
              {[0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((gVal) => (
                <text
                  key={gVal}
                  x={toX(gVal)}
                  y={20 + plotH + 14}
                  textAnchor="middle"
                  className="fill-neutral-500 text-[9px] font-mono"
                >
                  {gVal.toFixed(1)}
                </text>
              ))}

              {/* 3개 프로토콜 곡선 */}
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="2"
                points={buildCurve(
                  (g) => (g * Math.exp(-a * g)) / (g * (1 + 2 * a) + Math.exp(-a * g))
                )}
              />
              <polyline
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                points={buildCurve((g) => g * Math.exp(-g))}
              />
              <polyline
                fill="none"
                stroke="#18181B"
                strokeWidth="2"
                strokeDasharray="4 2"
                points={buildCurve((g) => g * Math.exp(-2 * g))}
              />

              {/* 현재 G 수직 기준선 및 교차점 */}
              <line
                x1={toX(loadG)}
                y1="20"
                x2={toX(loadG)}
                y2={20 + plotH}
                stroke="#DC2626"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <circle cx={toX(loadG)} cy={toY(csmaCdS)} r="4" fill="#059669" />
              <circle cx={toX(loadG)} cy={toY(slottedAlohaS)} r="4" fill="#2563EB" />
              <circle cx={toX(loadG)} cy={toY(pureAlohaS)} r="4" fill="#18181B" />
            </svg>
          </div>

          {/* 우측: 현재 부하 G에서의 수치 비교 */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3 font-mono text-xs">
            <div className="border border-emerald-200 bg-emerald-50/50 p-3">
              <div className="text-[10px] text-emerald-700 font-bold">CSMA/CD (Carrier Sense)</div>
              <div className="text-base font-bold text-neutral-900 mt-1">
                S = {(csmaCdS * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">전송 전 채널 감지(1-Persistent)</div>
            </div>

            <div className="border border-blue-200 bg-blue-50/50 p-3">
              <div className="text-[10px] text-blue-700 font-bold">SLOTTED ALOHA (S = G·e^-G)</div>
              <div className="text-base font-bold text-neutral-900 mt-1">
                S = {(slottedAlohaS * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">최대 36.8% (G = 1.0일 때)</div>
            </div>

            <div className="border border-neutral-200 bg-neutral-50 p-3">
              <div className="text-[10px] text-neutral-700 font-bold">PURE ALOHA (S = G·e^-2G)</div>
              <div className="text-base font-bold text-neutral-900 mt-1">
                S = {(pureAlohaS * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">최대 18.4% (G = 0.5일 때)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}