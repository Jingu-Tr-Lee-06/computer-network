'use client';

import React, { useState } from 'react';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const val = Number(p);
    if (val < 0 || val > 255) return null;
    num = (num << 8) | val;
  }
  return num >>> 0;
}

function intToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.');
}

function intToBinary32(num: number): string {
  return (num >>> 0).toString(2).padStart(32, '0');
}

export default function Ch18Ipv4CidrSim() {
  const [ipInput, setIpInput] = useState('167.199.170.82');
  const [prefix, setPrefix] = useState<number>(27);
  const [lookupIp, setLookupIp] = useState('180.70.65.140');

  const parsedIp = ipToInt(ipInput) ?? ipToInt('167.199.170.82')!;
  const maskInt = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
  const firstAddr = (parsedIp & maskInt) >>> 0;
  const lastAddr = (firstAddr | (~maskInt >>> 0)) >>> 0;
  const blockSize = Math.pow(2, 32 - prefix);
  const usableHosts = blockSize >= 2 ? blockSize - 2 : 0;

  const binIp = intToBinary32(parsedIp);
  const binFirst = intToBinary32(firstAddr);
  const binLast = intToBinary32(lastAddr);

  // 교재 표 18.2 포워딩 테이블 (최장 마스크 일치 테스트)
  const routingTable = [
    { net: '180.70.65.192', mask: 26, nextHop: '—', iface: 'm2' },
    { net: '180.70.65.128', mask: 25, nextHop: '—', iface: 'm0' },
    { net: '201.4.22.0', mask: 24, nextHop: '—', iface: 'm3' },
    { net: '201.4.16.0', mask: 22, nextHop: '—', iface: 'm1' },
    { net: '0.0.0.0', mask: 0, nextHop: '180.70.65.200', iface: 'm2 (Default)' },
  ];

  const targetInt = ipToInt(lookupIp);
  const evaluatedRoutes = routingTable.map((row) => {
    if (targetInt === null) return { ...row, matched: false };
    const rMask = row.mask === 0 ? 0 : (~0 << (32 - row.mask)) >>> 0;
    const netInt = ipToInt(row.net)!;
    const maskedTarget = (targetInt & rMask) >>> 0;
    return {
      ...row,
      matched: maskedTarget === netInt,
    };
  });

  // 마스크 길이가 가장 긴 첫 번째 매칭 엔트리 선택
  const winningRoute = evaluatedRoutes.find((r) => r.matched);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: CIDR 비트 맵 & 블록 계산기 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Figure 18.21 — Classless Addressing (CIDR) & Bitwise Masking
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                IPv4 CIDR 32비트 접두사/접미사 분할 및 블록 계산기
              </h3>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <input
                type="text"
                value={ipInput}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setIpInput(e.target.value)}
                className="px-2.5 py-1 border border-neutral-300 bg-neutral-50 w-36 select-text focus:outline-none focus:border-neutral-900"
              />
              <span className="text-neutral-500">/</span>
              <input
                type="number"
                min={0}
                max={32}
                value={prefix}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setPrefix(Math.min(32, Math.max(0, Number(e.target.value))))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          {/* 32비트 시각화 바 */}
          <div className="border border-neutral-200 bg-[#FCFCFD] p-3 mb-4">
            <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-2">
              <span className="text-blue-600 font-semibold">PREFIX (Network: {prefix} bits)</span>
              <span className="text-neutral-700 font-semibold">SUFFIX (Host: {32 - prefix} bits)</span>
            </div>
            <div className="grid grid-cols-32 gap-0.5 font-mono text-[10px]">
              {binIp.split('').map((bit, idx) => {
                const isPrefix = idx < prefix;
                return (
                  <div
                    key={idx}
                    className={`py-1.5 text-center border ${
                      isPrefix
                        ? 'border-blue-300 bg-blue-50 text-blue-900 font-bold'
                        : 'border-neutral-200 bg-white text-neutral-600'
                    } ${idx % 8 === 7 && idx !== 31 ? 'mr-1.5' : ''}`}
                  >
                    {bit}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 산출 결과 4열 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400">FIRST ADDRESS (NET ID)</div>
              <div className="font-bold text-blue-600 mt-1">{intToIp(firstAddr)}/{prefix}</div>
              <div className="text-[9px] text-neutral-400 truncate mt-0.5">{binFirst}</div>
            </div>
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400">LAST ADDRESS (BROADCAST)</div>
              <div className="font-bold text-neutral-900 mt-1">{intToIp(lastAddr)}/{prefix}</div>
              <div className="text-[9px] text-neutral-400 truncate mt-0.5">{binLast}</div>
            </div>
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400">SUBNET MASK</div>
              <div className="font-bold text-neutral-900 mt-1">{intToIp(maskInt)}</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">/{prefix}</div>
            </div>
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400">BLOCK SIZE / USABLE</div>
              <div className="font-bold text-neutral-900 mt-1">
                {blockSize.toLocaleString()} / {usableHosts.toLocaleString()}
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">2^(32-{prefix})</div>
            </div>
          </div>
        </div>

        {/* 하단: 최장 마스크 일치 (Longest Mask Matching, 예제 18.9) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-semibold text-neutral-800">
              LONGEST MASK MATCHING (포워딩 테이블 탐색 — 예제 18.9)
            </span>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-neutral-500">DEST IP:</span>
              <input
                type="text"
                value={lookupIp}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setLookupIp(e.target.value)}
                className="px-2.5 py-1 border border-neutral-300 bg-neutral-50 w-36 select-text focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          <div className="overflow-x-auto border border-neutral-200">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
                  <th className="py-2 px-3">NETWORK ADDRESS / MASK</th>
                  <th className="py-2 px-3">NEXT HOP</th>
                  <th className="py-2 px-3">INTERFACE</th>
                  <th className="py-2 px-3">AND MATCH RESULT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {evaluatedRoutes.map((r, idx) => {
                  const isWinner = winningRoute?.net === r.net && winningRoute?.mask === r.mask;
                  return (
                    <tr
                      key={idx}
                      className={
                        isWinner
                          ? 'bg-blue-50/80 font-semibold text-blue-950'
                          : r.matched
                          ? 'bg-neutral-50 text-neutral-700'
                          : 'text-neutral-400'
                      }
                    >
                      <td className="py-1.5 px-3">
                        {r.net}/{r.mask}
                      </td>
                      <td className="py-1.5 px-3">{r.nextHop}</td>
                      <td className="py-1.5 px-3">{r.iface}</td>
                      <td className="py-1.5 px-3">
                        {isWinner
                          ? 'SELECTED (Longest Prefix)'
                          : r.matched
                          ? 'Matched (Shorter Prefix)'
                          : 'Mismatch'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}