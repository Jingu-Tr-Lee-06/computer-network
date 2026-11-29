'use client';

import React, { useState } from 'react';

export default function Ch04LineCodingSim() {
  const [bits, setBits] = useState('01001110');
  const [scheme, setScheme] = useState('MANCHESTER');

  const schemes = [
    { id: 'NRZ_L', name: 'NRZ-L (Polar)', desc: '0은 양전압(+V), 1은 음전압(-V)으로 직접 매핑합니다.' },
    { id: 'NRZ_I', name: 'NRZ-I (Invert on 1)', desc: '비트 1을 만날 때마다 신호 레벨을 반전시킵니다.' },
    { id: 'RZ', name: 'Polar RZ', desc: '비트 중간에 항상 0V로 복귀하여 동기화를 제공합니다.' },
    { id: 'MANCHESTER', name: 'Manchester', desc: '비트 중앙에서 전이 발생: 0은 High→Low, 1은 Low→High.' },
    { id: 'DIFF_MANCHESTER', name: 'Diff. Manchester', desc: '항상 중앙 전이가 있으며, 0일 때 시작점에서 추가 반전합니다.' },
    { id: 'AMI', name: 'Bipolar AMI', desc: '0은 0V(중립), 1은 +V와 -V를 번갈아 사용합니다.' },
  ];

  const cleanBits = bits.replace(/[^01]/g, '').slice(0, 14) || '0';
  const bitWidth = 56;
  const svgWidth = cleanBits.length * bitWidth + 80;

  const buildPolyline = () => {
    const points: string[] = [];
    let currentLevel = -1; // -1: +V (y=50), 0: 0V (y=100), 1: -V (y=150)
    let amiPolarity = -1;

    const levelToY = (lvl: number) => (lvl === -1 ? 50 : lvl === 0 ? 100 : 150);

    cleanBits.split('').forEach((bit, idx) => {
      const xStart = 50 + idx * bitWidth;
      const xMid = xStart + bitWidth / 2;
      const xEnd = xStart + bitWidth;

      if (scheme === 'NRZ_L') {
        const lvl = bit === '0' ? -1 : 1;
        points.push(`${xStart},${levelToY(lvl)}`, `${xEnd},${levelToY(lvl)}`);
      } else if (scheme === 'NRZ_I') {
        if (bit === '1') currentLevel = currentLevel === -1 ? 1 : -1;
        points.push(`${xStart},${levelToY(currentLevel)}`, `${xEnd},${levelToY(currentLevel)}`);
      } else if (scheme === 'RZ') {
        const y = bit === '1' ? 50 : 150;
        points.push(`${xStart},${y}`, `${xMid},${y}`, `${xMid},100`, `${xEnd},100`);
      } else if (scheme === 'MANCHESTER') {
        if (bit === '0') {
          points.push(`${xStart},50`, `${xMid},50`, `${xMid},150`, `${xEnd},150`);
        } else {
          points.push(`${xStart},150`, `${xMid},150`, `${xMid},50`, `${xEnd},50`);
        }
      } else if (scheme === 'DIFF_MANCHESTER') {
        if (bit === '0') currentLevel = currentLevel === -1 ? 1 : -1;
        const firstY = levelToY(currentLevel);
        currentLevel = currentLevel === -1 ? 1 : -1;
        const secondY = levelToY(currentLevel);
        points.push(`${xStart},${firstY}`, `${xMid},${firstY}`, `${xMid},${secondY}`, `${xEnd},${secondY}`);
      } else if (scheme === 'AMI') {
        if (bit === '0') {
          points.push(`${xStart},100`, `${xEnd},100`);
        } else {
          const y = levelToY(amiPolarity);
          amiPolarity = amiPolarity === -1 ? 1 : -1;
          points.push(`${xStart},${y}`, `${xEnd},${y}`);
        }
      }
    });

    return points.join(' ');
  };

  const activeScheme = schemes.find((s) => s.id === scheme);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 4.5 — Digital-to-Digital Line Coding
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">{activeScheme?.name}</h3>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-mono text-neutral-500">BIT STREAM:</label>
            <input
              type="text"
              value={bits}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setBits(e.target.value.replace(/[^01]/g, '').slice(0, 14))}
              placeholder="01001110"
              className="px-2.5 py-1 text-xs font-mono tracking-widest border border-neutral-300 bg-neutral-50 text-neutral-900 select-text focus:outline-none focus:border-neutral-900 w-36"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {schemes.map((s) => (
            <button
              key={s.id}
              onClick={() => setScheme(s.id)}
              className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                scheme === s.id
                  ? 'border-neutral-900 bg-neutral-900 text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="w-full overflow-x-auto border border-neutral-200 bg-[#FCFCFD] p-4">
          <svg viewBox={`0 0 ${svgWidth} 195`} className="w-full min-w-[540px] h-auto">
            <line x1="40" y1="50" x2={svgWidth - 20} y2="50" stroke="#E4E4E7" strokeDasharray="3 3" />
            <line x1="40" y1="100" x2={svgWidth - 20} y2="100" stroke="#A1A1AA" strokeWidth="1" />
            <line x1="40" y1="150" x2={svgWidth - 20} y2="150" stroke="#E4E4E7" strokeDasharray="3 3" />

            <text x="32" y="53" textAnchor="end" className="fill-neutral-400 text-[10px] font-mono">+V</text>
            <text x="32" y="103" textAnchor="end" className="fill-neutral-600 text-[10px] font-mono">0V</text>
            <text x="32" y="153" textAnchor="end" className="fill-neutral-400 text-[10px] font-mono">-V</text>

            {cleanBits.split('').map((b, i) => {
              const x = 50 + i * bitWidth;
              return (
                <g key={i}>
                  <line x1={x} y1="25" x2={x} y2="175" stroke="#E4E4E7" strokeWidth="1" />
                  <text
                    x={x + bitWidth / 2}
                    y="20"
                    textAnchor="middle"
                    className="fill-neutral-900 text-xs font-mono font-semibold"
                  >
                    {b}
                  </text>
                </g>
              );
            })}
            <line
              x1={50 + cleanBits.length * bitWidth}
              y1="25"
              x2={50 + cleanBits.length * bitWidth}
              y2="175"
              stroke="#E4E4E7"
              strokeWidth="1"
            />

            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.4"
              strokeLinejoin="miter"
              points={buildPolyline()}
            />
          </svg>
        </div>

        <p className="mt-4 text-xs text-neutral-600">{activeScheme?.desc}</p>
      </div>
    </div>
  );
}