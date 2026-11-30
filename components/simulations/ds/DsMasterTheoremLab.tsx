'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsMasterTheoremLab({}: TopicLabProps) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(2);
  const [k, setK] = useState(1); // f(n) = n^k

  const critExp = Math.log(a) / Math.log(b);
  const critStr = Number.isInteger(critExp) ? String(critExp) : critExp.toFixed(2);

  let caseLabel = '';
  let complexity = '';
  let reason = '';

  if (k < critExp - 0.001) {
    caseLabel = 'Case 1 (잎 노드 지배)';
    complexity = `Θ(n^${critStr})`;
    reason = `f(n) = n^${k} 이 임계 다항식 n^(log_${b} ${a}) = n^${critStr} 보다 다항식적으로 작으므로 리프 노드 비용이 지배합니다.`;
  } else if (Math.abs(k - critExp) <= 0.001) {
    caseLabel = 'Case 2 (균형 분할)';
    complexity = k === 0 ? 'Θ(log n)' : `Θ(n^${k} log n)`;
    reason = `f(n) = n^${k} 과 n^(log_${b} ${a}) = n^${critStr} 의 차수가 일치하므로 각 레벨 비용에 트리 높이(log n)가 곱해집니다.`;
  } else {
    caseLabel = 'Case 3 (루트 노드 지배)';
    complexity = `Θ(n^${k})`;
    reason = `f(n) = n^${k} 이 임계 다항식 n^${critStr} 보다 크고 정칙성 조건(af(n/b) ≤ cf(n))을 만족하므로 루트 비용이 지배합니다.`;
  }

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="border border-black/10 p-3 bg-neutral-50">
          <div className="text-[11px] font-mono text-neutral-500 mb-1.5">부분 문제 수 (a ≥ 1)</div>
          <div className="flex gap-1">
            {[1, 2, 4, 8].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setA(val)}
                className={`flex-1 py-1 text-xs font-mono border ${
                  a === val ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'bg-white border-black/20'
                }`}
              >
                a={val}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-black/10 p-3 bg-neutral-50">
          <div className="text-[11px] font-mono text-neutral-500 mb-1.5">분할 비율 (b &gt; 1)</div>
          <div className="flex gap-1">
            {[2, 3, 4].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setB(val)}
                className={`flex-1 py-1 text-xs font-mono border ${
                  b === val ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'bg-white border-black/20'
                }`}
              >
                b={val}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-black/10 p-3 bg-neutral-50">
          <div className="text-[11px] font-mono text-neutral-500 mb-1.5">결합 비용 f(n) = n^k</div>
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setK(val)}
                className={`flex-1 py-1 text-xs font-mono border ${
                  k === val ? 'bg-[#111111] text-white border-[#111111] font-bold' : 'bg-white border-black/20'
                }`}
              >
                k={val}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-blue-200 bg-blue-50/40 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
          <span className="text-sm font-bold text-[#111111]">
            T(n) = {a}T(n/{b}) + {k === 0 ? '1' : k === 1 ? 'n' : `n^${k}`}
          </span>
          <span className="px-2.5 py-1 bg-[#111111] text-white text-xs font-bold">
            {caseLabel} → {complexity}
          </span>
        </div>
        <div className="text-xs font-mono text-blue-800">
          임계 지수: log_{b}({a}) = {critStr} vs f(n) 차수 k = {k}
        </div>
        <p className="text-xs text-neutral-700 leading-relaxed break-keep">{reason}</p>
      </div>
    </div>
  );
}