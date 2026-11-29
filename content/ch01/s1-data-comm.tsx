'use client';

import React, { useState, useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function DataFlowLab({ step, isPlaying }: TopicLabProps) {
  const [mode, setMode] = useState<'SIMPLEX' | 'HALF' | 'FULL'>('FULL');
  const [tick, setTick] = useState(0);

  useEffect(() => setTick(step), [step]);
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setTick((t) => t + 1), 1100);
    return () => clearInterval(id);
  }, [isPlaying]);

  const phase = tick % 2;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 1.1.3] DATA FLOW DIRECTION SIMULATOR (TICK: {tick})
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {(['SIMPLEX', 'HALF', 'FULL'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 border ${
                mode === m ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              {m === 'SIMPLEX' ? '단방향 (Simplex)' : m === 'HALF' ? '반이중 (Half-Duplex)' : '전이중 (Full-Duplex)'}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 560 110" className="w-full h-auto border border-neutral-200 bg-[#FCFCFD]">
        <rect x="24" y="30" width="84" height="50" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
        <text x="66" y="59" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">Station A</text>

        <rect x="452" y="30" width="84" height="50" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
        <text x="494" y="59" textAnchor="middle" className="fill-neutral-900 text-xs font-mono font-bold">Station B</text>

        <line x1="108" y1="46" x2="452" y2="46" stroke="#A1A1AA" strokeWidth="1.5" />
        {mode === 'FULL' && (
          <line x1="108" y1="66" x2="452" y2="66" stroke="#A1A1AA" strokeWidth="1.5" />
        )}

        {(mode === 'SIMPLEX' || (mode === 'HALF' && phase === 0) || mode === 'FULL') && (
          <g style={{ transform: `translateX(${phase === 0 ? 30 : 250}px)`, transition: 'transform 0.55s ease' }}>
            <rect x="115" y="38" width="54" height="16" fill="#2563EB" />
            <text x="142" y="49" textAnchor="middle" className="fill-white text-[9px] font-mono">DATA A→B</text>
          </g>
        )}

        {((mode === 'HALF' && phase === 1) || mode === 'FULL') && (
          <g style={{ transform: `translateX(${phase === 0 ? 250 : 30}px)`, transition: 'transform 0.55s ease' }}>
            <rect x="115" y={mode === 'FULL' ? '58' : '38'} width="54" height="16" fill="#18181B" />
            <text x="142" y={mode === 'FULL' ? '69' : '49'} textAnchor="middle" className="fill-white text-[9px] font-mono">DATA B→A</text>
          </g>
        )}
      </svg>
    </div>
  );
}

export const s1_1: SectionModule = {
  id: '1.1',
  sectionNum: '1.1',
  title: '데이터 통신 (Data Communications)',
  lead: '데이터 통신은 전선이나 무선 전파와 같은 전송 매체를 통해 두 장치 간에 데이터를 교환하는 과정입니다. 하드웨어와 소프트웨어의 결합으로 이루어지며, 다음 4가지 기본 특성에 의해 성패가 좌우됩니다.',
  subsections: [
    {
      subNum: '1.1.1',
      title: '구성요소 (Components) 및 4대 기본 특성',
      paragraphs: [
        '데이터 통신 시스템이 효과적으로 동작하려면 전달성(Delivery: 정확한 목적지 장치 및 응용 프로그램으로 전달), 정확성(Accuracy: 전송 중 변형 없는 무오류 전달), 적시성(Timeliness: 실시간 오디오/비디오를 위한 지연 없는 전달), 파형 난조(Jitter: 패킷 도착 시간 간격의 불균일한 변동 최소화)라는 4대 특성이 보장되어야 합니다.',
      ],
      bullets: [
        { label: '메시지 (Message)', text: '통신의 대상이 되는 정보(텍스트, 숫자, 이미지, 오디오, 비디오).' },
        { label: '송신자 (Sender)', text: '데이터 메시지를 생성하여 전송 매체로 내보내는 장치(컴퓨터, 전화기, 비디오 카메라 등).' },
        { label: '수신자 (Receiver)', text: '전송 매체로부터 메시지를 받아들이는 장치.' },
        { label: '전송 매체 (Transmission Medium)', text: '메시지가 송신자에서 수신자까지 이동하는 물리적 경로(꼬임쌍선, 동축케이블, 광섬유, 라디오파).' },
        { label: '프로토콜 (Protocol)', text: '데이터 통신을 통제하는 규칙들의 집합. 구문(Syntax: 형식), 의미(Semantics: 뜻), 타이밍(Timing: 전송 시점과 속도)을 정의합니다.' },
      ],
    },
    {
      subNum: '1.1.2',
      title: '데이터 표현 (Data Representation)',
      paragraphs: [
        '정보는 다양한 형태로 존재하며, 네트워크를 통해 전송되기 위해 모두 0과 1의 비트 패턴으로 부호화됩니다.',
      ],
      table: {
        headers: ['표현 유형', '부호화 방식 및 특징', '대표 표준'],
        rows: [
          ['텍스트 (Text)', '비트 패턴(코드)의 연속으로 표현. 전 세계 모든 문자를 다루기 위해 32비트 체계 사용', 'Unicode / UTF-8, ASCII'],
          ['숫자 (Numbers)', 'ASCII 변환 없이 수학적 연산을 위해 직접 2진수로 변환하여 표현', 'IEEE 754 부동소수점, 정수'],
          ['이미지 (Images)', '화소(Pixel) 행렬로 분할 후 각 화소의 색상 값을 비트 패턴으로 할당', 'RGB (24-bit), JPEG, PNG'],
          ['오디오 (Audio)', '연속적인 아날로그 음파를 일정 주기로 표본화(Sampling) 및 양자화하여 디지털 변환', 'PCM, MP3, AAC'],
          ['비디오 (Video)', '연속적인 이미지 프레임들의 빠른 재생과 오디오 스트림의 결합', 'H.264 / MPEG-4'],
        ],
      },
    },
    {
      subNum: '1.1.3',
      title: '데이터 흐름 방향 (Data Flow)',
      paragraphs: [
        '두 장치 간의 통신은 신호가 이동하는 방향과 채널 점유 방식에 따라 단방향(Simplex), 반이중(Half-Duplex), 전이중(Full-Duplex)으로 구분됩니다.',
      ],
      bullets: [
        { label: '단방향 (Simplex)', text: '통신이 일방통행으로만 이루어집니다. 한 장치는 송신만, 다른 장치는 수신만 가능하며 채널의 전체 용량을 한 방향이 독점합니다(예: 키보드 → 모니터).' },
        { label: '반이중 (Half-Duplex)', text: '각 지국이 송신과 수신을 모두 할 수 있으나 동시에는 불가능합니다. 한 지국이 송신할 때 다른 지국은 수신만 해야 하므로 채널 전체 용량을 교대로 사용합니다(예: 무전기).' },
        { label: '전이중 (Full-Duplex)', text: '양쪽 지국이 동시에 송신과 수신을 수행합니다. 두 개의 물리적 전송 경로를 사용하거나 채널 용량을 두 방향으로 분할하여 공유합니다(예: 전화망, 현대 스위치 랜).' },
      ],
    },
  ],
  LabComponent: DataFlowLab,
};