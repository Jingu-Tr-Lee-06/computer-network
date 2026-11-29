'use client';

import React, { useState } from 'react';

interface NatEntry {
  privateIp: string;
  privatePort: number;
  externalIp: string;
  externalPort: number;
  remoteDest: string;
}

export default function Ch19ArpNatSim() {
  const [natTable, setNatTable] = useState<NatEntry[]>([
    {
      privateIp: '172.18.3.1',
      privatePort: 3345,
      externalIp: '200.24.5.8',
      externalPort: 1400,
      remoteDest: '25.8.2.10:80',
    },
  ]);
  const [selectedHost, setSelectedHost] = useState('172.18.3.2');
  const [datagramBytes, setDatagramBytes] = useState(4000);
  const [mtuBytes, setMtuBytes] = useState(1420);

  const sendOutbound = () => {
    const newPrivPort = 3340 + natTable.length * 7 + 1;
    const newExtPort = 1400 + natTable.length;
    setNatTable((prev) => [
      ...prev.slice(-3),
      {
        privateIp: selectedHost,
        privatePort: newPrivPort,
        externalIp: '200.24.5.8',
        externalPort: newExtPort,
        remoteDest: '25.8.2.10:80',
      },
    ]);
  };

  // IPv4 단편화 계산 (헤더 20바이트 기준, 페이로드는 8의 배수 분할)
  const ipHeader = 20;
  const totalPayload = Math.max(20, datagramBytes - ipHeader);
  const maxPayloadPerFrag = Math.max(8, Math.floor((mtuBytes - ipHeader) / 8) * 8);

  const fragments: { idx: number; bytes: number; mf: number; offset: number }[] = [];
  let remaining = totalPayload;
  let currentOffsetBytes = 0;
  let idx = 1;

  while (remaining > 0 && idx <= 8) {
    const chunk = Math.min(remaining, maxPayloadPerFrag);
    remaining -= chunk;
    fragments.push({
      idx,
      bytes: chunk + ipHeader,
      mf: remaining > 0 ? 1 : 0,
      offset: currentOffsetBytes / 8,
    });
    currentOffsetBytes += chunk;
    idx++;
  }

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: NAPT (PAT) 주소 및 포트 변환 테이블 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Figure 18.29 & Ch.19 — NAPT (Port Address Translation) & Fragmentation
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                NAT 라우터 사설/공인 주소 변환 테이블 및 IPv4 단편화
              </h3>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <select
                value={selectedHost}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setSelectedHost(e.target.value)}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                <option value="172.18.3.1">Host 1 (172.18.3.1)</option>
                <option value="172.18.3.2">Host 2 (172.18.3.2)</option>
                <option value="172.18.3.20">Host 3 (172.18.3.20)</option>
              </select>
              <button
                onClick={sendOutbound}
                className="px-3 py-1 bg-neutral-900 text-white font-semibold hover:bg-neutral-800"
              >
                NEW OUTBOUND SESSION
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-neutral-200">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
                  <th className="py-2 px-3">PRIVATE IP : PORT</th>
                  <th className="py-2 px-3">TRANSLATED PUBLIC IP : PORT</th>
                  <th className="py-2 px-3">EXTERNAL SERVER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {natTable.map((row, i) => (
                  <tr key={i}>
                    <td className="py-1.5 px-3 text-neutral-900">
                      {row.privateIp} : <strong>{row.privatePort}</strong>
                    </td>
                    <td className="py-1.5 px-3 text-blue-600 font-semibold">
                      {row.externalIp} : {row.externalPort}
                    </td>
                    <td className="py-1.5 px-3 text-neutral-500">{row.remoteDest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 하단: IPv4 데이터그램 단편화 계산기 (Section 19.1.2) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="text-xs font-mono font-semibold text-neutral-800">
              IPv4 DATAGRAM FRAGMENTATION (Offset = Byte Offset / 8)
            </span>
            <div className="flex items-center gap-3 font-mono text-xs">
              <label className="flex items-center gap-1">
                <span className="text-neutral-500">TOTAL(B):</span>
                <input
                  type="number"
                  value={datagramBytes}
                  min={100}
                  max={9000}
                  step={100}
                  onMouseDown={(e) => e.stopPropagation()}
                  onChange={(e) => setDatagramBytes(Math.max(100, Number(e.target.value)))}
                  className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 w-20 select-text"
                />
              </label>
              <label className="flex items-center gap-1">
                <span className="text-neutral-500">MTU(B):</span>
                <input
                  type="number"
                  value={mtuBytes}
                  min={68}
                  max={4500}
                  step={20}
                  onMouseDown={(e) => e.stopPropagation()}
                  onChange={(e) => setMtuBytes(Math.max(68, Number(e.target.value)))}
                  className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 w-20 select-text"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
            {fragments.map((f) => (
              <div key={f.idx} className="border border-neutral-200 bg-[#FCFCFD] p-2.5">
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>FRAG #{f.idx}</span>
                  <span className={f.mf === 1 ? 'text-blue-600 font-bold' : 'text-neutral-900 font-bold'}>
                    MF = {f.mf}
                  </span>
                </div>
                <div className="text-neutral-900 font-semibold mt-1">
                  Length: {f.bytes} B
                </div>
                <div className="text-[11px] text-neutral-600">
                  Offset: {f.offset} <span className="text-neutral-400">({f.offset * 8}B)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}