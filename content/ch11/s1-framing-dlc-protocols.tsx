'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function FramingAndArqLab() {
  // 1. 비트 채우기 (Bit Stuffing) 실습
  const [bitPayload, setBitPayload] = useState('0001111100001111101000111111011110000111'); // 문제 P-11 원문
  // 2. 바이트 채우기 (Byte Stuffing) 실습 (문제 P-5 / P-16)
  const [bytePayload, setBytePayload] = useState('DEDEFDDF');

  const stuffedBits: { bit: string; added: boolean }[] = [];
  let ones = 0;
  for (const ch of bitPayload.replace(/[^01]/g, '').slice(0, 42)) {
    stuffedBits.push({ bit: ch, added: false });
    if (ch === '1') {
      ones++;
      if (ones === 5) {
        stuffedBits.push({ bit: '0', added: true });
        ones = 0;
      }
    } else {
      ones = 0;
    }
  }

  const stuffedBytes: { ch: string; added: boolean }[] = [];
  for (const ch of bytePayload.toUpperCase().replace(/[^DEF]/g, '').slice(0, 14)) {
    if (ch === 'E' || ch === 'F') {
      stuffedBytes.push({ ch: 'E', added: true });
    }
    stuffedBytes.push({ ch, added: false });
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. 비트 중심 프로토콜: 비트 채우기 (Bit Stuffing) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 11.1.1-A] BIT STUFFING (연속된 1이 5개 나오면 뒤에 0 삽입 — 문제 P-11 기본값)
          </span>
          <input
            type="text"
            value={bitPayload}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBitPayload(e.target.value.replace(/[^01]/g, '').slice(0, 42))}
            className="px-2 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-72 select-text"
          />
        </div>
        <div className="flex flex-wrap gap-0.5 font-mono text-xs">
          {stuffedBits.map((item, idx) => (
            <span
              key={idx}
              className={`px-1.5 py-1 border ${
                item.added
                  ? 'border-blue-600 bg-blue-600 text-white font-bold'
                  : 'border-neutral-200 bg-neutral-50 text-neutral-800'
              }`}
            >
              {item.bit}
            </span>
          ))}
        </div>
      </div>

      {/* 2. 바이트 중심 프로토콜: 바이트 채우기 (Byte Stuffing) */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 11.1.1-B] BYTE STUFFING (D: 일반데이터, E: 탈출 ESC, F: 플래그 FLAG)
          </span>
          <input
            type="text"
            value={bytePayload}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setBytePayload(e.target.value.toUpperCase().replace(/[^DEF]/g, '').slice(0, 14))}
            className="px-2 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 w-44 select-text"
          />
        </div>
        <div className="flex flex-wrap gap-1 font-mono text-xs items-center">
          <span className="px-2 py-1 bg-neutral-900 text-white font-bold">F (Start)</span>
          {stuffedBytes.map((b, i) => (
            <span
              key={i}
              className={`px-2 py-1 border font-bold ${
                b.added
                  ? 'border-amber-500 bg-amber-100 text-amber-900'
                  : 'border-neutral-300 bg-white text-neutral-900'
              }`}
            >
              {b.ch}
            </span>
          ))}
          <span className="px-2 py-1 bg-neutral-900 text-white font-bold">F (End)</span>
        </div>
      </div>
    </div>
  );
}

export const s11_1: SectionModule = {
  id: '11.1',
  sectionNum: '11.1 ~ 11.2',
  title: 'DLC 서비스 (프레임 짜기 · 흐름/오류 제어) 및 정지/대기 프로토콜',
  lead: '데이터 링크 제어(DLC)는 물리층이 보내는 연속된 비트들을 의미 있는 프레임(Frame) 단위로 구분하고, 송수신 노드 간 흐름 제어와 오류 제어를 수행합니다.',
  subsections: [
    {
      subNum: '11.1.1',
      title: '가변 크기 프레임 짜기: 바이트 채우기 대 비트 채우기',
      paragraphs: [
        '가변 크기 프레임에서는 프레임의 시작과 끝을 알리는 경계 표시자(플래그, Flag)가 필요합니다. 이때 페이로드 내부에 플래그와 우연히 똑같은 비트 패턴이 등장하더라도 제어 문자로 오인되지 않게 하는 능력인 데이터 투명성(Data Transparency)을 보장해야 합니다.',
      ],
      bullets: [
        { label: '문자(바이트) 중심 프로토콜 — 바이트 채우기 (Byte Stuffing)', text: '데이터에 플래그(F)와 동일한 바이트나 탈출 문자(ESC, E)가 나타나면 그 앞에 특별히 약속된 탈출 바이트(ESC)를 하나 더 삽입하여 수신측이 이를 일반 데이터로 인식하게 합니다(PPP에서 사용).' },
        { label: '비트 중심 프로토콜 — 비트 채우기 (Bit Stuffing)', text: '대부분의 프로토콜이 8비트 플래그 패턴 01111110을 사용합니다. 데이터 내부에서 플래그가 만들어지지 않도록 송신측은 연속된 1이 5개(11111) 나타날 때마다 그 뒤에 무조건 0 비트 한 개를 삽입하고, 수신측은 11111 뒤의 0을 제거(Unstuffing)합니다(HDLC에서 사용).' },
      ],
    },
    {
      subNum: '11.2.1 ~ 11.2.3',
      title: '단순 프로토콜, 정지/대기(Stop-and-Wait) 프로토콜 및 피기배킹',
      paragraphs: [
        '단순 프로토콜(Simple Protocol)은 흐름 제어나 오류 제어가 전혀 없어 수신측 버퍼가 결코 넘치지 않는 이상적인 상황을 가정합니다.',
        '정지/대기 프로토콜(Stop-and-Wait Protocol)은 송신자가 한 번에 하나의 프레임만 전송한 뒤 타이머를 가동하고, 수신자로부터 확인응답(ACK)이 도착할 때까지 다음 프레임을 보내지 않고 대기합니다. 프레임 손실이나 ACK 손실 시 중복 수신을 방지하기 위해 1비트 순서 번호(0과 1 교대)와 확인응답 번호를 사용합니다.',
        '피기배킹(Piggybacking)은 양방향 통신 효율을 높이기 위해 한 방향으로 가는 데이터 프레임 내부에 반대 방향 수신 데이터에 대한 확인응답(ACK) 정보를 함께 실어 나르는 기법입니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'P-4',
      question: '정지/대기 프로토콜(예제 11.4)에서 프레임에 대한 왕복 시간(RTT)이 50 ms일 때, 타임아웃(Timeout)을 (a) 45 ms, (b) 55 ms, (c) 50 ms로 설정하면 어떤 일이 일어나는가?',
      solution: '(a) 45 ms: 정상적인 ACK가 돌아오기(50 ms) 전에 타임아웃이 조기 만료되어 불필요한 재전송과 중복 프레임이 계속 발생합니다. (b) 55 ms: 정상적인 ACK가 50 ms에 도착해 타이머를 중지시키므로 불필요한 재전송 없이 안정적으로 동작합니다. (c) 50 ms: ACK 도착 시각과 타임아웃 만료 시각이 정확히 겹쳐 경합 상태(Race Condition)가 발생하므로 안전하지 않습니다.',
    },
    {
      code: 'P-16',
      question: 'E가 탈출 바이트, F가 플래그 바이트, D가 일반 데이터 바이트일 때 수신된 페이로드 [ E E D E F D D E F E E D D D ]를 바이트 빼기(Unstuffing)한 원본 데이터는 무엇인가?',
      solution: '탈출 바이트 E 바로 뒤에 오는 E 또는 F만 남기고 앞선 E를 제거하면 원본 페이로드는 [ E D F D D F E D D D ]가 됩니다.',
    },
  ],
  LabComponent: FramingAndArqLab,
};