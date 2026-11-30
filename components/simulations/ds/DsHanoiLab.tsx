'use client';

import React, { useState, useEffect } from 'react';
import { TopicLabProps } from '@/content/types';

interface MoveStep {
  disk: number;
  from: 'A' | 'B' | 'C';
  to: 'A' | 'B' | 'C';
  pegs: Record<'A' | 'B' | 'C', number[]>;
}

function generateHanoi(n: number): MoveStep[] {
  const pegs: Record<'A' | 'B' | 'C', number[]> = {
    A: Array.from({ length: n }, (_, i) => n - i),
    B: [],
    C: [],
  };
  const steps: MoveStep[] = [
    { disk: 0, from: 'A', to: 'A', pegs: { A: [...pegs.A], B: [], C: [] } },
  ];

  function solve(k: number, from: 'A' | 'B' | 'C', aux: 'A' | 'B' | 'C', to: 'A' | 'B' | 'C') {
    if (k === 0) return;
    solve(k - 1, from, to, aux);
    const d = pegs[from].pop()!;
    pegs[to].push(d);
    steps.push({
      disk: d,
      from,
      to,
      pegs: { A: [...pegs.A], B: [...pegs.B], C: [...pegs.C] },
    });
    solve(k - 1, aux, from, to);
  }

  solve(n, 'A', 'B', 'C');
  return steps;
}

export default function DsHanoiLab({ step, setStep, isPlaying, setIsPlaying }: TopicLabProps) {
  const [disks, setDisks] = useState(3);
  const moves = generateHanoi(disks);
  const clampedStep = Math.min(step, moves.length - 1);
  const current = moves[clampedStep];

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedStep >= moves.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(timer);
  }, [isPlaying, clampedStep, moves.length, setStep, setIsPlaying]);

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span className="text-neutral-500 mr-1">DISKS (N):</span>
          {[2, 3, 4].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDisks(d);
                setStep(0);
                setIsPlaying(false);
              }}
              className={`px-2.5 py-1 border ${
                disks === d
                  ? 'border-[#111111] bg-[#111111] text-white font-bold'
                  : 'border-black/20 bg-white'
              }`}
            >
              {d}개 (2^{d}-1 = {Math.pow(2, d) - 1}회)
            </button>
          ))}
        </div>

        <div className="text-xs font-mono font-bold text-blue-700">
          STEP {clampedStep} / {moves.length - 1}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 pb-2 bg-[#FAFAFA] border border-black/10 px-3">
        {(['A', 'B', 'C'] as const).map((peg) => (
          <div key={peg} className="flex flex-col items-center">
            <div className="h-32 w-full flex flex-col-reverse items-center justify-start relative border-b-2 border-[#111111]">
              <div className="w-1 h-28 bg-neutral-300 absolute bottom-0" />
              {current.pegs[peg].map((diskSize) => {
                const widthPct = 28 + diskSize * 16;
                return (
                  <div
                    key={diskSize}
                    style={{ width: `${widthPct}%` }}
                    className="h-5 bg-[#111111] text-white text-[10px] font-mono flex items-center justify-center z-10 mb-0.5 border border-white/20"
                  >
                    D{diskSize}
                  </div>
                );
              })}
            </div>
            <span className="mt-1.5 text-xs font-mono font-bold">
              PEG {peg} {peg === 'A' ? '(from)' : peg === 'C' ? '(to)' : '(tmp)'}
            </span>
          </div>
        ))}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono">
        {clampedStep === 0
          ? `초기 상태: 원반 ${disks}개가 기둥 A에 적재됨 (상단 RUN 또는 STEP 버튼으로 실행)`
          : `이동 #${clampedStep}: 원반 D${current.disk}를 기둥 ${current.from} → 기둥 ${current.to}로 이동`}
      </div>
    </div>
  );
}