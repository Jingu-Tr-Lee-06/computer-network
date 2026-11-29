'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function AccessNetworkSpeedLab() {
  const [fileMegabytes, setFileMegabytes] = useState(1); // 문제 P-7, P-9, P-12 기본값 1MB (1,000,000 Bytes)

  const totalBits = fileMegabytes * 1_000_000 * 8;
  // 교재 14장 표준 하향 전송 속도 비교
  const modem56kSec = totalBits / 56_000;
  const adslDownSec = totalBits / 8_000_000;    // 표준 ADSL 하향 최대 8 Mbps
  const cableDownSec = totalBits / 30_000_000;  // 표준 케이블 모뎀 하향 30 Mbps

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 14.1 / 14.2] ACCESS NETWORK DOWNLOAD TIME COMPARATOR (문제 P-7, P-9, P-12)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>파일 크기 (MB, 10⁶ Bytes):</span>
          <input
            type="number"
            min={1}
            max={1000}
            value={fileMegabytes}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setFileMegabytes(Math.max(1, Number(e.target.value)))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-24 select-text"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">1. 56K 전화선 모뎀 (56 kbps)</div>
          <div className="text-base font-bold text-neutral-900 mt-1">{modem56kSec.toFixed(2)} 초</div>
          <div className="text-[10px] text-neutral-500 mt-0.5">음성 대역폭(4 kHz) 제한</div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">2. ADSL 모뎀 (하향 8 Mbps)</div>
          <div className="text-base font-bold text-blue-950 mt-1">{adslDownSec.toFixed(3)} 초</div>
          <div className="text-[10px] text-neutral-600 mt-0.5">DMT 변조 (음성+상향+하향 대역 분리)</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400 font-bold">3. 케이블 모뎀 HFC (하향 30 Mbps)</div>
          <div className="text-base font-bold text-emerald-400 mt-1">{cableDownSec.toFixed(3)} 초</div>
          <div className="text-[10px] text-neutral-300 mt-0.5">광섬유+동축 트리(버스) 공유 구조</div>
        </div>
      </div>
    </div>
  );
}

export const s14_1: SectionModule = {
  id: '14.1',
  sectionNum: '14.1 ~ 14.2',
  title: '전화 네트워크(DSL) 및 케이블 네트워크(HFC)',
  lead: '가정과 소규모 사무실의 LAN을 ISP 백본으로 연결하는 두 가지 대표적인 유선 가입자 접근 망인 전화망(DSL)과 케이블 TV 망(HFC)의 구조와 토폴로지를 학습합니다.',
  subsections: [
    {
      subNum: '14.1.1 ~ 14.1.6',
      title: '전화 네트워크(로컬 루프 · LATA · SS7)와 DSL 기술(ADSL)',
      paragraphs: [
        '전화 네트워크는 가입자 집과 전화국(End Office)을 잇는 꼬임쌍선 구간인 로컬 루프(Local Loop), 트렁크(Trunk), 교환국(Switching Office)으로 구성되며, 지역 접속 전송 구역(LATA) 내부 서비스는 지역 전화사(LEC)가, LATA 간 장거리 서비스는 장거리 전화사(IXC)가 담당합니다. 통화 제어 신호는 데이터 채널과 분리된 공통 채널 신호방식(SS7)을 사용합니다.',
        '기존 56K 모뎀은 로컬 루프의 음성 필터(4 kHz) 제한에 묶여 있었으나, DSL(Digital Subscriber Line)은 전화국 스플리터(DSLAM)를 통해 로컬 루프의 전체 대역폭(약 1.1 MHz)을 음성 대역(0~4 kHz), 상향 데이터 대역, 하향 데이터 대역으로 나누어(DMT 변조) 전화 통화와 초고속 인터넷을 동시에 제공합니다. 가입자별로 전화국과 전용 로컬 루프를 맺으므로 물리적 접속형태는 성형(Star)입니다.',
      ],
    },
    {
      subNum: '14.2.1 ~ 14.2.3',
      title: '하이브리드 광섬유-동축(HFC) 케이블 네트워크',
      paragraphs: [
        '케이블 TV 네트워크는 지역 케이블 헤드엔드(RCH)에서 광섬유 노드(Fiber Node)까지는 광케이블로, 광섬유 노드에서 각 가정까지는 동축 케이블로 연결하는 HFC(Hybrid Fiber-Coaxial) 망으로 진화했습니다.',
        '가입자 측의 케이블 모뎀(CM)과 헤드엔드 측의 케이블 모뎀 전송 시스템(CMTS)이 동축 케이블 대역폭을 공유하여 통신하므로, 동일 노드에 연결된 가입자 수가 늘어날수록 속도가 저하되는 공유 트리/버스(Bus) 성격을 가집니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'P-6 / P-15',
      question: '한 지역에서 (a) DSL 모뎀을 사용할 때와 (b) 케이블 모뎀(HFC)을 사용할 때 각각 어떤 종류의 네트워크 토폴로지를 사용하는가?',
      solution: '(a) DSL은 각 가정이 전화국의 DSLAM과 전용 꼬임쌍선(로컬 루프)으로 일대일 연결되므로 성형(Star) 토폴로지입니다. (b) 케이블 모뎀은 광섬유 노드에서 뻗어 나온 하나의 동축 케이블을 이웃 가정들이 탭으로 공유하므로 버스/트리(Bus/Tree) 토폴로지입니다.',
    },
  ],
  LabComponent: AccessNetworkSpeedLab,
};