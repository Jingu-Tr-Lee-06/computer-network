'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function HuffmanLab() {
  const [text, setText] = useState('ABRACADABRA');

  const clean = text.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 20) || 'ABRACADABRA';
  const freqMap: Record<string, number> = {};
  for (const ch of clean) freqMap[ch] = (freqMap[ch] || 0) + 1;

  interface Node {
    char?: string;
    freq: number;
    left?: Node;
    right?: Node;
  }

  let nodes: Node[] = Object.entries(freqMap).map(([char, freq]) => ({ char, freq }));
  if (nodes.length === 1) {
    nodes.push({ char: '_', freq: 0 });
  }

  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq);
    const left = nodes.shift()!;
    const right = nodes.shift()!;
    nodes.push({ freq: left.freq + right.freq, left, right });
  }

  const codes: Record<string, string> = {};
  const traverse = (n: Node | undefined, path: string) => {
    if (!n) return;
    if (n.char && n.char !== '_') {
      codes[n.char] = path || '0';
      return;
    }
    traverse(n.left, path + '0');
    traverse(n.right, path + '1');
  };
  traverse(nodes[0], '');

  const encoded = clean.split('').map((c) => codes[c]).join('');
  const asciiBits = clean.length * 8;
  const ratio = ((1 - encoded.length / asciiBits) * 100).toFixed(1);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 28.2] HUFFMAN LOSSLESS PREFIX CODE GENERATOR
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>INPUT STRING:</span>
          <input
            type="text"
            value={text}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setText(e.target.value)}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-40 select-text"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 font-mono text-xs">
        {Object.entries(codes)
          .sort((a, b) => a[1].length - b[1].length)
          .map(([ch, code]) => (
            <div key={ch} className="px-2.5 py-1.5 border border-neutral-200 bg-[#FCFCFD]">
              <strong className="text-neutral-900">{ch}</strong> (빈도 {freqMap[ch]}) →{' '}
              <span className="text-blue-600 font-bold">{code}</span>
            </div>
          ))}
      </div>

      <div className="p-3 bg-neutral-900 text-white font-mono text-xs space-y-1">
        <div className="break-all text-emerald-400">Compressed Bits: {encoded}</div>
        <div className="text-neutral-400">
          고정 8-bit ASCII ({asciiBits} bits) → 허프만 가변 길이 ({encoded.length} bits) | <strong>압축률 {ratio}% 절감</strong>
        </div>
      </div>
    </div>
  );
}

export const s28_1: SectionModule = {
  id: '28.1',
  sectionNum: '28.1 ~ 28.2',
  title: '오디오·비디오 디지털화 및 멀티미디어 데이터 압축 (JPEG · MPEG · MP3)',
  lead: '연속적인 아날로그 음성과 영상을 디지털 비트열로 변환하고, 막대한 대역폭 요구량을 줄이기 위해 무손실(Lossless) 및 손실(Lossy) 압축 알고리즘을 적용하는 원리를 학습합니다.',
  subsections: [
    {
      subNum: '28.1 ~ 28.2.1',
      title: '무손실 압축 (런-길이 · 허프만 · LZW 부호화)',
      paragraphs: [
        '무손실 압축(Lossless Compression)은 압축 해제 후 원본 비트를 100% 동일하게 복원하는 기법으로 텍스트·프로그램 코드 압축에 필수적입니다. 연속된 동일 기호를 (기호, 반복 횟수)로 줄이는 런-길이 부호화(Run-Length Encoding), 출현 빈도가 높은 문자에 짧은 비트 코드를 부여하는 허프만 부호화(Huffman Coding: 접두사 코드 Prefix Code 보장), 그리고 반복되는 문자열 패턴에 사전 인덱스를 부여하는 LZW(Lempel-Ziv-Welch) 부호화가 대표적입니다.',
      ],
    },
    {
      subNum: '28.2.2',
      title: '손실 압축: 정지 영상(JPEG), 동영상(MPEG) 및 오디오(MP3)',
      paragraphs: [
        '인간의 시각과 청각이 미세한 고주파 성분이나 마스킹된 소리를 인지하지 못하는 생리학적 특성을 활용해 데이터 크기를 수십 분의 일로 줄입니다.',
      ],
      table: {
        headers: ['압축 표준', '압축 원리 및 핵심 단계'],
        rows: [
          ['JPEG (정지 이미지)', '8×8 화소 블록 분할 → 이산 코사인 변환(DCT) → 양자화(Quantization, 핵심 손실 단계) → 지그재그 스캔 및 허프만 무손실 압축'],
          ['MPEG (동영상 비디오)', '공간적 중복 제거(JPEG 기반 I-프레임) + 시간적 중복 제거(움직임 예측 기반 P-프레임 및 양방향 B-프레임)'],
          ['MP3 (오디오)', '인간 가청 한계(20Hz~20kHz) 외 주파수 제거 + 큰 소리 직후/인접 주파수의 작은 소리를 생략하는 심리음향 마스킹(Perceptual Masking)'],
        ],
      },
    },
  ],
  LabComponent: HuffmanLab,
};