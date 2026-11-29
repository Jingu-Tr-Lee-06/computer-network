'use client';

import React, { useState } from 'react';

interface HuffNode {
  char?: string;
  freq: number;
  left?: HuffNode;
  right?: HuffNode;
}

function buildHuffmanCodes(text: string): { char: string; freq: number; code: string }[] {
  if (!text) return [];
  const freqMap: Record<string, number> = {};
  for (const ch of text) {
    freqMap[ch] = (freqMap[ch] || 0) + 1;
  }

  let nodes: HuffNode[] = Object.entries(freqMap).map(([char, freq]) => ({ char, freq }));
  if (nodes.length === 1) {
    return [{ char: nodes[0].char!, freq: nodes[0].freq, code: '0' }];
  }

  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq);
    const left = nodes.shift()!;
    const right = nodes.shift()!;
    nodes.push({ freq: left.freq + right.freq, left, right });
  }

  const codes: { char: string; freq: number; code: string }[] = [];
  const traverse = (node: HuffNode | undefined, prefix: string) => {
    if (!node) return;
    if (node.char !== undefined) {
      codes.push({ char: node.char, freq: node.freq, code: prefix });
      return;
    }
    traverse(node.left, prefix + '0');
    traverse(node.right, prefix + '1');
  };
  traverse(nodes[0], '');
  return codes.sort((a, b) => b.freq - a.freq);
}

export default function Ch28MultimediaSim() {
  const [sampleText, setSampleText] = useState('ABRACADABRA');
  const [jitterMs, setJitterMs] = useState<number>(35);
  const [bufferDelayMs, setBufferDelayMs] = useState<number>(50);

  const codes = buildHuffmanCodes(sampleText);
  const codeDict = Object.fromEntries(codes.map((c) => [c.char, c.code]));
  const encodedBits = sampleText
    .split('')
    .map((ch) => codeDict[ch] || '')
    .join('');

  const asciiBits = sampleText.length * 8;
  const huffBits = encodedBits.length;
  const ratio = asciiBits > 0 ? ((1 - huffBits / asciiBits) * 100).toFixed(1) : '0.0';

  // 지터 버퍼 시뮬레이션 패킷 지연 샘플
  const packetDelays = [15, 42, 18, 65, 25, 30, 55, 20].map((base) =>
    Math.round((base * jitterMs) / 40)
  );

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: 허프만 코딩(Huffman Coding) 무손실 압축 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Chapter 28 — Huffman Variable-Length Coding & Playback Buffer
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                허프만(Huffman) 엔트로피 압축기 및 실시간 스트리밍 지터 버퍼
              </h3>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-neutral-500">INPUT:</span>
              <input
                type="text"
                value={sampleText}
                maxLength={24}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setSampleText(e.target.value)}
                className="px-2.5 py-1 border border-neutral-300 bg-neutral-50 w-44 select-text focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs">
            <div className="md:col-span-7 border border-neutral-200 p-3 bg-[#FCFCFD]">
              <div className="text-[10px] text-neutral-400 mb-2">HUFFMAN PREFIX CODEBOOK</div>
              <div className="flex flex-wrap gap-2">
                {codes.map((c) => (
                  <div key={c.char} className="px-2.5 py-1.5 border border-neutral-200 bg-white">
                    <span className="font-bold text-neutral-900">
                      &apos;{c.char === ' ' ? '␣' : c.char}&apos;
                    </span>{' '}
                    <span className="text-neutral-400">(×{c.freq})</span> →{' '}
                    <span className="text-blue-600 font-bold">{c.code}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 border border-neutral-200 p-3 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-neutral-400 mb-1">COMPRESSION METRICS</div>
                <div className="flex justify-between">
                  <span>ASCII (8-bit fixed):</span>
                  <span>{asciiBits} bits</span>
                </div>
                <div className="flex justify-between text-blue-600 font-bold">
                  <span>Huffman Encoded:</span>
                  <span>{huffBits} bits (-{ratio}%)</span>
                </div>
              </div>
              <div className="mt-2 p-2 bg-neutral-900 text-emerald-400 text-[10px] break-all">
                {encodedBits || '0'}
              </div>
            </div>
          </div>
        </div>

        {/* 하단: 실시간 오디오/비디오 재생 버퍼 (Playback Buffer) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3 font-mono text-xs">
            <span className="font-semibold text-neutral-800">
              REAL-TIME STREAMING JITTER & PLAYBACK BUFFER
            </span>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1.5">
                <span className="text-neutral-500">JITTER: {jitterMs}ms</span>
                <input
                  type="range"
                  min={10}
                  max={80}
                  value={jitterMs}
                  onMouseDown={(e) => e.stopPropagation()}
                  onChange={(e) => setJitterMs(Number(e.target.value))}
                  className="w-24 accent-neutral-900"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="text-neutral-500">BUFFER THRESHOLD: {bufferDelayMs}ms</span>
                <input
                  type="range"
                  min={20}
                  max={90}
                  value={bufferDelayMs}
                  onMouseDown={(e) => e.stopPropagation()}
                  onChange={(e) => setBufferDelayMs(Number(e.target.value))}
                  className="w-24 accent-blue-600"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-8 gap-2 font-mono text-xs">
            {packetDelays.map((delay, i) => {
              const late = delay > bufferDelayMs;
              return (
                <div
                  key={i}
                  className={`p-2 border text-center ${
                    late
                      ? 'border-red-300 bg-red-50 text-red-700'
                      : 'border-emerald-300 bg-emerald-50/60 text-emerald-800'
                  }`}
                >
                  <div className="text-[10px]">PKT #{i + 1}</div>
                  <div className="font-bold mt-0.5">{delay}ms</div>
                  <div className="text-[9px] mt-0.5">{late ? 'DROP (LATE)' : 'PLAY OK'}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}