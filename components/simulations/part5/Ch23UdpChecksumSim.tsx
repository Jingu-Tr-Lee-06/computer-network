'use client';

import React, { useState } from 'react';

export default function Ch23UdpChecksumSim() {
  const [srcPort, setSrcPort] = useState(52000);
  const [dstPort, setDstPort] = useState(53);
  const [payloadLen, setPayloadLen] = useState(12);

  const udpLength = 8 + payloadLen;
  // 간략화된 16비트 워드 합산 및 1의 보수 연산 시연
  const pseudoSum = (0x0a00 + 0x0001 + 0x0808 + 0x0808 + 17 + udpLength + srcPort + dstPort + udpLength) & 0xffff;
  const checksumHex = (~pseudoSum & 0xffff).toString(16).toUpperCase().padStart(4, '0');

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 23 — Transport Layer & UDP Pseudoheader Checksum
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              UDP 8바이트 헤더 구조 및 의사헤더(Pseudoheader) 1의 보수 검사합
            </h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span>SrcPort:</span>
            <input
              type="number"
              value={srcPort}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSrcPort(Number(e.target.value))}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
            />
            <span>DstPort:</span>
            <input
              type="number"
              value={dstPort}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setDstPort(Number(e.target.value))}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
            />
          </div>
        </div>

        {/* UDP Pseudoheader + 8B Header 시각화 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-dashed border-neutral-400 p-3 bg-neutral-50">
            <div className="text-[10px] text-neutral-500 mb-2">IPv4 PSEUDOHEADER (12 Bytes - 가상 결합)</div>
            <div className="grid grid-cols-2 gap-1.5 text-center">
              <div className="col-span-2 p-1.5 bg-white border border-neutral-200">Source IP: 10.0.0.1 (32b)</div>
              <div className="col-span-2 p-1.5 bg-white border border-neutral-200">Destination IP: 8.8.8.8 (32b)</div>
              <div className="p-1.5 bg-white border border-neutral-200">All 0s (8b) | Proto: 17 (8b)</div>
              <div className="p-1.5 bg-white border border-neutral-200">UDP Length: {udpLength}B (16b)</div>
            </div>
          </div>

          <div className="border border-neutral-900 p-3 bg-white">
            <div className="text-[10px] text-blue-600 font-bold mb-2">UDP USER DATAGRAM HEADER (8 Bytes)</div>
            <div className="grid grid-cols-2 gap-1.5 text-center">
              <div className="p-2 bg-blue-50 border border-blue-200 font-bold">Src Port: {srcPort}</div>
              <div className="p-2 bg-blue-50 border border-blue-200 font-bold">Dst Port: {dstPort}</div>
              <div className="p-2 bg-neutral-50 border border-neutral-200">Total Len: {udpLength} B</div>
              <div className="p-2 bg-neutral-900 text-emerald-400 font-bold">Checksum: 0x{checksumHex}</div>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-500">
              <span>Payload Bytes:</span>
              <input
                type="number"
                min={0}
                max={1400}
                value={payloadLen}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setPayloadLen(Math.max(0, Number(e.target.value)))}
                className="px-2 py-0.5 border border-neutral-300 w-20 select-text"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}