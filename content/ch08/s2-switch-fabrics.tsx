'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SwitchFabricCalcLab() {
  const [inputsN, setInputsN] = useState(1000);

  // 단일 크로스바 교차점 수: N^2
  const singleCrosspoints = inputsN * inputsN;

  // 클로스(Clos) 3단계 무차단 교환기 최소 교차점 근사: N = 1000일 때 n = sqrt(N/2) ≈ 22, k = 2n - 1
  const nStage = Math.max(2, Math.round(Math.sqrt(inputsN / 2)));
  const numFirstLast = Math.ceil(inputsN / nStage);
  const kMiddle = 2 * nStage - 1;
  const closCrosspoints = 2 * numFirstLast * (nStage * kMiddle) + kMiddle * (numFirstLast * numFirstLast);

  // 문제 P-8: N=100, 1단계 10개(10x4), 2단계 4개(10x10), 3단계 10개(4x10)
  const p8Crosspoints = 10 * (10 * 4) + 4 * (10 * 10) + 10 * (4 * 10); // 400 + 400 + 400 = 1200
  const p8Concurrent = 10 * 4; // 중간 단계 4개 × 10 = 40개 동시 연결 (차단 요소 40/100 = 40%)

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 8.4] CROSSBAR vs. CLOS MULTISTAGE SWITCH CROSSPOINT CALCULATOR (문제 P-7 / P-8 모델)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500">PORTS (N):</span>
          {[100, 500, 1000].map((val) => (
            <button
              key={val}
              onClick={() => setInputsN(val)}
              className={`px-2.5 py-1 border ${
                inputsN === val ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              N = {val}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">1. 단일 크로스바 교환기 (N × N)</div>
          <div className="text-base font-bold text-neutral-900 mt-1">
            {singleCrosspoints.toLocaleString()} 교차점 (Crosspoints)
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">동시 최대 연결 수 = {inputsN}개 (무차단)</div>
        </div>

        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">2. 클로스(Clos) 3단계 무차단 교환기</div>
          <div className="text-base font-bold text-blue-950 mt-1">
            약 {closCrosspoints.toLocaleString()} 교차점
          </div>
          <div className="text-[10px] text-neutral-600 mt-0.5">
            교차점 약 {((1 - closCrosspoints / singleCrosspoints) * 100).toFixed(1)}% 절감 (n={nStage}, k=2n-1={kMiddle})
          </div>
        </div>
      </div>

      <div className="p-3 bg-neutral-50 border border-neutral-200 font-mono text-xs">
        <div className="font-bold text-neutral-900 mb-1">교재 심화문제 P-8 검증 (N=100, 1·3단계 10개, 중간 4개 크로스바):</div>
        <div className="text-neutral-700">
          • 전체 교차점 수 = (10×40) + (4×100) + (10×40) = <strong>{p8Crosspoints}개</strong> (단일 100×100의 10,000개 대비 대폭 감소)<br />
          • 가능한 동시 연결 수 = <strong>{p8Concurrent}개</strong> → 차단 요소(Blocking Factor) = 40 / 100 = <strong>40%</strong>
        </div>
      </div>
    </div>
  );
}

export const s8_2: SectionModule = {
  id: '8.2',
  sectionNum: '8.4',
  title: '교환기의 구조 (공간분할 · 시분할 TSI · 다단계 TST 교환기)',
  lead: '회선 교환과 패킷 교환을 실제로 구현하는 하드웨어 교환 회로(Switching Fabric)의 내부 구조와 교차점(Crosspoint) 최적화 원리를 학습합니다.',
  subsections: [
    {
      subNum: '8.4.1',
      title: '공간분할 교환기 (Space-Division Switch)와 클로스(Clos) 기준',
      paragraphs: [
        '공간분할 교환기에서는 입력과 출력 사이의 경로가 공간적으로 분리되어 있습니다. 가장 기본적인 형태인 n × k 크로스바(Crossbar) 교환기는 n개의 입력선과 k개의 출력선이 교차하는 지점마다 전자 스위치(교차점, Crosspoint)를 배치하므로 총 n × k개의 교차점이 필요합니다.',
        '포트 수 N이 커지면 N²에 비례해 교차점 수가 폭발적으로 늘어나고 하드웨어 결함에 취약해지므로, 여러 단계의 작은 크로스바를 직렬 연결한 다단계 교환기(Multistage Switch)를 사용합니다. 클로스(Clos) 기준에 따라 1단계 블록의 입력 수를 n = √(N/2), 중간 단계 크로스바 개수를 k = 2n - 1로 설계하면 차단(Blocking)이 전혀 없는 최소 교차점 교환기를 만들 수 있습니다.',
      ],
      formula: '단일 크로스바 교차점 = N²   |   클로스 무차단 조건: n = √(N / 2), 중간 크로스바 수 k = 2n - 1',
    },
    {
      subNum: '8.4.2',
      title: '시분할 교환기 (Time-Division Switch)와 TSI (시간슬롯 교환기)',
      paragraphs: [
        '시분할 교환기는 TDM 방식을 사용하여 입력 프레임의 타임슬롯 순서를 재배치함으로써 출력을 전환합니다. 핵심 부품인 시간슬롯 교환기(TSI: Time-Slot Interchange)는 각 입력 슬롯의 데이터를 제어 장치의 지시에 따라 메모리에 순서대로 저장한 뒤, 출력 목적지에 맞는 순서로 메모리에서 읽어 내보냅니다.',
        '현대 대용량 교환기는 공간분할과 시분할의 장점을 결합한 3단계 시간-공간-시간(TST: Time-Space-Time) 교환기를 주로 사용합니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'P-7',
      question: '1,000개의 입력과 출력을 갖는 공간 분할 교환기가 필요하다. (a) 1개의 크로스바를 사용하는 경우와 (b) 클로스 기준에 기반하는 다단계 교환기를 사용하는 경우 필요한 전체 교차점의 개수는 각각 얼마인가?',
      solution: '(a) 단일 크로스바: 1,000 × 1,000 = 1,000,000개(100만 개)의 교차점이 필요합니다. (b) 클로스 기준: n = √(1000/2) ≈ 22.36 → 22 또는 25 선택(N=1000을 나누어떨어지게 n=25 선택 시 1·3단계는 각 40개의 크로스바, 중간 단계 k = 2(25)-1 = 49개의 40×40 크로스바 사용). 총 교차점 = 2 × 40 × (25 × 49) + 49 × (40 × 40) = 98,000 + 78,400 = 176,400개로 82% 이상 절감됩니다.',
    },
    {
      code: 'P-13',
      question: 'n개의 입력과 k개의 출력을 갖는 n × k 크로스바에서 (a) n > k라면 이 교환기를 무엇으로 생각할 수 있으며, (b) n < k라면 무엇으로 생각할 수 있는가?',
      solution: '(a) n > k이면 다수의 입력 회선을 더 적은 수의 출력 회선으로 집선하는 다중화기(Multiplexer / Concentrator)로 동작합니다. (b) n < k이면 적은 입력을 다수의 출력으로 분배하는 다중화 복구기(Demultiplexer / Expander)로 동작합니다.',
    },
  ],
  LabComponent: SwitchFabricCalcLab,
};