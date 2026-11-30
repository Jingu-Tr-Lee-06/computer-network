'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function modPow(base: number, exp: number, mod: number): number {
  let res = 1;
  let b = base % mod;
  let e = exp;
  while (e > 0) {
    if (e % 2 === 1) res = (res * b) % mod;
    e = Math.floor(e / 2);
    b = (b * b) % mod;
  }
  return res;
}

function CryptoRsaAndBlockLab() {
  // 1. RSA 실습
  const [p, setP] = useState(7);
  const [q, setQ] = useState(11);
  const [plainM, setPlainM] = useState(9);

  const n = p * q;
  const phi = (p - 1) * (q - 1);
  const candidates = [3, 5, 7, 11, 13, 17, 19, 23];
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const e = candidates.find((c) => c < phi && gcd(c, phi) === 1) || 7;
  let d = 1;
  while ((d * e) % phi !== 1 && d < phi * 2) d++;

  const safeM = plainM % n;
  const cipherC = modPow(safeM, e, n);
  const decryptedM = modPow(cipherC, d, n);

  // 2. 블록 암호 ECB vs CBC 모드 패턴 은닉 비교
  const [blockMode, setBlockMode] = useState<'CBC' | 'ECB'>('CBC');
  const plainBlocks = [0x4a, 0x4a, 0x4a]; // 동일한 3개의 평문 블록
  const iv = 0x5c;
  const key = 0x37;

  const ecbCiphers = plainBlocks.map((b) => (b ^ key).toString(16).toUpperCase().padStart(2, '0'));
  const cbcCiphers: string[] = [];
  let prev = iv;
  for (const b of plainBlocks) {
    const c = (b ^ prev) ^ key;
    cbcCiphers.push(c.toString(16).toUpperCase().padStart(2, '0'));
    prev = c;
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. RSA 공개키/개인키 생성 및 암복호화 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 31.3] RSA ASYMMETRIC KEY GENERATION & MODULAR EXPONENTIATION
          </span>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span>소수 p:</span>
            <select
              value={p}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setP(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50"
            >
              {[5, 7, 11, 13].map((v) => (
                <option key={v} value={v} disabled={v === q}>{v}</option>
              ))}
            </select>
            <span>소수 q:</span>
            <select
              value={q}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setQ(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50"
            >
              {[7, 11, 13, 17].map((v) => (
                <option key={v} value={v} disabled={v === p}>{v}</option>
              ))}
            </select>
            <span>평문 M (&lt;{n}):</span>
            <input
              type="number"
              min={1}
              max={n - 1}
              value={safeM}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setPlainM(Math.max(1, Number(e.target.value)))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 w-16 select-text"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">공개키 (Public Key: e, n)</div>
            <div className="text-sm font-bold text-blue-600 mt-1">(e = {e}, n = {n})</div>
            <div className="text-[10px] text-neutral-500 mt-0.5">φ(n) = (p-1)(q-1) = {phi}</div>
          </div>
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">개인키 (Private Key: d, n)</div>
            <div className="text-sm font-bold text-neutral-900 mt-1">(d = {d}, n = {n})</div>
            <div className="text-[10px] text-neutral-500 mt-0.5">e × d ≡ 1 (mod {phi})</div>
          </div>
          <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
            <div className="text-[10px] text-neutral-400">암호화 C = M^e mod n → 복호화 M = C^d mod n</div>
            <div className="text-sm font-bold text-emerald-400 mt-1">
              C = {cipherC} → 복원 M = {decryptedM}
            </div>
          </div>
        </div>
      </div>

      {/* 2. 블록 암호 운영 모드 ECB vs CBC */}
      <div className="pt-4 border-t border-neutral-200 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 31.2] BLOCK CIPHER MODES OF OPERATION (ECB vs. CBC — 동일 평문 [0x4A, 0x4A, 0x4A] 입력)
          </span>
          <div className="flex gap-1 font-mono text-xs">
            {(['CBC', 'ECB'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setBlockMode(m)}
                className={`px-2.5 py-1 border ${
                  blockMode === m ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
                }`}
              >
                {m} MODE
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
          {(blockMode === 'CBC' ? cbcCiphers : ecbCiphers).map((cHex, i) => (
            <div
              key={i}
              className={`p-2.5 border ${
                blockMode === 'CBC'
                  ? 'border-emerald-300 bg-emerald-50/40 text-emerald-950'
                  : 'border-red-300 bg-red-50/40 text-red-900'
              }`}
            >
              <div>Block #{i + 1} (평문: 0x4A)</div>
              <div className="text-sm font-bold mt-0.5">암호문: 0x{cHex}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const s31_1: SectionModule = {
  id: '31.1',
  sectionNum: '31.1 ~ 31.3',
  title: '보안 목표, 대칭키 암호 (DES · AES · ECB/CBC) 및 비대칭키 암호 (RSA)',
  lead: '네트워크 보안의 3대 핵심 목표인 기밀성(Confidentiality), 무결성(Integrity), 가용성(Availability)을 달성하기 위한 현대 대칭키 및 비대칭키 암호 체계를 학습합니다.',
  subsections: [
    {
      subNum: '31.1 ~ 31.2',
      title: '대칭키 암호 (DES · 3DES · AES) 및 5가지 블록 암호 운영 모드',
      paragraphs: [
        '대칭키 암호(Symmetric-Key Cryptography)는 송신자와 수신자가 동일한 비밀키(Shared Secret Key)를 공유합니다. 구형 DES(64비트 블록, 56비트 키)는 전수 조사 공격에 취약해져 3DES를 거쳐 현재 표준인 AES(Advanced Encryption Standard: 128비트 고정 블록 크기, 128/192/256비트 키 길이, 10/12/14 라운드 치환-순열 네트워크)로 대체되었습니다.',
        '긴 평문 블록을 암호화할 때 각 블록을 독립 암호화하는 ECB(Electronic Codebook) 모드는 동일한 평문 블록이 동일한 암호문 블록으로 변환되어 데이터 패턴이 노출되므로 실무에서는 초기화 벡터(IV)와 직전 암호문 블록을 현재 평문과 XOR 연쇄 결합하는 CBC(Cipher Block Chaining) 또는 카운터 기반 병렬 처리가 가능한 CTR(Counter) 모드를 사용합니다.',
      ],
    },
    {
      subNum: '31.3',
      title: '비대칭키 암호 (RSA 공개키 암호 시스템)',
      paragraphs: [
        '비대칭키 암호(Asymmetric-Key Cryptography)는 누구나 알 수 있는 공개키(Public Key)로 암호화하고 오직 수신자만 가진 개인키(Private Key)로 복호화하여 대칭키의 키 분배 문제를 해결합니다. RSA는 매우 큰 두 소수 p, q의 곱 n = p × q를 소인수분해하기 어렵다는 수학적 난제에 기반합니다.',
      ],
      formula: 'RSA 키 관계: n = p·q,  φ(n) = (p-1)(q-1),  e·d ≡ 1 (mod φ(n))   |   암호화 C = M^e mod n,  복호화 M = C^d mod n',
    },
  ],
  LabComponent: CryptoRsaAndBlockLab,
};