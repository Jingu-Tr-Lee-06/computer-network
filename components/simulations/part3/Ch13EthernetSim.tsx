'use client';

import React, { useState } from 'react';

export default function Ch13EthernetSim() {
  const [payloadSize, setPayloadSize] = useState<number>(30);
  const [gen, setGen] = useState<'10M' | '100M' | '1G' | '10G'>('100M');

  const minPayload = 46;
  const paddingBytes = Math.max(0, minPayload - payloadSize);
  const effectivePayload = payloadSize + paddingBytes;
  const totalFrameBytes = 6 + 6 + 2 + effectivePayload + 4; // Preamble/SFD 제외 64~1518B

  const genSpecs = {
    '10M': { name: 'Standard Ethernet (10 Mbps)', csma: 'Half-Duplex CSMA/CD 필수', media: '10BASE-T (UTP Cat 3/5)' },
    '100M': { name: 'Fast Ethernet (100 Mbps)', csma: 'Half/Full-Duplex (Auto-Negotiation)', media: '100BASE-TX / FX' },
    '1G': { name: 'Gigabit Ethernet (1 Gbps)', csma: 'Full-Duplex 표준 (반이중 시 Carrier Extension)', media: '1000BASE-T / SX / LX' },
    '10G': { name: '10-Gigabit Ethernet (10 Gbps)', csma: 'Full-Duplex 전용 (CSMA/CD 완전 폐기)', media: '10GBASE-SR / LR (광섬유)' },
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 13 — IEEE 802.3 Ethernet Frame & Generations
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              이더넷 프레임 구조(최소 64B 패딩) 및 세대별 진화 비교
            </h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-neutral-500">UPPER DATA (B):</span>
            <input
              type="number"
              min={1}
              max={1500}
              value={payloadSize}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setPayloadSize(Math.min(1500, Math.max(1, Number(e.target.value))))}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
            />
          </div>
        </div>

        {/* 프레임 블록 다이어그램 */}
        <div>
          <div className="flex flex-wrap border border-neutral-900 font-mono text-[11px] text-center">
            <div className="p-2.5 bg-neutral-100 border-r border-neutral-300">
              <div className="font-bold">Preamble+SFD</div>
              <div className="text-[10px] text-neutral-500">7B + 1B</div>
            </div>
            <div className="p-2.5 bg-blue-50 border-r border-neutral-300 text-blue-950">
              <div className="font-bold">Dst MAC</div>
              <div className="text-[10px]">6 Bytes</div>
            </div>
            <div className="p-2.5 bg-blue-50 border-r border-neutral-300 text-blue-950">
              <div className="font-bold">Src MAC</div>
              <div className="text-[10px]">6 Bytes</div>
            </div>
            <div className="p-2.5 bg-neutral-50 border-r border-neutral-300">
              <div className="font-bold">Type/Len</div>
              <div className="text-[10px]">2 Bytes</div>
            </div>
            <div className="flex-1 p-2.5 bg-white border-r border-neutral-300">
              <div className="font-bold">Data ({payloadSize}B) + Pad ({paddingBytes}B)</div>
              <div className="text-[10px] text-neutral-500">Min 46B ~ Max 1500B</div>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-950">
              <div className="font-bold">CRC-32</div>
              <div className="text-[10px]">4 Bytes</div>
            </div>
          </div>

          <div className="mt-2 flex justify-between text-xs font-mono text-neutral-600">
            <span>
              MAC 프레임 크기(Preamble 제외): <strong>{totalFrameBytes} Bytes</strong>{' '}
              {paddingBytes > 0 && <span className="text-blue-600">(최소 64B 보장을 위해 {paddingBytes}B 패딩 추가됨)</span>}
            </span>
            <span>64B = 512 bits</span>
          </div>
        </div>

        {/* 이더넷 세대별 비교 탭 */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex gap-1.5 mb-3 font-mono text-xs">
            {(['10M', '100M', '1G', '10G'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGen(g)}
                className={`px-3 py-1.5 border ${
                  gen === g
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-200 text-neutral-700'
                }`}
              >
                {g}bps
              </button>
            ))}
          </div>

          <div className="border border-neutral-200 bg-[#FCFCFD] p-4 grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
            <div>
              <div className="text-[10px] text-neutral-400">GENERATION</div>
              <div className="font-bold text-neutral-900 mt-0.5">{genSpecs[gen].name}</div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-400">MAC / DUPLEX MODE</div>
              <div className="font-semibold text-blue-600 mt-0.5">{genSpecs[gen].csma}</div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-400">PHYSICAL MEDIUM</div>
              <div className="text-neutral-800 mt-0.5">{genSpecs[gen].media}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}