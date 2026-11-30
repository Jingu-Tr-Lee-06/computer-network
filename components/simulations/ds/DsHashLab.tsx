'use client';

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

const TABLE_SIZE = 7; // 소수 M = 7

export default function DsHashLab({}: TopicLabProps) {
  const [method, setMethod] = useState<'linear' | 'quadratic' | 'double' | 'chaining'>('linear');
  const [keys, setKeys] = useState<number[]>([8, 1, 9, 6, 13]);
  const [inputKey, setInputKey] = useState('15');

  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    const k = parseInt(inputKey, 10);
    if (Number.isNaN(k) || keys.includes(k)) return;
    if (method !== 'chaining' && keys.length >= TABLE_SIZE) return;
    setKeys([...keys, k]);
    setInputKey('');
  };

  // 개방 주소법 슬롯 계산
  const openSlots: (number | null)[] = Array(TABLE_SIZE).fill(null);
  const probeLogs: string[] = [];

  if (method !== 'chaining') {
    for (const k of keys) {
      const h1 = k % TABLE_SIZE;
      const h2 = 5 - (k % 5); // 이중 해싱 보조 함수 h'(k) = C - (k % C)
      let placed = false;
      for (let i = 0; i < TABLE_SIZE; i++) {
        const idx =
          method === 'linear'
            ? (h1 + i) % TABLE_SIZE
            : method === 'quadratic'
            ? (h1 + i * i) % TABLE_SIZE
            : (h1 + i * h2) % TABLE_SIZE;
        if (openSlots[idx] === null) {
          openSlots[idx] = k;
          probeLogs.push(
            i === 0
              ? `key=${k}: h(${k})=${h1} → 충돌 없이 [${idx}]에 저장`
              : `key=${k}: h(${k})=${h1} 충돌 발생 → ${i}회 조사 후 [${idx}]에 저장`
          );
          placed = true;
          break;
        }
      }
      if (!placed) probeLogs.push(`key=${k}: 빈 버킷 탐색 실패`);
    }
  }

  // 체이닝 버킷 계산
  const chainBuckets: number[][] = Array.from({ length: TABLE_SIZE }, () => []);
  if (method === 'chaining') {
    for (const k of keys) {
      chainBuckets[k % TABLE_SIZE].push(k);
    }
  }

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['linear', '선형 조사 (h+i)%7'],
              ['quadratic', '이차 조사 (h+i²)%7'],
              ['double', '이중 해싱 (h+i·h₂)%7'],
              ['chaining', '체이닝 (Chaining)'],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`px-2 py-1 border ${
                method === m ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'border-black/20'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleInsert} className="flex items-center gap-1.5">
          <input
            type="number"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            className="w-16 px-2 py-1 border border-black/25"
          />
          <button type="submit" className="px-2.5 py-1 bg-blue-600 text-white font-semibold">
            hash_add
          </button>
          <button type="button" onClick={() => setKeys([8, 1, 9, 6, 13])} className="p-1.5 border border-black/20">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {method !== 'chaining' ? (
        <>
          <div className="grid grid-cols-7 gap-1.5 font-mono text-xs text-center">
            {openSlots.map((val, idx) => (
              <div
                key={idx}
                className={`border p-2.5 ${
                  val !== null ? 'border-[#111111] bg-neutral-100' : 'border-black/15 bg-white'
                }`}
              >
                <div className="text-[10px] text-neutral-400">ht[{idx}]</div>
                <div className="font-bold text-sm my-1">{val ?? '-'}</div>
              </div>
            ))}
          </div>
          <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono space-y-1">
            {probeLogs.map((l, i) => (
              <div key={i}>• {l}</div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-1.5 font-mono text-xs bg-[#FAFAFA] p-3 border border-black/10">
          {chainBuckets.map((list, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="px-2.5 py-1 bg-[#111111] text-white font-bold">ht[{idx}]</span>
              <span className="text-neutral-400">→</span>
              {list.map((k) => (
                <React.Fragment key={k}>
                  <span className="px-2 py-1 border border-blue-400 bg-white font-bold text-blue-900">
                    {k}
                  </span>
                  <span className="text-neutral-400">→</span>
                </React.Fragment>
              ))}
              <span className="text-neutral-400 text-[11px]">NULL</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}