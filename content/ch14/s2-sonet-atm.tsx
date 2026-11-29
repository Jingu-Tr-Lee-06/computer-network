'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SonetAtmCalcLab() {
  const [stsLevel, setStsLevel] = useState<1 | 3 | 9 | 12>(3);

  // STS-1 기본: 총 51.840 Mbps, 오버헤드(TOH+POH) 제외 순수 사용자 데이터율(SPE) = 49.536 Mbps
  const totalMbps = (51.84 * stsLevel).toFixed(3);
  const userMbps = (49.536 * stsLevel).toFixed(3);

  // 문제 P-17: AAL5 패킷 분할 셀 수 계산 (페이로드 48B, AAL5 트레일러 8B)
  const [ipPacketBytes, setIpPacketBytes] = useState(1500);
  const totalAal5Bytes = ipPacketBytes + 8; // 8바이트 AAL5 트레일러 추가
  const atmCells = Math.ceil(totalAal5Bytes / 48);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-5">
      {/* 1. SONET STS-n 데이터율 계산기 (문제 P-3) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 14.3] SONET STS-n DATA RATE CALCULATOR (8,000 frames/s × 810n Bytes)
          </span>
          <div className="flex gap-1 font-mono text-xs">
            {([1, 3, 9, 12] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setStsLevel(lvl)}
                className={`px-2.5 py-1 border ${
                  stsLevel === lvl ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
                }`}
              >
                STS-{lvl} (OC-{lvl})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400">전체 전송률 (Line Rate)</div>
            <div className="text-sm font-bold text-neutral-900 mt-0.5">{totalMbps} Mbps</div>
          </div>
          <div className="border border-blue-200 bg-blue-50/40 p-3">
            <div className="text-[10px] text-blue-700 font-bold">사용자 데이터율 (SPE Payload)</div>
            <div className="text-sm font-bold text-blue-950 mt-0.5">{userMbps} Mbps</div>
          </div>
        </div>
      </div>

      {/* 2. ATM AAL5 셀 분할 계산기 (문제 P-17) */}
      <div className="pt-3 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs">
          <span className="font-bold text-neutral-900">[LAB 14.4] ATM AAL5 53-BYTE CELL SEGMENTATION</span>
          <div className="flex items-center gap-2">
            <span>상위 IP 패킷 크기 (B):</span>
            <input
              type="number"
              min={1}
              max={65535}
              value={ipPacketBytes}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setIpPacketBytes(Math.max(1, Number(e.target.value)))}
              className="px-2 py-0.5 border border-neutral-300 bg-neutral-50 w-24 select-text"
            />
          </div>
        </div>
        <div className="p-2.5 bg-neutral-900 text-white font-mono text-xs flex justify-between">
          <span>패킷({ipPacketBytes}B) + AAL5 트레일러(8B) = {totalAal5Bytes} Bytes</span>
          <span className="text-emerald-400 font-bold">필요한 53B ATM 셀 수 = {atmCells} cells</span>
        </div>
      </div>
    </div>
  );
}

export const s14_2: SectionModule = {
  id: '14.2',
  sectionNum: '14.3 ~ 14.4',
  title: 'SONET 광역 광통신망 및 ATM 셀 중계 네트워크',
  lead: '초고속 광섬유 백본을 위한 동기식 광통신망(SONET/SDH)의 4계층 구조·프레임 다중화, 그리고 고정 길이 53바이트 셀을 사용하는 비동기 전송 모드(ATM)를 학습합니다.',
  subsections: [
    {
      subNum: '14.3.1 ~ 14.3.5',
      title: 'SONET 계층 구조(광자·구간·선·경로) 및 STS-1 프레임(810 바이트)',
      paragraphs: [
        'SONET은 단일 마스터 클록으로 전체 망을 동기화하며, 장치는 STS 다중화기/역다중화기, 재생기(Regenerator), 추가/삭제 다중화기(ADM), 단말기로 구성됩니다. 계층은 하위부터 광자층(Photonic) → 구간층(Section: 재생기 간) → 선층(Line: 다중화기/ADM 간) → 경로층(Path: 종단간)의 4단계로 이루어집니다.',
        '기본 STS-1 프레임은 9행 × 90열 = 810바이트이며 초당 정확히 8,000프레임(125 μs당 1프레임)이 전송되어 51.840 Mbps 속도를 냅니다. 이 중 3열(27B)은 구간/선 오버헤드(TOH), 1열(9B)은 경로 오버헤드(POH)이므로 순수 사용자 데이터율(SPE)은 9 × 86 × 8 × 8,000 = 49.536 Mbps입니다. 바이트 끼워넣기(Byte Interleaving)를 통해 N개의 STS-1 신호를 STS-N으로 다중화합니다.',
      ],
      formula: 'STS-1 전체 전송률 = 810 B × 8 bits × 8,000 frames/s = 51.840 Mbps   |   순수 사용자 데이터율 = 49.536 Mbps',
    },
    {
      subNum: '14.4.1 ~ 14.4.3',
      title: 'ATM (Asynchronous Transfer Mode): 53바이트 고정 셀과 계층 구조',
      paragraphs: [
        'ATM은 가변 길이 프레임에서 발생하는 버퍼 대기 지연을 없애기 위해 헤더 5바이트 + 페이로드 48바이트 = 총 53바이트의 고정 크기 셀(Cell)을 사용하는 가상 회선(Virtual-Circuit) 기반 셀 중계 망입니다.',
        '계층 구조는 물리층, ATM층(셀 헤더 추가 및 VPI/VCI 기반 라우팅), 그리고 상위 계층 데이터를 48바이트 페이로드로 분할·재조립(SAR)하는 ATM 적응층(AAL: AAL1, AAL2, AAL3/4, AAL5)으로 구성됩니다. 연결 식별자는 전송 경로(TP) > 가상 경로(VP, VPI) > 가상 회선(VC, VCI)의 3단계 계층을 이룹니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'P-3',
      question: 'STS-3, STS-9 그리고 STS-12의 사용자 데이터율(SPE)은 각각 무엇인가?',
      solution: 'STS-1의 사용자 데이터율이 49.536 Mbps이므로, STS-3 = 3 × 49.536 = 148.608 Mbps, STS-9 = 9 × 49.536 = 445.824 Mbps, STS-12 = 12 × 49.536 = 594.432 Mbps입니다.',
    },
    {
      code: 'P-17',
      question: 'AAL5층에서 입력 패킷으로부터 얻는 ATM 셀의 최소 수와 최대 수는 각각 몇 개인가?',
      solution: 'AAL5 트레일러가 8바이트이므로 입력 패킷 크기가 1~40바이트일 때 총 9~48바이트가 되어 최소 1개의 셀(48바이트)이 생성됩니다. AAL5의 최대 패킷 길이는 65,535바이트이므로 트레일러 8바이트를 더한 65,543 / 48 = 1365.47 → 최대 1,366개의 셀이 생성됩니다.',
    },
  ],
  LabComponent: SonetAtmCalcLab,
};