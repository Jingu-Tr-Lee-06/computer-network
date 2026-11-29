'use client';

import React, { useState } from 'react';

function expandIpv6(input: string): string[] {
  const clean = input.trim().toLowerCase();
  const parts = clean.split('::');
  if (parts.length > 2) return Array(8).fill('0000');

  const left = parts[0] ? parts[0].split(':').filter(Boolean) : [];
  const right = parts[1] ? parts[1].split(':').filter(Boolean) : [];
  const missing = 8 - (left.length + right.length);
  if (missing < 0) return Array(8).fill('0000');

  const full = [...left, ...Array(missing).fill('0'), ...right];
  return full.slice(0, 8).map((g) => g.replace(/[^0-9a-f]/g, '').padStart(4, '0').slice(-4));
}

function compressIpv6(groups: string[]): string {
  const trimmed = groups.map((g) => g.replace(/^0+/, '') || '0');
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;

  trimmed.forEach((g, idx) => {
    if (g === '0') {
      if (curStart === -1) curStart = idx;
      curLen++;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  });

  if (bestLen >= 2) {
    const left = trimmed.slice(0, bestStart).join(':');
    const right = trimmed.slice(bestStart + bestLen).join(':');
    return `${left}::${right}`;
  }
  return trimmed.join(':');
}

export default function Ch22Ipv6Sim() {
  const [ipv6Input, setIpv6Input] = useState('2001:0db8:0000:0000:0000:ff00:0042:8329');
  const [macInput, setMacInput] = useState('F5-A9-23-14-7A-D2'); // 교재 예제 22.3

  const expandedGroups = expandIpv6(ipv6Input);
  const compressedStr = compressIpv6(expandedGroups);

  // 48-bit MAC -> 64-bit Interface ID (그림 22.3)
  const macBytes = macInput
    .replace(/[^0-9a-fA-F]/g, '')
    .padEnd(12, '0')
    .slice(0, 12)
    .match(/.{2}/g)!;

  const firstByteVal = parseInt(macBytes[0], 16);
  const flippedFirstByte = (firstByteVal ^ 0x02).toString(16).toUpperCase().padStart(2, '0');
  const eui64 = `${flippedFirstByte}${macBytes[1].toUpperCase()}:${macBytes[2].toUpperCase()}FF:FE${macBytes[3].toUpperCase()}:${macBytes[4].toUpperCase()}${macBytes[5].toUpperCase()}`;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: IPv6 128비트 주소 축약/확장 변환기 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Section 22.1.1 — IPv6 128-Bit Zero Compression & Expansion
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                IPv6 주소 표기법(콜론 16진 표기 및 영 압축 ::) 변환기
              </h3>
            </div>

            <input
              type="text"
              value={ipv6Input}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setIpv6Input(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-80 select-text focus:outline-none focus:border-neutral-900"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
              <div className="text-[10px] text-neutral-400 mb-1">FULL UNCOMPRESSED (128-BIT)</div>
              <div className="text-neutral-900 font-semibold break-all">
                {expandedGroups.join(':')}
              </div>
            </div>
            <div className="border border-blue-200 p-3 bg-blue-50/40">
              <div className="text-[10px] text-blue-600 mb-1">COMPRESSED NOTATION (::)</div>
              <div className="text-blue-950 font-bold text-sm">{compressedStr}</div>
            </div>
          </div>
        </div>

        {/* 하단: 그림 22.3 & 예제 22.3 이더넷 MAC -> 64비트 인터페이스 식별자 매핑 */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <span className="text-xs font-mono font-semibold text-neutral-800">
                FIGURE 22.3 — ETHERNET MAC (48-BIT) → INTERFACE ID (64-BIT)
              </span>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                첫 옥텟의 7번째 비트(U/L bit)를 0→1 반전시키고 정중앙에 16비트 <strong>FFFE</strong>를 삽입합니다.
              </p>
            </div>
            <input
              type="text"
              value={macInput}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setMacInput(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-44 select-text focus:outline-none focus:border-neutral-900"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center font-mono text-xs">
            <div className="md:col-span-5 border border-neutral-200 p-3 bg-neutral-50">
              <div className="text-[10px] text-neutral-400">48-BIT ETHERNET MAC</div>
              <div className="font-bold text-neutral-900 mt-1">
                {macBytes.map((b) => b.toUpperCase()).join('-')}
              </div>
              <div className="text-[10px] text-neutral-500 mt-0.5">
                1st Byte: {macBytes[0].toUpperCase()} ({firstByteVal.toString(2).padStart(8, '0')})
              </div>
            </div>

            <div className="md:col-span-1 text-center font-bold text-neutral-400">→</div>

            <div className="md:col-span-5 border border-neutral-900 p-3 bg-neutral-900 text-white">
              <div className="text-[10px] text-neutral-400">64-BIT INTERFACE IDENTIFIER</div>
              <div className="font-bold text-emerald-400 mt-1 text-sm">{eui64}</div>
              <div className="text-[10px] text-neutral-300 mt-0.5">
                Flipped 1st Byte: {flippedFirstByte} | Inserted: FFFE
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}