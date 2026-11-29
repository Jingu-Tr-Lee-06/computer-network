'use client';

import React, { useState, useEffect } from 'react';

interface Props {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
}

const LAYERS = [
  {
    id: 'APP',
    name: '5. Application Layer',
    pdu: 'Message (데이터)',
    addressing: 'Process / Domain',
  },
  {
    id: 'TRANS',
    name: '4. Transport Layer',
    pdu: 'Segment / User Datagram',
    addressing: 'Port Address (16-bit)',
  },
  {
    id: 'NET',
    name: '3. Network Layer',
    pdu: 'Datagram (Packet)',
    addressing: 'Logical IP Address (32-bit)',
  },
  {
    id: 'LINK',
    name: '2. Data Link Layer',
    pdu: 'Frame',
    addressing: 'Link / MAC Address (48-bit)',
  },
  {
    id: 'PHY',
    name: '1. Physical Layer',
    pdu: 'Bits (신호 파형)',
    addressing: 'Electromagnetic Signal',
  },
];

// 입력된 텍스트를 실시간 8비트 ASCII 이진수 문자열로 변환
function textToBinary(text: string): string {
  if (!text) return '00000000 (EMPTY)';
  return text
    .split('')
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

export default function Ch02EncapsulationSim({ step, setStep, isPlaying }: Props) {
  const [payloadText, setPayloadText] = useState('HELLO');

  const totalSteps = 10;
  const currentStep = step % totalSteps;

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % totalSteps);
    }, 1500);
    return () => clearInterval(id);
  }, [isPlaying, setStep]);

  const isSenderSide = currentStep <= 4;
  const isPhysicalTransit = currentStep === 5;
  const activeLayerIdx =
    currentStep <= 4 ? currentStep : currentStep === 5 ? 4 : 9 - currentStep;

  const activeLayer = LAYERS[activeLayerIdx];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        {/* 상단 타이틀 및 페이로드 입력 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 2.4 — TCP/IP Protocol Suite & Encapsulation
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              계층별 캡슐화(Encapsulation) 및 역캡슐화(Decapsulation) 추적기
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="payload-input" className="text-[11px] font-mono text-neutral-500">
              PAYLOAD:
            </label>
            <input
              id="payload-input"
              type="text"
              value={payloadText}
              maxLength={16}
              placeholder="메시지 입력..."
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setPayloadText(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50 text-neutral-900 w-36 select-text focus:outline-none focus:border-neutral-900 focus:bg-white"
            />
            <span className="px-2 py-1 text-xs font-mono border border-neutral-300 bg-neutral-50">
              STEP {currentStep + 1}/{totalSteps}
            </span>
          </div>
        </div>

        {/* 메인 다이어그램: 송신 호스트 <-> 논리적 연결 <-> 수신 호스트 */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-stretch">
          {/* 좌측: 송신자 스택 */}
          <div className="md:col-span-4 border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[11px] font-mono font-semibold text-neutral-800 mb-2.5 flex justify-between">
              <span>SENDER HOST (Encapsulation)</span>
              {isSenderSide && <span className="text-blue-600">▼ DOWN</span>}
            </div>
            <div className="space-y-1.5">
              {LAYERS.map((layer, idx) => {
                const isActive = isSenderSide && activeLayerIdx === idx;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setStep(idx)}
                    className={`p-2 border text-xs cursor-pointer transition-all ${
                      isActive
                        ? 'border-neutral-900 bg-neutral-900 text-white font-semibold'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{layer.name}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          isActive ? 'text-neutral-300' : 'text-neutral-400'
                        }`}
                      >
                        {layer.pdu.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 중앙: 동일 계층 논리적 연결(점선) */}
          <div className="md:col-span-3 flex flex-col justify-between py-2">
            <div className="space-y-4 my-auto">
              {LAYERS.map((layer, idx) => {
                const isPeerActive = activeLayerIdx === idx && !isPhysicalTransit;
                return (
                  <div key={layer.id} className="relative flex items-center justify-center h-6">
                    <div
                      className={`w-full border-t ${
                        isPeerActive
                          ? 'border-blue-600 border-dashed border-t-2'
                          : 'border-neutral-200 border-dashed'
                      }`}
                    />
                    <span
                      className={`absolute px-1.5 text-[9px] font-mono bg-white ${
                        isPeerActive ? 'text-blue-600 font-bold' : 'text-neutral-400'
                      }`}
                    >
                      {idx === 4 ? 'PHYSICAL LINK' : 'LOGICAL PEER'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 우측: 수신자 스택 */}
          <div className="md:col-span-4 border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[11px] font-mono font-semibold text-neutral-800 mb-2.5 flex justify-between">
              <span>RECEIVER HOST (Decapsulation)</span>
              {!isSenderSide && !isPhysicalTransit && <span className="text-emerald-600">▲ UP</span>}
            </div>
            <div className="space-y-1.5">
              {LAYERS.map((layer, idx) => {
                const isActive = !isSenderSide && !isPhysicalTransit && activeLayerIdx === idx;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setStep(9 - idx)}
                    className={`p-2 border text-xs cursor-pointer transition-all ${
                      isActive
                        ? 'border-neutral-900 bg-neutral-900 text-white font-semibold'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{layer.name}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          isActive ? 'text-neutral-300' : 'text-neutral-400'
                        }`}
                      >
                        {layer.pdu.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 하단: 현재 계층에서 조립/해제되는 헤더 블록 시각화 */}
        <div className="mt-5 pt-4 border-t border-neutral-200">
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 mb-2">
            <span>
              CURRENT PDU UNIT: <strong className="text-neutral-900">{activeLayer.pdu}</strong>
            </span>
            <span>ADDRESSING: {activeLayer.addressing}</span>
          </div>

          {activeLayerIdx === 4 ? (
            <div className="p-3 bg-neutral-900 text-emerald-400 font-mono text-xs tracking-wider overflow-x-auto">
              {textToBinary(payloadText)}
            </div>
          ) : (
            <div className="flex flex-wrap items-stretch border border-neutral-300 font-mono text-xs overflow-hidden">
              {activeLayerIdx >= 3 && (
                <div className="px-3 py-2 bg-amber-50 border-r border-amber-300 text-amber-900 font-semibold">
                  H2 (MAC)
                </div>
              )}
              {activeLayerIdx >= 2 && (
                <div className="px-3 py-2 bg-emerald-50 border-r border-emerald-300 text-emerald-900 font-semibold">
                  H3 (IP)
                </div>
              )}
              {activeLayerIdx >= 1 && (
                <div className="px-3 py-2 bg-blue-50 border-r border-blue-300 text-blue-900 font-semibold">
                  H4 (TCP Port)
                </div>
              )}
              <div className="flex-1 px-4 py-2 bg-white text-neutral-900 font-bold text-center">
                DATA: &quot;{payloadText}&quot;
              </div>
              {activeLayerIdx >= 3 && (
                <div className="px-3 py-2 bg-amber-50 border-l border-amber-300 text-amber-900 font-semibold">
                  T2 (CRC-32)
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}