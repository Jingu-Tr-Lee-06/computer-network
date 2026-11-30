'use client';

import React, { useState } from 'react';
import { RotateCcw, SkipForward } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

const INITIAL_MAZE = [
  ['1', '1', '1', '1', '1', '1'],
  ['e', '0', '1', '0', '0', '1'],
  ['1', '0', '0', '0', '1', '1'],
  ['1', '0', '1', '0', '1', '1'],
  ['1', '0', '1', '0', '0', 'x'],
  ['1', '1', '1', '1', '1', '1'],
];

interface Pos {
  r: number;
  c: number;
}

export default function DsMazeLab({}: TopicLabProps) {
  const [maze, setMaze] = useState<string[][]>(INITIAL_MAZE.map((r) => [...r]));
  const [here, setHere] = useState<Pos>({ r: 1, c: 0 });
  const [stack, setStack] = useState<Pos[]>([]);
  const [status, setStatus] = useState('시작 위치 (1, 0)에서 출구 x(4, 5)를 탐색합니다.');

  const stepMaze = () => {
    if (maze[here.r][here.c] === 'x') {
      setStatus('탐색 성공! 출구 (4, 5)에 도착했습니다.');
      return;
    }

    const nextMaze = maze.map((row) => [...row]);
    nextMaze[here.r][here.c] = '.';

    const nextStack = [...stack];
    const dirs: Pos[] = [
      { r: here.r - 1, c: here.c }, // 상
      { r: here.r + 1, c: here.c }, // 하
      { r: here.r, c: here.c - 1 }, // 좌
      { r: here.r, c: here.c + 1 }, // 우
    ];

    for (const d of dirs) {
      if (d.r >= 0 && d.r < 6 && d.c >= 0 && d.c < 6) {
        const cell = nextMaze[d.r][d.c];
        if (cell !== '1' && cell !== '.') {
          nextStack.push(d);
        }
      }
    }

    if (nextStack.length === 0) {
      setMaze(nextMaze);
      setStatus('탐색 실패: 스택이 비어 더 이상 이동할 경로가 없습니다.');
      return;
    }

    const nextPos = nextStack.pop()!;
    setMaze(nextMaze);
    setStack(nextStack);
    setHere(nextPos);
    setStatus(
      nextMaze[nextPos.r][nextPos.c] === 'x'
        ? `출구 (${nextPos.r}, ${nextPos.c}) 도착 완료!`
        : `스택 Pop → (${nextPos.r}, ${nextPos.c}) 이동 | 대기 스택: [${nextStack.map((p) => `(${p.r},${p.c})`).join(' ')}]`
    );
  };

  const reset = () => {
    setMaze(INITIAL_MAZE.map((r) => [...r]));
    setHere({ r: 1, c: 0 });
    setStack([]);
    setStatus('초기화 완료: 시작 위치 (1, 0)');
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <span className="font-bold">MAZE SEARCH // 스택(push_loc / pop) 기반 깊이 우선 미로 탐색</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={stepMaze}
            className="px-3 py-1 bg-[#111111] text-white font-semibold flex items-center gap-1"
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>다음 이동 (STEP)</span>
          </button>
          <button type="button" onClick={reset} className="p-1.5 border border-black/20 hover:border-black">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1 max-w-xs mx-auto font-mono text-xs text-center">
        {maze.map((row, r) =>
          row.map((cell, c) => {
            const isHere = here.r === r && here.c === c;
            return (
              <div
                key={`${r}-${c}`}
                className={`h-10 flex items-center justify-center border font-bold ${
                  isHere
                    ? 'bg-blue-600 text-white border-blue-600'
                    : cell === '1'
                    ? 'bg-[#111111] text-neutral-500 border-[#111111]'
                    : cell === '.'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : cell === 'x'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-neutral-700 border-black/15'
                }`}
              >
                {isHere ? '●' : cell}
              </div>
            );
          })
        )}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-800">
        {status}
      </div>
    </div>
  );
}