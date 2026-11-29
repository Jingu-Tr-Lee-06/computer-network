'use client';

import React, { useState } from 'react';

function mod2Divide(dividend: string, divisor: string): string {
  const len = divisor.length;
  const arr = dividend.split('').map(Number);
  const divArr = divisor.split('').map(Number);

  for (let i = 0; i <= arr.length - len; i++) {
    if (arr[i] === 1) {
      for (let j = 0; j < len; j++) {
        arr[i + j] ^= divArr[j];
      }
    }
  }
  return arr.slice(arr.length - (len - 1)).join('');
}

export default function Ch10ErrorControlSim() {
  const [dataword, setDataword] = useState('1001');
  const [divisor, setDivisor] = useState('1011');
  const [errorMask, setErrorMask] = useState<number[]>([]);

  const cleanData = dataword.replace(/[^01]/g, '').slice(0, 10) || '1001';
  const cleanDiv = divisor.replace(/[^01]/g, '').slice(0, 6);
  const validDiv = cleanDiv.length >= 2 && cleanDiv[0] === '1' ? cleanDiv : '1011';

  const rLen = validDiv.length - 1;
  const paddedData = cleanData + '0'.repeat(rLen);
  const crcRemainder = mod2Divide(paddedData, validDiv);
  const codeword = cleanData + crcRemainder;

  // 채널 통과 후 수신된 코드워드 (오류 마스크 적용)
  const receivedBits = codeword
    .split('')
    .map((b, idx) => (errorMask.includes(idx) ? (b === '1' ? '0' : '1') : b))
    .join('');

  const syndrome = mod2Divide(receivedBits, validDiv);
  const isErrorDetected = syndrome.includes('1');
  const hasAnyFlip = errorMask.length > 0;

  const toggleBitFlip = (idx: number) => {
    setErrorMask((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 10.14 & 10.15 — Cyclic Redundancy Check (CRC) Encoder & Decoder
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              CRC 모듈로-2(XOR) 부호화 및 채널 오류 주입 검출기
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500">DATAWORD:</span>
              <input
                type="text"
                value={dataword}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => {
                  setDataword(e.target.value.replace(/[^01]/g, '').slice(0, 10));
                  setErrorMask([]);
                }}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-24 select-text focus:outline-none focus:border-neutral-900"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-500">DIVISOR:</span>
              <input
                type="text"
                value={divisor}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => {
                  setDivisor(e.target.value.replace(/[^01]/g, '').slice(0, 6));
                  setErrorMask([]);
                }}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-20 select-text focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>
        </div>

        {/* 3단계 파이프라인: 송신 부호화 -> 채널(비트 반전 클릭) -> 수신 복호화 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          {/* 1. Sender Encoder */}
          <div className="border border-neutral-200 p-4 bg-[#FCFCFD] flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">1. SENDER CRC GENERATOR</div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Dataword (k={cleanData.length}):</span>
                  <span className="font-bold">{cleanData}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Divisor (n-k+1={validDiv.length}):</span>
                  <span className="font-bold">{validDiv}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Zero-Padded:</span>
                  <span>{paddedData}</span>
                </div>
                <div className="flex justify-between text-blue-600 font-semibold pt-1 border-t border-neutral-200">
                  <span>CRC Remainder:</span>
                  <span>{crcRemainder}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2 border-t border-neutral-200">
              <div className="text-[10px] text-neutral-400 mb-1">TRANSMITTED CODEWORD</div>
              <div className="p-2 bg-neutral-900 text-white text-center tracking-widest font-bold">
                <span>{cleanData}</span>
                <span className="text-blue-400">{crcRemainder}</span>
              </div>
            </div>
          </div>

          {/* 2. Noisy Channel (비트 클릭 반전) */}
          <div className="border border-neutral-200 p-4 bg-white flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-neutral-400">2. CHANNEL (CLICK BIT TO FLIP)</span>
                {hasAnyFlip && (
                  <button
                    onClick={() => setErrorMask([])}
                    className="text-[10px] text-red-600 underline"
                  >
                    CLEAR
                  </button>
                )}
              </div>
              <p className="text-[11px] font-sans text-neutral-500 mb-3">
                아래 비트를 클릭해 전송 중 잡음(Noise)으로 인한 비트 반전(0↔1)을 유발하세요.
              </p>

              <div className="flex flex-wrap gap-1 justify-center my-2">
                {receivedBits.split('').map((bit, idx) => {
                  const flipped = errorMask.includes(idx);
                  const isCrcPart = idx >= cleanData.length;
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleBitFlip(idx)}
                      className={`w-7 h-9 border flex flex-col items-center justify-center transition-colors ${
                        flipped
                          ? 'border-red-600 bg-red-600 text-white font-bold'
                          : isCrcPart
                          ? 'border-blue-300 bg-blue-50 text-blue-900'
                          : 'border-neutral-300 bg-neutral-50 text-neutral-900 hover:border-neutral-900'
                      }`}
                    >
                      <span className="text-xs">{bit}</span>
                      <span className="text-[8px] opacity-70">{isCrcPart ? 'R' : 'D'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] text-center text-neutral-500 mt-2">
              Flipped Bits: {errorMask.length} bit(s)
            </div>
          </div>

          {/* 3. Receiver Checker */}
          <div className="border border-neutral-200 p-4 bg-[#FCFCFD] flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">3. RECEIVER SYNDROME CHECK</div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Received Word:</span>
                  <span className="font-bold">{receivedBits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Divisor:</span>
                  <span>{validDiv}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-neutral-200">
                  <span className="text-neutral-500">Syndrome (Remainder):</span>
                  <span className={`font-bold ${isErrorDetected ? 'text-red-600' : 'text-emerald-600'}`}>
                    {syndrome}
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`mt-4 p-2.5 border text-center font-semibold ${
                isErrorDetected
                  ? 'border-red-300 bg-red-50 text-red-700'
                  : hasAnyFlip
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-700'
              }`}
            >
              {isErrorDetected
                ? 'ERROR DETECTED → DISCARD FRAME'
                : hasAnyFlip
                ? 'UNDETECTED (Divisible by G(x)!)'
                : 'SYNDROME = 0 → ACCEPT DATA'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}