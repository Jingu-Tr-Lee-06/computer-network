'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function mod2Divide(dividend: string, divisor: string): string {
  const len = divisor.length;
  const arr = dividend.split('').map(Number);
  const div = divisor.split('').map(Number);

  for (let i = 0; i <= arr.length - len; i++) {
    if (arr[i] === 1) {
      for (let j = 0; j < len; j++) arr[i + j] ^= div[j];
    }
  }
  return arr.slice(arr.length - (len - 1)).join('');
}

function CrcPolynomialLab() {
  const [dataword, setDataword] = useState('1001');
  const [divisor, setDivisor] = useState('1011');
  const [flips, setFlips] = useState<number[]>([]);

  const cleanD = dataword.replace(/[^01]/g, '').slice(0, 10) || '1001';
  const rawG = divisor.replace(/[^01]/g, '').slice(0, 6);
  const cleanG = rawG.length >= 2 && rawG[0] === '1' ? rawG : '1011';

  const r = cleanG.length - 1;
  const padded = cleanD + '0'.repeat(r);
  const remainder = mod2Divide(padded, cleanG);
  const codeword = cleanD + remainder;

  const received = codeword
    .split('')
    .map((b, i) => (flips.includes(i) ? (b === '1' ? '0' : '1') : b))
    .join('');

  const syndrome = mod2Divide(received, cleanG);
  const detected = syndrome.includes('1');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 10.3] CRC MODULO-2 ENCODER & CHANNEL ERROR INJECTOR
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span>Dataword:</span>
          <input
            type="text"
            value={dataword}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => {
              setDataword(e.target.value.replace(/[^01]/g, '').slice(0, 10));
              setFlips([]);
            }}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-24 select-text"
          />
          <span>Generator G:</span>
          <input
            type="text"
            value={divisor}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => {
              setDivisor(e.target.value.replace(/[^01]/g, '').slice(0, 6));
              setFlips([]);
            }}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1">
          <div className="text-[10px] text-neutral-400">1. SENDER ENCODER</div>
          <div>Padded: {padded}</div>
          <div className="text-blue-600 font-bold">CRC Remainder: {remainder}</div>
          <div className="mt-2 p-2 bg-neutral-900 text-white text-center font-bold">
            Codeword: {cleanD}<span className="text-blue-400">{remainder}</span>
          </div>
        </div>

        <div className="border border-neutral-200 p-3 bg-white">
          <div className="flex justify-between text-[10px] text-neutral-400 mb-2">
            <span>2. CHANNEL (클릭하여 비트 반전)</span>
            {flips.length > 0 && (
              <button onClick={() => setFlips([])} className="text-red-600 underline">초기화</button>
            )}
          </div>
          <div className="flex flex-wrap gap-1 justify-center">
            {received.split('').map((b, i) => {
              const flipped = flips.includes(i);
              return (
                <button
                  key={i}
                  onClick={() =>
                    setFlips((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))
                  }
                  className={`w-7 h-8 border font-bold ${
                    flipped
                      ? 'border-red-600 bg-red-600 text-white'
                      : i >= cleanD.length
                      ? 'border-blue-300 bg-blue-50 text-blue-900'
                      : 'border-neutral-300 bg-neutral-50'
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border border-neutral-200 p-3 bg-[#FCFCFD] flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-neutral-400">3. RECEIVER DECODER</div>
            <div className="mt-1">
              Syndrome: <strong className={detected ? 'text-red-600' : 'text-emerald-600'}>{syndrome}</strong>
            </div>
          </div>
          <div
            className={`mt-2 p-2 border text-center font-bold ${
              detected
                ? 'border-red-300 bg-red-50 text-red-700'
                : flips.length > 0
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-emerald-300 bg-emerald-50 text-emerald-700'
            }`}
          >
            {detected ? 'ERROR DETECTED (폐기)' : flips.length > 0 ? 'G(x)로 나누어떨어져 미검출!' : 'SYNDROME = 0 (수락)'}
          </div>
        </div>
      </div>
    </div>
  );
}

export const s10_2: SectionModule = {
  id: '10.2',
  sectionNum: '10.3',
  title: '순환 코드와 순환 중복 검사 (CRC 및 생성 다항식 분석)',
  lead: '순환 코드(Cyclic Code)는 코드워드를 순환 이동(Rotate)시켜도 또 다른 유효 코드워드가 되는 특수 선형 블록 코드입니다. 이더넷과 HDLC에서 사용하는 CRC의 다항식 조건을 학습합니다.',
  subsections: [
    {
      subNum: '10.3.2 ~ 10.3.4',
      title: '생성 다항식 G(x)의 설계 조건과 오류 검출 능력',
      paragraphs: [
        'n비트 비트열은 최고차항이 x^(n-1)인 다항식으로 표현됩니다(예: 1011 → x³ + x + 1). 수신된 다항식 R(x) = C(x) + E(x)를 생성 다항식 G(x)로 나눌 때, 오류 다항식 E(x)가 G(x)로 나누어떨어지지 않으면 모든 오류가 검출됩니다.',
      ],
      bullets: [
        { label: '단일 비트 오류 검출', text: 'G(x)가 둘 이상의 항을 가지고 x⁰ 항(상수항 1)이 0이 아니면 모든 단일 비트 오류 E(x) = x^i 를 100% 검출합니다.' },
        { label: '두 개의 고립된 이중 오류 검출', text: 'G(x)가 x^t + 1 (t ≤ n)의 약수가 아니면 모든 2비트 오류를 검출합니다.' },
        { label: '홀수 개의 오류 검출', text: 'G(x)가 (x + 1)을 인수로 가지면(즉, G(x)의 항 개수가 짝수이면) 모든 홀수 개의 비트 오류를 100% 검출합니다.' },
        { label: '폭주(Burst) 오류 검출', text: '차수가 r인 생성 다항식 G(x)는 길이가 L ≤ r인 모든 폭주 오류를 100% 검출하며, L = r + 1인 폭주 오류는 (1 - 1/2^(r-1)) 확률로, L > r + 1인 경우는 (1 - 1/2^r) 확률로 검출합니다.' },
      ],
      formula: '표준 CRC-32 (IEEE 802 이더넷): x³² + x²⁶ + x²³ + x²² + x¹⁶ + x¹² + x¹¹ + x¹⁰ + x⁸ + x⁷ + x⁵ + x⁴ + x² + x + 1',
    },
  ],
  problems: [
    {
      code: 'P-12',
      question: 'CRC-8 생성 다항식 G(x) = x⁸ + x² + x + 1을 사용할 때, (a) 단일 비트 오류를 검출하는가? (b) 크기 6의 폭주 오류를 검출하는가?',
      solution: '(a) G(x)에 x⁰(=1) 항과 둘 이상의 항이 존재하므로 모든 단일 비트 오류를 100% 검출합니다. (b) 생성 다항식의 차수 r = 8이므로 L ≤ 8인 모든 폭주 오류(크기 6 포함)를 100% 검출합니다.',
    },
  ],
  LabComponent: CrcPolynomialLab,
};