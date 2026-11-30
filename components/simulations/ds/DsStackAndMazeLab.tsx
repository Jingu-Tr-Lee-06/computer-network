'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';
import DsStackLab from './DsStackLab';
import DsMazeLab from './DsMazeLab';

export default function DsStackAndMazeLab(props: TopicLabProps) {
  const [tab, setTab] = useState<'postfix' | 'maze'>('postfix');

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5 font-mono text-xs">
        <button
          type="button"
          onClick={() => setTab('postfix')}
          className={`px-3 py-1.5 border ${
            tab === 'postfix'
              ? 'bg-[#111111] text-white border-[#111111] font-bold'
              : 'bg-white border-black/20'
          }`}
        >
          1. 중위 → 후위 표기식 변환기
        </button>
        <button
          type="button"
          onClick={() => setTab('maze')}
          className={`px-3 py-1.5 border ${
            tab === 'maze'
              ? 'bg-[#111111] text-white border-[#111111] font-bold'
              : 'bg-white border-black/20'
          }`}
        >
          2. 스택 미로 탐색 (Maze Search)
        </button>
      </div>
      {tab === 'postfix' ? <DsStackLab {...props} /> : <DsMazeLab {...props} />}
    </div>
  );
}