'use client';

import React, { useEffect } from 'react';

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
}

export default function Ch14BluetoothSim({ step, setStep, isPlaying }: Props) {
  const slots = [
    { slot: 0, freq: 'f0 (2402 MHz)', dir: 'P -> S1', desc: 'Slot 0 (625 μs): Primary가 주파수 f0에서 Secondary 1에게 폴링/데이터 프레임(366 μs)을 송신합니다.' },
    { slot: 1, freq: 'f1 (2441 MHz)', dir: 'S1 -> P', desc: 'Slot 1 (625 μs): 주파수 f1으로 도약(Hop) 후 선택된 Secondary 1만 Primary에게 응답합니다.' },
    { slot: 2, freq: 'f2 (2415 MHz)', dir: 'P -> S2', desc: 'Slot 2 (625 μs): 주파수 f2로 도약 후 Primary가 Secondary 2에게 데이터를 송신합니다.' },
    { slot: 3, freq: 'f3 (2476 MHz)', dir: 'S2 -> P', desc: 'Slot 3 (625 μs): 주파수 f3으로 도약 후 Secondary 2가 Primary에게 응답 프레임을 보냅니다.' },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= slots.length - 1 ? 0 : prev + 1));
    }, 1600);
    return () => clearInterval(timer);
  }, [isPlaying, setStep, slots.length]);

  const activeSlot = step % slots.length;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 14.23 — Bluetooth TDD & Frequency Hopping (FHSS)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              Slot {activeSlot} · Carrier: {slots[activeSlot].freq} ({slots[activeSlot].dir})
            </h3>
          </div>
          <span className="text-xs font-mono px-2 py-0.5 border border-neutral-300 bg-neutral-50">
            1 Slot = 625 μs
          </span>
        </div>

        <svg viewBox="0 0 820 270" className="w-full h-auto">
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1={130 + i * 160}
              y1="20"
              x2={130 + i * 160}
              y2="235"
              stroke="#D4D4D8"
              strokeDasharray="4 4"
            />
          ))}

          <text x="115" y="65" textAnchor="end" className="fill-neutral-900 text-xs font-semibold">Primary</text>
          <line x1="130" y1="60" x2="785" y2="60" stroke="#71717A" strokeWidth="1.2" />

          <text x="115" y="135" textAnchor="end" className="fill-neutral-900 text-xs font-semibold">Secondary 1</text>
          <line x1="130" y1="130" x2="785" y2="130" stroke="#71717A" strokeWidth="1.2" />

          <text x="115" y="205" textAnchor="end" className="fill-neutral-900 text-xs font-semibold">Secondary 2</text>
          <line x1="130" y1="200" x2="785" y2="200" stroke="#71717A" strokeWidth="1.2" />

          <g opacity={activeSlot === 0 ? 1 : 0.35}>
            <rect x="135" y="38" width="95" height="22" fill="#2563EB" />
            <text x="182" y="53" textAnchor="middle" className="fill-white text-[10px] font-mono">366 μs</text>
            <text x="242" y="53" className="fill-neutral-600 text-[10px] font-mono">Hop</text>
            <line x1="182" y1="65" x2="182" y2="122" stroke="#18181B" strokeWidth="1.5" />
            <polygon points="182,126 178,118 186,118" fill="#18181B" />
          </g>

          <g opacity={activeSlot === 1 ? 1 : 0.35}>
            <rect x="295" y="108" width="95" height="22" fill="#18181B" />
            <text x="342" y="123" textAnchor="middle" className="fill-white text-[10px] font-mono">366 μs</text>
            <text x="402" y="123" className="fill-neutral-600 text-[10px] font-mono">Hop</text>
            <line x1="342" y1="103" x2="342" y2="68" stroke="#18181B" strokeWidth="1.5" />
            <polygon points="342,64 338,72 346,72" fill="#18181B" />
          </g>

          <g opacity={activeSlot === 2 ? 1 : 0.35}>
            <rect x="455" y="38" width="95" height="22" fill="#2563EB" />
            <text x="502" y="53" textAnchor="middle" className="fill-white text-[10px] font-mono">366 μs</text>
            <text x="562" y="53" className="fill-neutral-600 text-[10px] font-mono">Hop</text>
            <line x1="502" y1="65" x2="502" y2="192" stroke="#18181B" strokeWidth="1.5" />
            <polygon points="502,196 498,188 506,188" fill="#18181B" />
          </g>

          <g opacity={activeSlot === 3 ? 1 : 0.35}>
            <rect x="615" y="178" width="95" height="22" fill="#18181B" />
            <text x="662" y="193" textAnchor="middle" className="fill-white text-[10px] font-mono">366 μs</text>
            <text x="722" y="193" className="fill-neutral-600 text-[10px] font-mono">Hop</text>
            <line x1="662" y1="173" x2="662" y2="68" stroke="#18181B" strokeWidth="1.5" />
            <polygon points="662,64 658,72 666,72" fill="#18181B" />
          </g>

          {slots.map((s, idx) => (
            <g key={s.slot} transform={`translate(${130 + idx * 160}, 238)`}>
              <rect
                x="25"
                y="0"
                width="110"
                height="22"
                fill={activeSlot === idx ? '#18181B' : '#F4F4F5'}
                stroke="#D4D4D8"
              />
              <text
                x="80"
                y="15"
                textAnchor="middle"
                className={`text-[11px] font-mono ${activeSlot === idx ? 'fill-white font-semibold' : 'fill-neutral-600'}`}
              >
                {s.freq.split(' ')[0]} ({s.freq.split(' ')[1]})
              </text>
            </g>
          ))}
        </svg>

        <p className="mt-4 pt-4 border-t border-neutral-200 text-xs text-neutral-700">
          {slots[activeSlot].desc}
        </p>
      </div>
    </div>
  );
}