'use client';

import React, { useState } from 'react';

function modPow(base: number, exp: number, mod: number): number {
  let result = 1;
  let b = base % mod;
  let e = exp;
  while (e > 0) {
    if (e % 2 === 1) result = (result * b) % mod;
    e = Math.floor(e / 2);
    b = (b * b) % mod;
  }
  return result;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function modInverse(e: number, phi: number): number {
  for (let d = 2; d < phi; d++) {
    if ((e * d) % phi === 1) return d;
  }
  return 1;
}

export default function Ch31CryptoSim() {
  const [p, setP] = useState<number>(11);
  const [q, setQ] = useState<number>(13);
  const [plaintextNum, setPlaintextNum] = useState<number>(42);
  const [blockMode, setBlockMode] = useState<'ECB' | 'CBC'>('CBC');

  const n = p * q;
  const phi = (p - 1) * (q - 1);

  // phi와 서로소인 가장 작은 홀수 공개키 e 선택
  let e = 7;
  while (e < phi && gcd(e, phi) !== 1) {
    e += 2;
  }
  const d = modInverse(e, phi);

  const validM = Math.min(n - 1, Math.max(2, plaintextNum));
  const ciphertext = modPow(validM, e, n);
  const decrypted = modPow(ciphertext, d, n);

  // ECB vs CBC 블록 패턴 비교 시뮬레이션
  const blocks = ['0x4A (HEADER)', '0x4A (HEADER)', '0x9F (DATA)'];
  const ecbCiphers = blocks.map((b) => (b.startsWith('0x4A') ? '0xE8F1' : '0x3C09'));
  const cbcCiphers = ['0x71A4', '0xB92E', '0x5D80'];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: RSA 공개키 / 개인키 암복호화 엔진 */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Section 31.2.2 — Asymmetric-Key Cryptography (RSA Algorithm)
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                RSA 공개키(e, n) · 개인키(d, n) 키 생성 및 모듈러 지수 암복호화
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-neutral-500">PRIMES (p, q):</span>
              <select
                value={p}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(ev) => setP(Number(ev.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                {[7, 11, 13, 17].map((v) => (
                  <option key={v} value={v}>p={v}</option>
                ))}
              </select>
              <select
                value={q}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(ev) => setQ(Number(ev.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                {[13, 17, 19, 23].filter((v) => v !== p).map((v) => (
                  <option key={v} value={v}>q={v}</option>
                ))}
              </select>

              <span className="text-neutral-500 ml-2">PLAINTEXT (M &lt; {n}):</span>
              <input
                type="number"
                min={2}
                max={n - 1}
                value={validM}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(ev) => setPlaintextNum(Number(ev.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            {/* Key Generation */}
            <div className="border border-neutral-200 p-3 bg-[#FCFCFD] space-y-1">
              <div className="text-[10px] text-neutral-400">1. KEY GENERATION</div>
              <div>n = p × q = <strong>{n}</strong></div>
              <div>φ(n) = (p-1)(q-1) = <strong>{phi}</strong></div>
              <div className="text-blue-600 font-semibold">Public Key: (e={e}, n={n})</div>
              <div className="text-red-600 font-semibold">Private Key: (d={d}, n={n})</div>
            </div>

            {/* Encryption */}
            <div className="border border-blue-200 p-3 bg-blue-50/40 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-blue-700">2. ENCRYPTION (Bob&apos;s Public Key)</div>
                <div className="mt-1 text-[11px] text-neutral-600">
                  C = M^e mod n = {validM}^{e} mod {n}
                </div>
              </div>
              <div className="mt-2 p-2 bg-neutral-900 text-white text-center font-bold">
                CIPHERTEXT C = {ciphertext}
              </div>
            </div>

            {/* Decryption */}
            <div className="border border-emerald-200 p-3 bg-emerald-50/40 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-emerald-700">3. DECRYPTION (Bob&apos;s Private Key)</div>
                <div className="mt-1 text-[11px] text-neutral-600">
                  M = C^d mod n = {ciphertext}^{d} mod {n}
                </div>
              </div>
              <div className="mt-2 p-2 bg-emerald-700 text-white text-center font-bold">
                RECOVERED M = {decrypted}
              </div>
            </div>
          </div>
        </div>

        {/* 하단: 대칭키 블록 암호 운영 모드 비교 (ECB vs CBC) */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-semibold text-neutral-800">
              BLOCK CIPHER MODES OF OPERATION (동일 평문 블록 패턴 은닉 비교)
            </span>
            <div className="flex gap-1.5 font-mono text-xs">
              {(['ECB', 'CBC'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setBlockMode(m)}
                  className={`px-3 py-1 border ${
                    blockMode === m
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 text-neutral-700'
                  }`}
                >
                  {m} MODE
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 font-mono text-xs">
            {blocks.map((blk, i) => {
              const out = blockMode === 'ECB' ? ecbCiphers[i] : cbcCiphers[i];
              const isDuplicateExposed = blockMode === 'ECB' && i < 2;
              return (
                <div key={i} className="border border-neutral-200 p-2.5 bg-[#FCFCFD]">
                  <div className="text-[10px] text-neutral-400">BLOCK #{i + 1} INPUT</div>
                  <div className="font-semibold text-neutral-900 mt-0.5">{blk}</div>
                  <div className="text-[10px] text-neutral-400 mt-2">
                    {blockMode === 'CBC'
                      ? i === 0
                        ? 'XOR with IV → Encrypt'
                        : `XOR with C${i} → Encrypt`
                      : 'Direct Encrypt(K)'}
                  </div>
                  <div
                    className={`mt-1 px-2 py-1 text-center font-bold border ${
                      isDuplicateExposed
                        ? 'border-red-300 bg-red-50 text-red-700'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {out} {isDuplicateExposed && '(패턴 노출)'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}