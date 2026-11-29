'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function InternetChecksumLab() {
  const [text, setText] = useState('Forouzan'); // 교재 Figure 10.25 원문 예제

  // 문자열을 2바이트(16비트) 워드 배열로 분할 (홀수 길이면 0x00 패딩)
  const padded = text.length % 2 === 1 ? text + '\0' : text;
  const words: { chars: string; hex: string; val: number }[] = [];

  for (let i = 0; i < padded.length; i += 2) {
    const b1 = padded.charCodeAt(i);
    const b2 = padded.charCodeAt(i + 1);
    const val = (b1 << 8) | b2;
    words.push({
      chars: `${padded[i]}${padded[i + 1] === '\0' ? '\\0' : padded[i + 1]}`,
      hex: `0x${val.toString(16).toUpperCase().padStart(4, '0')}`,
      val,
    });
  }

  // 16비트 1의 보수 합산 (Wrap-around Carry 처리)
  const rawSum = words.reduce((acc, w) => acc + w.val, 0);
  const carry = rawSum >>> 16;
  const wrappedSum = (rawSum & 0xffff) + carry;
  const finalWrapped = (wrappedSum & 0xffff) + (wrappedSum >>> 16);
  const checksum = ~finalWrapped & 0xffff;

  // 수신측 검증 합산 (모든 워드 + 체크섬)
  const rxRaw = finalWrapped + checksum;
  const rxWrapped = (rxRaw & 0xffff) + (rxRaw >>> 16);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 10.4] INTERNET 16-BIT ONE&apos;S COMPLEMENT CHECKSUM (교재 Figure 10.25 &quot;Forouzan&quot; 예제)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>TEXT INPUT:</span>
          <input
            type="text"
            value={text}
            maxLength={12}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setText(e.target.value || 'AB')}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-32 select-text"
          />
        </div>
      </div>

      {/* 16비트 워드 분할 목록 */}
      <div className="flex flex-wrap gap-2 font-mono text-xs">
        {words.map((w, i) => (
          <div key={i} className="px-3 py-2 border border-neutral-200 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">Word {i + 1} (&quot;{w.chars}&quot;)</div>
            <div className="font-bold text-neutral-900">{w.hex}</div>
          </div>
        ))}
      </div>

      {/* 송신측 계산 vs 수신측 검증 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-blue-200 bg-blue-50/40 p-3 space-y-1">
          <div className="text-[10px] text-blue-700 font-bold">1. SENDER CHECKSUM CALCULATION</div>
          <div>단순 합 (Raw Sum): 0x{rawSum.toString(16).toUpperCase()}</div>
          <div>자리올림(Carry) 순환 덧셈 후 합: 0x{finalWrapped.toString(16).toUpperCase().padStart(4, '0')}</div>
          <div className="text-sm font-bold text-blue-950 pt-1">
            1의 보수 반전 Checksum = 0x{checksum.toString(16).toUpperCase().padStart(4, '0')}
          </div>
        </div>

        <div className="border border-neutral-900 bg-neutral-900 text-white p-3 space-y-1">
          <div className="text-[10px] text-neutral-400 font-bold">2. RECEIVER VERIFICATION</div>
          <div>데이터 워드 합 + Checksum: 0x{rxWrapped.toString(16).toUpperCase().padStart(4, '0')}</div>
          <div>최종 1의 보수 결과: 0x{(~rxWrapped & 0xffff).toString(16).toUpperCase().padStart(4, '0')}</div>
          <div className="text-emerald-400 font-bold pt-1">결과 = 0x0000 → 무오류 수락(ACCEPT)</div>
        </div>
      </div>
    </div>
  );
}

export const s10_4: SectionModule = {
  id: '10.4',
  sectionNum: '10.4',
  title: '인터넷 검사합 (16비트 1의 보수 연산 실습 및 심화)',
  lead: '교재 그림 10.25의 "Forouzan" 문자열 예제처럼, 데이터를 16비트(2바이트) 워드로 분할해 1의 보수 덧셈(자리올림 순환 덧셈)으로 검사합을 생성하고 검증합니다.',
  subsections: [
    {
      subNum: '10.4.1',
      title: '16비트 1의 보수 덧셈(Wrap-around Carry) 계산 절차',
      paragraphs: [
        'n비트(인터넷에서는 n = 16) 부호 없는 수 체계에서는 0부터 2^16 - 1(0xFFFF)까지만 표현할 수 있습니다. 만약 합산 결과가 0xFFFF를 초과하면 초과한 상위 자리올림(Carry) 비트를 잘라내어 최하위 비트(LSB) 자리에 다시 더해줍니다.',
        '송신측은 이렇게 구한 최종 합(Sum)의 모든 비트를 반전(0↔1, 즉 0xFFFF에서 뺌)시켜 검사합(Checksum)으로 데이터와 함께 전송합니다. 수신측은 수신된 모든 데이터 워드와 검사합을 같은 방식으로 모두 더한 뒤 반전시켜 0x0000이 나오는지 확인합니다.',
      ],
      formula: 'Checksum = 0xFFFF - WrappedSum   |   수신측 검증: (WrappedSum + Checksum)의 1의 보수 = 0x0000',
    },
  ],
  examples: [
    {
      title: '예제 10.17 (그림 10.25) — 문자열 "Forouzan"의 16비트 인터넷 검사합 계산',
      problem: 'ASCII 코드로 표현된 8바이트 문자열 "Forouzan"을 2바이트(16비트) 워드로 나누어 송신측에서 생성하는 16진수 검사합(Checksum)을 구하시오.',
      solutionSteps: [
        '"Fo" = 0x466F, "ro" = 0x726F, "uz" = 0x757A, "an" = 0x616E.',
        '네 워드를 모두 더하면 0x466F + 0x726F + 0x757A + 0x616E = 0x18FC6입니다.',
        '최상위 자리올림(0x1)을 하위 16비트(0x8FC6)에 순환 덧셈하면 0x8FC6 + 0x0001 = 0x8FC7입니다.',
        '0x8FC7의 1의 보수(0xFFFF - 0x8FC7)를 취하면 0x7038이 됩니다.',
      ],
      answer: '송신측이 덧붙이는 16비트 검사합은 0x7038입니다.',
    },
  ],
  LabComponent: InternetChecksumLab,
};