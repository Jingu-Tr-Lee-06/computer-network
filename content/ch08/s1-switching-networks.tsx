'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function SwitchingComparisonLab() {
  const [packets, setPackets] = useState(3);
  const [datagramOrderMode, setDatagramOrderMode] = useState<'IN_ORDER' | 'OUT_OF_ORDER'>('OUT_OF_ORDER');

  const circuitTotal = 2 + packets + 1; // Setup(2T) + Data(packets*T) + Teardown(1T)
  const packetTotal = packets + 2;      // Pipelining over 3 links

  // 표 8.2 (문제 P-14) 데이터그램 도착 순서 시뮬레이션
  const p14Rows = [
    { id: 1, km: 3200, switches: '1, 3, 5', swDelay: 3 + 20 + 20 },
    { id: 2, km: 11700, switches: '1, 2, 5', swDelay: 3 + 10 + 20 },
    { id: 3, km: 12200, switches: '1, 2, 3, 5', swDelay: 3 + 10 + 20 + 20 },
    { id: 4, km: 10200, switches: '1, 4, 5', swDelay: 3 + 7 + 20 },
    { id: 5, km: 10700, switches: '1, 4, 3, 5', swDelay: 3 + 7 + 20 + 20 },
  ].map((r) => {
    const propMs = (r.km * 1000) / 2e8 * 1000;
    const totalMs = propMs + r.swDelay;
    return { ...r, propMs, totalMs };
  });

  const sortedArrival = [...p14Rows].sort((a, b) => a.totalMs - b.totalMs);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. 회선 교환 vs 패킷 교환 지연 비교 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 8.2 / 8.3] CIRCUIT SWITCHING vs. PACKET SWITCHING DELAY
          </span>
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="text-neutral-500">PACKETS:</span>
            {[2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setPackets(n)}
                className={`w-6 h-6 border ${
                  packets === n ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-neutral-200 bg-[#FCFCFD] p-3">
            <div className="flex justify-between mb-2">
              <span className="font-bold">CIRCUIT-SWITCHED (물리층)</span>
              <span className="px-1.5 bg-neutral-200">Total = {circuitTotal}T</span>
            </div>
            <p className="font-sans text-[11px] text-neutral-600">
              연결 설정(2T) + 전용 채널 연속 전송({packets}T) + 연결 해제(1T). 전송 단계에서는 주소가 불필요합니다.
            </p>
          </div>

          <div className="border border-blue-200 bg-blue-50/40 p-3">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-blue-950">DATAGRAM PACKET-SWITCHED (네트워크층)</span>
              <span className="px-1.5 bg-blue-600 text-white">Total = {packetTotal}T</span>
            </div>
            <p className="font-sans text-[11px] text-neutral-700">
              설정/해제 지연 없이 Store-and-Forward 파이프라이닝으로 전송({packets}T + 2T). 각 패킷 헤더에 종단간 목적지 주소가 포함됩니다.
            </p>
          </div>
        </div>
      </div>

      {/* 2. 데이터그램 비순서 도착 시뮬레이션 (교재 심화문제 P-14 / 표 8.2) */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 8.3.1] DATAGRAM OUT-OF-ORDER ARRIVAL (교재 표 8.2 / 문제 P-14 실시간 풀이)
          </span>
          <button
            onClick={() => setDatagramOrderMode((m) => (m === 'IN_ORDER' ? 'OUT_OF_ORDER' : 'IN_ORDER'))}
            className="px-2.5 py-1 text-[11px] font-mono border border-neutral-900 bg-neutral-900 text-white"
          >
            {datagramOrderMode === 'OUT_OF_ORDER' ? '도착 시간순 정렬 보기' : '송신 번호순(1~5) 보기'}
          </button>
        </div>

        <div className="overflow-x-auto border border-neutral-200">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] text-neutral-500">
                <th className="py-1.5 px-3">DATAGRAM #</th>
                <th className="py-1.5 px-3">PATH LENGTH</th>
                <th className="py-1.5 px-3">VISITED SWITCHES</th>
                <th className="py-1.5 px-3">PROP + SWITCH DELAY</th>
                <th className="py-1.5 px-3">TOTAL DELAY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {(datagramOrderMode === 'OUT_OF_ORDER' ? sortedArrival : p14Rows).map((r, idx) => (
                <tr key={r.id} className={datagramOrderMode === 'OUT_OF_ORDER' && idx === 0 ? 'bg-blue-50/70 font-bold' : ''}>
                  <td className="py-1.5 px-3">Datagram #{r.id}</td>
                  <td className="py-1.5 px-3">{r.km.toLocaleString()} km</td>
                  <td className="py-1.5 px-3">{r.switches}</td>
                  <td className="py-1.5 px-3">{r.propMs}ms + {r.swDelay}ms</td>
                  <td className="py-1.5 px-3 text-blue-600 font-bold">{r.totalMs} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export const s8_1: SectionModule = {
  id: '8.1',
  sectionNum: '8.1 ~ 8.3',
  title: '교환 망의 분류: 회선 교환 · 데이터그램 · 가상 회선 망',
  lead: '대규모 네트워크에서 모든 장치를 그물형이나 단일 성형으로 연결하는 것은 비경제적이므로, 상호 연결된 교환기(Switch)들의 집합인 교환 망(Switched Network)을 사용합니다.',
  subsections: [
    {
      subNum: '8.1.2',
      title: 'TCP/IP 계층별 교환 방식의 위치',
      paragraphs: [
        '교환은 TCP/IP 모델의 여러 계층에서 서로 다른 형태로 일어납니다.',
      ],
      bullets: [
        { label: '물리층 (회선 교환만 존재)', text: '신호들을 하나의 물리적 경로(FDM 대역 또는 TDM 슬롯)에서 다른 경로로 직접 연결하며 패킷 교환은 존재하지 않습니다.' },
        { label: '데이터링크층 (가상 회선 기반 패킷 교환)', text: '프레임(Frame) 또는 셀(Cell) 단위로 교환하며 보통 가상 회선 식별자(VCI) 접근 방식을 사용합니다(예: Frame Relay, ATM, MPLS).' },
        { label: '네트워크층 (데이터그램 및 가상 회선)', text: '데이터그램 접근 방식(현재 인터넷 IP)과 가상 회선 접근 방식을 모두 사용할 수 있습니다.' },
        { label: '응용층 (메시지 교환)', text: '전자우편(E-mail)처럼 메시지 전체를 저장 후 전달하는 개념적 교환만 존재합니다.' },
      ],
    },
    {
      subNum: '8.2 ~ 8.3',
      title: '회선 교환(Circuit) vs. 데이터그램(Datagram) vs. 가상 회선(Virtual-Circuit)',
      paragraphs: [
        '회선 교환 망은 통신 개시 전 설정 단계(Setup)에서 전용 경로의 자원(FDM 대역, TDM 슬롯, 포트)을 미리 예약하여 해제 단계(Teardown)까지 독점합니다. 반면 패킷 교환 망은 자원을 미리 예약하지 않고 요청에 따라(선착순) 할당합니다.',
      ],
      table: {
        headers: ['비교 기준', '회선 교환 망 (Circuit)', '데이터그램 망 (Datagram)', '가상-회선 망 (Virtual-Circuit)'],
        rows: [
          ['동작 계층', '물리층 (Physical)', '네트워크층 (Network)', '데이터링크층 / 네트워크층'],
          ['필요 단계', '3단계 (설정 → 전송 → 해제)', '1단계 (전송만 존재, 비연결형)', '3단계 (설정 → 전송 → 해제, 연결형)'],
          ['자원 예약 여부', '설정 시 전용 채널 예약', '예약 없음 (요청 시 선착순 할당)', '설정 시 예약 또는 동적 할당 가능'],
          ['전송 중 주소 지정 (표 8.1)', '불필요 (설정·해제 시에만 종단간 주소 사용)', '매 패킷마다 종단간(End-to-End) 목적지 주소 포함', '전송 중에는 지역 주소(VCI)만 사용 (설정·해제 시 종단간 주소)'],
          ['패킷 경로 및 순서', '고정된 단일 전용 경로, 순서 보장', '패킷마다 독립 경로 가능, 비순서 도착 및 유실 가능', '설정된 동일 가상 경로를 따라 순서대로 도착'],
        ],
      },
      formula: '데이터그램 총 지연(2개 교환기 통과 시) = 3T (전송시간) + 3τ (전파지연) + w₁ + w₂ (큐잉 대기시간)',
    },
  ],
  examples: [
    {
      title: '예제 (심화문제 P-14 / 표 8.2) — 데이터그램 망의 비순서 도착 시간 계산',
      problem: '송신지 S에서 목적지 D로 보낸 5개의 데이터그램이 표 8.2와 같이 서로 다른 경로와 교환기(지연: Sw1=3ms, Sw2=10ms, Sw3=20ms, Sw4=7ms, Sw5=20ms)를 거친다. 전파 속도가 2 × 10^8 m/s일 때 각 데이터그램의 총 지연과 도착 순서를 구하시오.',
      solutionSteps: [
        'Datagram 1: 전파(3,200km → 16ms) + 교환기(3+20+20 = 43ms) = 59 ms.',
        'Datagram 2: 전파(11,700km → 58.5ms) + 교환기(3+10+20 = 33ms) = 91.5 ms.',
        'Datagram 4: 전파(10,200km → 51ms) + 교환기(3+7+20 = 30ms) = 81 ms.',
        'Datagram 5: 전파(10,700km → 53.5ms) + 교환기(3+7+20+20 = 50ms) = 103.5 ms.',
        'Datagram 3: 전파(12,200km → 61ms) + 교환기(3+10+20+20 = 53ms) = 114 ms.',
      ],
      answer: '도착 순서는 Datagram 1 (59ms) → 4 (81ms) → 2 (91.5ms) → 5 (103.5ms) → 3 (114ms) 순으로 송신 순서와 다르게 도착합니다.',
    },
  ],
  problems: [
    {
      code: 'P-1',
      question: '왜 회선 교환 망은 데이터 전송 단계에서 패킷에 주소가 필요하지 않으며, 가상 회선 망은 데이터 전송 단계에서 지역 주소(VCI)만을 사용하는가?',
      solution: '회선 교환 망은 설정 단계에서 이미 물리적 전용 채널(타임슬롯/주파수)이 물리적으로 연결되어 고정되므로 데이터 흐름 자체에 주소를 붙일 필요가 없습니다. 가상 회선 망은 여러 연결이 한 링크를 공유하므로 패킷을 구분해야 하지만, 설정 단계에서 각 교환기에 (입력 포트, 입력 VCI) → (출력 포트, 출력 VCI) 매핑 표가 만들어지므로 짧은 지역 식별자(VCI)만으로 다음 홉을 찾을 수 있습니다.',
    },
  ],
  LabComponent: SwitchingComparisonLab,
};