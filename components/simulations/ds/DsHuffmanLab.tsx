'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const PRESET_FREQS = [
  { ch: 'e', freq: 15, code: '0', bits: 15 * 1 },
  { ch: 't', freq: 12, code: '111', bits: 12 * 3 },
  { ch: 'a', freq: 8, code: '101', bits: 8 * 3 },
  { ch: 'i', freq: 6, code: '1101', bits: 6 * 4 },
  { ch: 's', freq: 4, code: '1100', bits: 4 * 4 },
];

export default function DsHuffmanLab({}: TopicLabProps) {
  const [stepIdx, setStepIdx] = useState(4);
  const mergeSteps = [
    '초기 최소 힙: [s:4, i:6, a:8, t:12, e:15]',
    '1단계: 가장 작은 s(4) + i(6) 병합 → 내부노드(10) 삽입',
    '2단계: 다음 작은 a(8) + 내부노드(10) 병합 → 내부노드(18) 삽입',
    '3단계: t(12) + e(15) 병합 → 내부노드(27) 삽입',
    '4단계: 내부노드(18) + 내부노드(27) 병합 → 최종 루트(45) 완성!',
  ];

  const totalChars = PRESET_FREQS.reduce((acc, x) => acc + x.freq, 0);
  const fixedBits = totalChars * 3; // 5종 문자이므로 고정 길이는 3비트 필요
  const huffmanBits = PRESET_FREQS.reduce((acc, x) => acc + x.bits, 0);

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">HUFFMAN CODING // 최소 힙 기반 가변 길이 접두어 코드</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStepIdx(s)}
              className={`px-2 py-1 border ${
                stepIdx === s ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
              }`}
            >
              Step {s}
            </button>
          ))}
        </div>
      </div>

      <div className="p-2.5 bg-blue-50/50 border border-blue-200 text-xs font-mono text-blue-900 font-semibold">
        {mergeSteps[stepIdx]}
      </div>

      <div className="overflow-x-auto border border-black/10">
        <table className="w-full text-xs font-mono text-left border-collapse">
          <thead className="bg-neutral-100 border-b border-black/15">
            <tr>
              <th className="p-2">문자</th>
              <th className="p-2">빈도수</th>
              <th className="p-2">허프만 코드 (접두어 코드)</th>
              <th className="p-2">코드 길이</th>
              <th className="p-2">소요 비트 수</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {PRESET_FREQS.map((item) => (
              <tr key={item.ch}>
                <td className="p-2 font-bold">'{item.ch}'</td>
                <td className="p-2">{item.freq}</td>
                <td className="p-2 text-blue-700 font-bold">{item.code}</td>
                <td className="p-2">{item.code.length} bits</td>
                <td className="p-2">{item.bits} bits</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-xs font-mono flex flex-wrap justify-between gap-2 bg-neutral-50 p-2.5 border border-black/10">
        <span>고정 길이 코드(3비트): {totalChars} × 3 = {fixedBits} bits</span>
        <span className="font-bold text-emerald-700">
          허프만 압축 코드: {huffmanBits} bits (총 {fixedBits - huffmanBits} bits 절약)
        </span>
      </div>
    </div>
  );
}