'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function CsmaCaIfsLab() {
  const [channelBusy, setChannelBusy] = useState(true);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 12.1.4] CSMA/CA TIMING SEQUENCE (DIFS · CONTENTION WINDOW · SIFS · NAV)
        </span>
        <button
          onClick={() => setChannelBusy((b) => !b)}
          className="px-2.5 py-1 text-xs font-mono border border-neutral-900 bg-neutral-900 text-white"
        >
          {channelBusy ? '시나리오: 채널 사용 중(Busy) 감지' : '시나리오: 채널 유휴(Idle) 감지'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1 font-mono text-xs text-center">
        {channelBusy && (
          <div className="px-3 py-2 bg-neutral-200 text-neutral-700 border border-neutral-400">
            타 지국 전송 중<br /><span className="text-[10px]">(지속 감지)</span>
          </div>
        )}
        <div className="px-3 py-2 bg-amber-50 text-amber-900 border border-amber-400 font-bold">
          DIFS 대기<br /><span className="text-[10px] font-normal">(분산 IFS)</span>
        </div>
        <div className="px-3 py-2 bg-blue-50 text-blue-900 border border-blue-400 font-bold">
          Contention Window<br /><span className="text-[10px] font-normal">(임의 슬롯 백오프)</span>
        </div>
        <div className="px-3 py-2 bg-neutral-900 text-white font-bold">
          DATA 전송<br /><span className="text-[10px] font-normal text-neutral-300">(주변 노드 NAV 설정)</span>
        </div>
        <div className="px-2.5 py-2 bg-emerald-50 text-emerald-900 border border-emerald-400">
          SIFS<br /><span className="text-[10px]">(최단 간격)</span>
        </div>
        <div className="px-3 py-2 bg-blue-600 text-white font-bold">
          ACK 수신<br /><span className="text-[10px] font-normal">(무선 신뢰성 보장)</span>
        </div>
      </div>

      <p className="text-xs text-neutral-600">
        우선순위가 가장 높은 제어 프레임(ACK, CTS)은 가장 짧은 <strong>SIFS</strong>만 기다리고 즉시 전송되며, 일반 데이터 프레임은 더 긴 <strong>DIFS</strong>와 경쟁 윈도우(Contention Window)를 기다려 충돌을 회피합니다.
      </p>
    </div>
  );
}

export const s12_3: SectionModule = {
  id: '12.3',
  sectionNum: '12.1.4',
  title: 'CSMA/CA (반송파 감지 다중 접근 / 충돌 회피) 메커니즘',
  lead: '무선 네트워크에서는 신호 감쇠와 숨겨진 터미널 문제 때문에 송신 중 충돌 검출(CD)이 불가능합니다. 따라서 CSMA/CA는 세 가지 핵심 전략을 결합해 충돌 자체를 사전에 회피합니다.',
  subsections: [
    {
      subNum: '12.1.4',
      title: 'CSMA/CA의 3대 충돌 회피 전략 (IFS · 경쟁 윈도우 · ACK/NAV)',
      paragraphs: [
        'CSMA/CA는 채널이 유휴 상태로 감지되더라도 즉시 전송하지 않고 프레임 간 공간(IFS: Interframe Space)만큼 더 기다린 후 임의의 백오프 슬롯을 선택해 전송합니다.',
      ],
      bullets: [
        { label: '1. 프레임 간 공간 (IFS)', text: '채널이 유휴해진 뒤에도 우선순위에 따라 대기 시간을 차등 부여합니다. SIFS(가장 짧음: ACK, CTS 등 제어 프레임용) < PIFS(폴링용) < DIFS(일반 비동기 데이터용).' },
        { label: '2. 경쟁 윈도우 (Contention Window)', text: 'DIFS 대기 후 시간을 슬롯으로 나누어 [0, 2^k - 1] 범위에서 임의의 슬롯 수만큼 타이머를 카운트다운합니다. 중간에 다른 지국이 먼저 전송을 시작하면 타이머를 일시 정지(Freeze)했다가 다음 DIFS 이후 남은 슬롯부터 재개합니다.' },
        { label: '3. 확인응답(ACK) 및 NAV 타이머', text: '무선 링크는 충돌 검출이 안 되므로 수신측의 명시적 ACK가 필수입니다. 또한 RTS/CTS 및 데이터 프레임의 지속 시간(Duration) 필드를 읽은 주변 지국들은 NAV(Network Allocation Vector) 타이머를 설정해 해당 시간 동안 채널 접근을 스스로 유보합니다.' },
      ],
    },
  ],
  LabComponent: CsmaCaIfsLab,
};