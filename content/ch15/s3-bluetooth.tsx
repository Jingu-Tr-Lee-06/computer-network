'use client';

import React, { useEffect } from 'react';
import { SectionModule, TopicLabProps } from '../types';

function BluetoothTddLab({ step, setStep, isPlaying }: TopicLabProps) {
  const slots = [
    { slot: 0, freq: 'f0 (2402 MHz)', dir: 'Primary → Secondary 1', note: '짝수 슬롯(625μs): 주국(Primary)이 주파수 f0으로 종속국 1에게 폴링/데이터 송신' },
    { slot: 1, freq: 'f1 (2441 MHz)', dir: 'Secondary 1 → Primary', note: '홀수 슬롯(625μs): 주파수 f1으로 도약 후 직전에 호출된 종속국 1만 응답' },
    { slot: 2, freq: 'f2 (2415 MHz)', dir: 'Primary → Secondary 2', note: '짝수 슬롯(625μs): 주파수 f2로 도약 후 주국이 종속국 2에게 데이터 송신' },
    { slot: 3, freq: 'f3 (2476 MHz)', dir: 'Secondary 2 → Primary', note: '홀수 슬롯(625μs): 주파수 f3으로 도약 후 종속국 2가 주국에게 응답 송신' },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setStep((s) => (s + 1) % slots.length), 1500);
    return () => clearInterval(id);
  }, [isPlaying, setStep, slots.length]);

  const idx = step % slots.length;
  const cur = slots[idx];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 15.3] BLUETOOTH PICO-NET TDD & FHSS HOPPING (1 SLOT = 625 μs)
        </span>
        <div className="flex gap-1 font-mono text-xs">
          {slots.map((s) => (
            <button
              key={s.slot}
              onClick={() => setStep(s.slot)}
              className={`px-2.5 py-1 border ${
                idx === s.slot ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              Slot {s.slot}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400">ACTIVE TIME SLOT</div>
          <div className="text-sm font-bold text-neutral-900 mt-0.5">
            Slot {cur.slot} ({cur.slot % 2 === 0 ? 'Even: Primary Tx' : 'Odd: Secondary Tx'})
          </div>
        </div>
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">HOPPING CARRIER FREQUENCY</div>
          <div className="text-sm font-bold text-blue-950 mt-0.5">{cur.freq}</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400">COMMUNICATION DIRECTION</div>
          <div className="text-sm font-bold text-emerald-400 mt-0.5">{cur.dir}</div>
        </div>
      </div>

      <p className="text-xs text-neutral-700">{cur.note}</p>
    </div>
  );
}

export const s15_3: SectionModule = {
  id: '15.3',
  sectionNum: '15.3',
  title: '블루투스 (Bluetooth: 피코넷 · 스캐터넷 · 기저대역 및 L2CAP)',
  lead: '블루투스는 개인 영역 네트워크(WPAN)를 위한 단거리 무선 LAN 기술로, 2.4 GHz ISM 대역에서 초당 1,600회 주파수 도약(FHSS)과 시분할 이중(TDD) 방식을 사용합니다.',
  subsections: [
    {
      subNum: '15.3.1 ~ 15.3.2',
      title: '블루투스 아키텍처: 피코넷(Piconet)과 스캐터넷(Scatternet)',
      paragraphs: [
        '블루투스 네트워크의 기본 단위는 피코넷(Piconet)으로, 최대 8개의 활성(Active) 지국으로 구성됩니다. 이 중 1개는 주국(Primary)이고 나머지 최대 7개는 종속국(Secondary)입니다(추가 종속국들은 대기 Parked 상태로 연결 유지 가능).',
        '피코넷들이 서로 결합된 구조를 스캐터넷(Scatternet)이라 부르며, 한 피코넷의 종속국이 다른 피코넷의 주국 역할을 겸하면서 브리지처럼 패킷을 중계할 수 있습니다(단, 한 지국이 두 피코넷의 주국을 동시에 맡을 수는 없습니다).',
      ],
    },
    {
      subNum: '15.3.3 ~ 15.3.5',
      title: '라디오층, 기저대역층(SCO vs. ACL 링크) 및 L2CAP',
      paragraphs: [
        '라디오층은 2.4 GHz 대역에서 1 MHz 간격의 79개 채널을 625 μs(1/1600초)마다 바꾸는 FHSS 방식을 사용합니다. 기저대역층(Baseband)은 TDMA 기반의 TDD(짝수 슬롯은 주국 송신, 홀수 슬롯은 선택된 종속국 송신)로 동작하며 두 가지 링크를 제공합니다.',
      ],
      bullets: [
        { label: 'SCO (동기식 연결 지향 링크)', text: '지연 회피가 최우선인 실시간 음성 오디오용 링크. 예약된 고정 슬롯에 전송하며 손상된 패킷도 재전송하지 않습니다.' },
        { label: 'ACL (비동기식 비연결 링크)', text: '데이터 무결성이 중요한 일반 패킷 데이터용 링크. 폴링 기반의 비동기 슬롯을 사용하며 손상 시 재전송을 수행합니다.' },
        { label: 'L2CAP (논리적 연결 제어 및 적응 프로토콜)', text: '상위 계층 패킷을 분할·재조립(SAR)하고 다중화 및 QoS 협상을 담당합니다.' },
      ],
    },
  ],
  LabComponent: BluetoothTddLab,
};