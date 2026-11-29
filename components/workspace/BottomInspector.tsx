'use client';

import React, { useState } from 'react';
import { Layers, Terminal } from 'lucide-react';
import { ChapterItem } from '@/data/curriculum';

interface BottomInspectorProps {
  selectedChapter: ChapterItem;
  isPlaying: boolean;
  step: number;
}

export default function BottomInspector({
  selectedChapter,
  isPlaying,
  step,
}: BottomInspectorProps) {
  const [inspectorTab, setInspectorTab] = useState<'state' | 'hex'>('state');

  return (
    <section className="h-44 border-t border-neutral-200 bg-white flex flex-col shrink-0">
      <div className="h-8 px-4 border-b border-neutral-200 bg-neutral-50/70 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setInspectorTab('state')}
            className={`text-[11px] font-mono py-1.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              inspectorTab === 'state'
                ? 'border-neutral-900 text-neutral-900 font-semibold'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Layers className="w-3 h-3" />
            <span>HEADER & STATE TABLE</span>
          </button>
          <button
            onClick={() => setInspectorTab('hex')}
            className={`text-[11px] font-mono py-1.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              inspectorTab === 'hex'
                ? 'border-neutral-900 text-neutral-900 font-semibold'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Terminal className="w-3 h-3" />
            <span>RAW BIT / HEX DUMP</span>
          </button>
        </div>
        <span className="text-[10px] font-mono text-neutral-400">
          INSPECTOR // {selectedChapter.id.toUpperCase()}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs">
        {inspectorTab === 'state' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400 mb-1">ACTIVE MODULE</div>
              <div className="text-neutral-900 font-semibold">{selectedChapter.title}</div>
              <div className="text-[11px] text-neutral-500 mt-0.5">
                Category: {selectedChapter.tag}
              </div>
            </div>
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400 mb-1">EXECUTION CLOCK</div>
              <div className="text-neutral-900">
                State:{' '}
                <span className="text-blue-600 font-semibold">
                  {isPlaying ? 'RUNNING' : 'IDLE / STEP'}
                </span>
              </div>
              <div className="text-[11px] text-neutral-500 mt-0.5">
                Current Tick Index: {step}
              </div>
            </div>
            <div className="border border-neutral-200 p-2.5">
              <div className="text-[10px] text-neutral-400 mb-1">CANVAS INTERACTION</div>
              <div className="text-neutral-700 text-[11px] leading-relaxed">
                빈 배경을 드래그하여 다이어그램을 이동하고, 우측 하단 컨트롤로 배율을 조절할 수 있습니다.
              </div>
            </div>
          </div>
        ) : (
          <div className="text-[11px] text-neutral-700 space-y-1">
            <div className="text-neutral-400">
              0000  45 00 00 3c 1c 46 40 00  40 06 b1 e6 0a 01 01 02   E..&lt;.F@.@.......
            </div>
            <div className="text-neutral-400">
              0010  c0 a8 01 09 d4 31 00 50  00 00 00 01 00 00 00 00   .....1.P........
            </div>
            <div className="text-blue-600">
              0020  50 02 72 10 8a 9c 00 00  46 4f 52 4f 55 5a 41 4e   P.r.....FOROUZAN
            </div>
          </div>
        )}
      </div>
    </section>
  );
}