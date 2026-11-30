'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

type BasicSortType = 'selection' | 'insertion' | 'bubble' | 'shell';

const INITIAL_ARR = [5, 3, 8, 4, 9, 1, 6, 2, 7];

function getPasses(type: BasicSortType): { label: string; arr: number[]; note: string }[] {
  const a = [...INITIAL_ARR];
  const steps = [{ label: '초기 배열', arr: [...a], note: '정렬 전 원본 상태' }];

  if (type === 'selection') {
    for (let i = 0; i < a.length - 1; i++) {
      let least = i;
      for (let j = i + 1; j < a.length; j++) if (a[j] < a[least]) least = j;
      [a[i], a[least]] = [a[least], a[i]];
      steps.push({
        label: `Pass ${i + 1}`,
        arr: [...a],
        note: `인덱스 ${i}~8 중 최솟값 ${a[i]} 선택 후 a[${i}]와 교환 (비교 ${8 - i}회)`,
      });
    }
  } else if (type === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
      steps.push({
        label: `Pass ${i}`,
        arr: [...a],
        note: `key=${key}를 앞쪽 정렬 구간(0..${i - 1})의 알맞은 위치 [${j + 1}]에 삽입`,
      });
    }
  } else if (type === 'bubble') {
    for (let i = a.length - 1; i > 0; i--) {
      for (let j = 0; j < i; j++) {
        if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
      steps.push({
        label: `Pass ${a.length - i}`,
        arr: [...a],
        note: `인접 원소 비교·교환 완료 → 최댓값 ${a[i]}가 인덱스 [${i}]에 확정`,
      });
    }
  } else {
    for (const gap of [5, 3, 1]) {
      for (let i = gap; i < a.length; i++) {
        const key = a[i];
        let j = i;
        while (j >= gap && a[j - gap] > key) {
          a[j] = a[j - gap];
          j -= gap;
        }
        a[j] = key;
      }
      steps.push({
        label: `gap = ${gap}`,
        arr: [...a],
        note: `간격 ${gap}만큼 떨어진 부분 리스트별 삽입 정렬 완료`,
      });
    }
  }
  return steps;
}

export default function DsBasicSortLab({}: TopicLabProps) {
  const [sortType, setSortType] = useState<BasicSortType>('insertion');
  const [passIdx, setPassIdx] = useState(0);

  const passes = getPasses(sortType);
  const clamped = Math.min(passIdx, passes.length - 1);
  const curr = passes[clamped];

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['selection', '선택 정렬'],
              ['insertion', '삽입 정렬'],
              ['bubble', '버블 정렬'],
              ['shell', '셸 정렬 (gap=5→3→1)'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setSortType(k);
                setPassIdx(0);
              }}
              className={`px-2.5 py-1 border ${
                sortType === k
                  ? 'bg-[#111111] text-white border-[#111111] font-bold'
                  : 'border-black/20 bg-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPassIdx((p) => Math.max(0, p - 1))}
            className="px-2 py-1 border border-black/25"
          >
            이전
          </button>
          <button
            type="button"
            onClick={() => setPassIdx((p) => Math.min(passes.length - 1, p + 1))}
            className="px-2.5 py-1 bg-[#111111] text-white font-semibold"
          >
            다음 패스 ({clamped}/{passes.length - 1})
          </button>
        </div>
      </div>

      {/* 막대 차트 시각화 */}
      <div className="grid grid-cols-9 gap-1.5 items-end h-36 pt-4 px-3 pb-2 bg-[#FAFAFA] border border-black/10 font-mono">
        {curr.arr.map((val, idx) => (
          <div key={idx} className="flex flex-col items-center justify-end h-full">
            <span className="text-xs font-bold mb-1">{val}</span>
            <div
              className="w-full bg-[#111111] transition-all duration-200"
              style={{ height: `${val * 10}%` }}
            />
            <span className="text-[10px] text-neutral-400 mt-1">[{idx}]</span>
          </div>
        ))}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono">
        <strong className="text-blue-700 mr-2">[{curr.label}]</strong>
        <span>{curr.note}</span>
      </div>
    </div>
  );
}