'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function CellularReuseLab() {
  const [iVal, setIVal] = useState(1);
  const [jVal, setJVal] = useState(2);

  // 클러스터 크기 공식: N = i^2 + i*j + j^2
  const clusterN = iVal * iVal + iVal * jVal + jVal * jVal;
  const reuseFactor = Math.sqrt(3 * clusterN).toFixed(2);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 16.2] CELLULAR FREQUENCY REUSE CLUSTER CALCULATOR (N = i² + ij + j²)
        </span>
        <div className="flex items-center gap-3 font-mono text-xs">
          <label className="flex items-center gap-1">
            <span>i:</span>
            <select
              value={iVal}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setIVal(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50"
            >
              {[1, 2, 3].map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1">
            <span>j:</span>
            <select
              value={jVal}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setJVal(Number(e.target.value))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50"
            >
              {[0, 1, 2, 3].map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">클러스터 크기 (N)</div>
          <div className="text-base font-bold text-neutral-900 mt-0.5">N = {clusterN} cells</div>
          <div className="text-[10px] text-neutral-500 mt-0.5">표준값: N = 3, 4, 7, 12...</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">동일 채널 거리 비 (D / R = √3N)</div>
          <div className="text-base font-bold text-blue-950 mt-0.5">{reuseFactor}</div>
          <div className="text-[10px] text-neutral-600 mt-0.5">D: 동일 채널 셀 중심간 거리, R: 셀 반경</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400">주파수 재사용률</div>
          <div className="text-base font-bold text-emerald-400 mt-0.5">1 / {clusterN} ({(100 / clusterN).toFixed(1)}%)</div>
          <div className="text-[10px] text-neutral-300 mt-0.5">전체 할당 대역의 1/N을 각 셀이 사용</div>
        </div>
      </div>
    </div>
  );
}

export const s16_1: SectionModule = {
  id: '16.1',
  sectionNum: '16.1 ~ 16.2',
  title: 'WiMAX (IEEE 802.16) 및 셀 방식 전화망 (주파수 재사용 · 1G~4G)',
  lead: '광역 무선 접속망(WMAN) 표준인 WiMAX와, 제한된 무선 주파수 스펙트럼을 육각형 셀 분할 및 주파수 재사용으로 극대화한 셀룰러 이동통신 시스템을 학습합니다.',
  subsections: [
    {
      subNum: '16.1',
      title: 'WiMAX (IEEE 802.16): 고정형 및 이동형 무선 MAN',
      paragraphs: [
        'WiMAX(Worldwide Interoperability for Microwave Access)는 도시 규모의 광대역 무선 접속을 제공하는 IEEE 802.16 표준으로, 기지국(BS)과 가입자국(SS) 간 고정 가시선 서비스(10~66 GHz) 및 비가시선 이동 서비스(2~11 GHz, Mobile WiMAX)를 지원합니다. MAC 부계층은 연결 지향적(Connection-Oriented)이며 16비트 연결 식별자(CID)를 사용해 엄격한 QoS를 보장합니다.',
      ],
    },
    {
      subNum: '16.2.1 ~ 16.2.3',
      title: '셀룰러 주파수 재사용 원리 · 핸드오프 및 1G~4G 세대별 진화',
      paragraphs: [
        '서비스 지역을 육각형 셀(Cell)로 나누고 각 셀의 중앙 기지국(BS)이 이동 교환국(MSC)에 연결됩니다. 인접 셀에는 서로 다른 주파수 대역을 할당하되, 일정 거리 이상 떨어진 다른 클러스터(Cluster)의 셀에서는 동일한 주파수 채널을 재사용합니다. 단말이 한 셀에서 인접 셀로 이동할 때 통화가 끊기지 않도록 채널을 전환하는 과정을 핸드오프(Handoff: Hard Handoff vs. Soft Handoff)라 합니다.',
      ],
      table: {
        headers: ['세대 (Generation)', '핵심 다중 접근 기술', '대표 표준 및 특징'],
        rows: [
          ['1세대 (1G)', 'FDMA (아날로그 음성 전용)', 'AMPS (북미), TACS (유럽). 주파수 변조(FM) 기반 아날로그 셀룰러'],
          ['2세대 (2G)', 'TDMA / CDMA (디지털 음성+문자)', 'GSM (TDMA 기반 유럽/세계 표준), IS-95 (CDMA 기반 북미/한국 표준)'],
          ['3세대 (3G)', 'W-CDMA / CDMA2000 (광대역 멀티미디어)', 'IMT-2000 표준, 음성 및 고속 패킷 데이터 동시 지원'],
          ['4세대 (4G)', 'OFDMA + MIMO (All-IP 초고속 패킷망)', 'LTE / LTE-Advanced. 회선 교환을 폐기하고 완전한 IP 기반 패킷 교환으로 통합'],
        ],
      },
      formula: '육각형 셀 클러스터 크기: N = i² + i·j + j² (i, j는 음이 아닌 정수)   |   재사용 비: D / R = √(3N)',
    },
  ],
  LabComponent: CellularReuseLab,
};