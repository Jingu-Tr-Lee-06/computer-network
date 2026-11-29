'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

interface MacRow {
  mac: string;
  port: number;
}

function SwitchLearningAndStpLab() {
  const [table, setTable] = useState<MacRow[]>([]);
  const [src, setSrc] = useState('A');
  const [dst, setDst] = useState('C');
  const [log, setLog] = useState('프레임을 전송하면 출발지 MAC 주소가 자동 학습(Learning)됩니다.');
  const [stpActive, setStpActive] = useState(true);

  const hosts: Record<string, { mac: string; port: number }> = {
    A: { mac: 'AA:11', port: 1 },
    B: { mac: 'BB:22', port: 2 },
    C: { mac: 'CC:33', port: 3 },
    D: { mac: 'DD:44', port: 4 },
  };

  const transmit = () => {
    if (src === dst) return;
    const s = hosts[src];
    const d = hosts[dst];

    const exists = table.some((r) => r.mac === s.mac);
    const nextTable = exists ? table : [...table, { mac: s.mac, port: s.port }];
    setTable(nextTable);

    const target = nextTable.find((r) => r.mac === d.mac);
    if (target) {
      setLog(`[FORWARDING] 목적지 ${d.mac} 조회 성공 → Port ${target.port}로만 단일 전달`);
    } else {
      const others = [1, 2, 3, 4].filter((p) => p !== s.port);
      setLog(`[FLOODING] 목적지 ${d.mac} 미등록 → 수신 포트(${s.port}) 제외 나머지 포트(${others.join(', ')})로 플러딩`);
    }
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-6">
      {/* 1. 투명 스위치 MAC 학습 테이블 */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 17.1.2] TRANSPARENT SWITCH MAC LEARNING & FORWARDING TABLE
          </span>
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <select
              value={src}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSrc(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50"
            >
              {Object.keys(hosts).map((k) => (
                <option key={k} value={k}>Src: {k} ({hosts[k].mac})</option>
              ))}
            </select>
            <span>→</span>
            <select
              value={dst}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setDst(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50"
            >
              {Object.keys(hosts).map((k) => (
                <option key={k} value={k}>Dst: {k} ({hosts[k].mac})</option>
              ))}
            </select>
            <button onClick={transmit} className="px-3 py-1 bg-neutral-900 text-white font-bold">
              SEND
            </button>
            <button
              onClick={() => {
                setTable([]);
                setLog('MAC 테이블이 초기화되었습니다.');
              }}
              className="px-2 py-1 border border-neutral-300"
            >
              FLUSH
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
            <div className="text-[10px] text-neutral-400 mb-1.5">SWITCH MAC TABLE</div>
            {table.length === 0 ? (
              <div className="text-neutral-400 py-3">학습된 엔트리 없음 (Empty)</div>
            ) : (
              table.map((r) => (
                <div key={r.mac} className="flex justify-between py-1 border-b border-neutral-100">
                  <strong className="text-blue-600">{r.mac}</strong>
                  <span>Port {r.port}</span>
                </div>
              ))
            )}
          </div>
          <div className="border border-neutral-200 p-3 bg-neutral-50 font-sans text-xs text-neutral-700 flex items-center">
            {log}
          </div>
        </div>
      </div>

      {/* 2. 스패닝 트리 프로토콜 (STP) 루프 차단 */}
      <div className="pt-4 border-t border-neutral-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-neutral-900">
            [LAB 17.1.3] SPANNING TREE PROTOCOL (STP) LOOP PREVENTION
          </span>
          <button
            onClick={() => setStpActive((v) => !v)}
            className={`px-2.5 py-1 text-xs font-mono border ${
              stpActive ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-red-600 bg-red-600 text-white'
            }`}
          >
            {stpActive ? 'STP: ON (이중 링크 차단 → 루프 방지)' : 'STP: OFF (브로드캐스트 스톰 발생!)'}
          </button>
        </div>

        <div className="p-3 border border-neutral-200 bg-[#FCFCFD] font-mono text-xs">
          {stpActive ? (
            <div className="text-emerald-800">
              • Root Bridge 선출(최소 Bridge ID) → 최단 경로 비용 기반 Root Port 및 Designated Port 결정 → 루프를 형성하는 중복 링크 포트를 <strong>Blocking 상태</strong>로 전환하여 트리 구조 완성.
            </div>
          ) : (
            <div className="text-red-700 font-bold">
              • 경고: 중복 경로가 모두 활성화되어 브로드캐스트 프레임이 스위치 사이를 무한 순환(Broadcast Storm)하며 MAC 테이블이 계속 덮어써지는 장애가 발생합니다!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const s17_1: SectionModule = {
  id: '17.1',
  sectionNum: '17.1',
  title: '연결 장치 (허브 · 투명 스위치 · STP · 라우터 · 게이트웨이)',
  lead: '네트워크 세그먼트와 서로 다른 네트워크들을 상호 연결하는 장치들은 TCP/IP 모델에서 동작하는 계층에 따라 필터링 능력과 기능 범위가 결정됩니다.',
  subsections: [
    {
      subNum: '17.1.1 ~ 17.1.4',
      title: '계층별 연결 장치 비교 및 투명 스위치 · STP 알고리즘',
      paragraphs: [
        '투명 스위치(Transparent Switch)는 네트워크 상의 호스트들이 스위치의 존재를 인지하지 못한 채 연결할 수 있는 플러그-앤-플레이 장치입니다. 스위치는 프레임이 도착할 때마다 출발지 MAC 주소를 학습(Learning)하고, 목적지 MAC 주소를 조회해 포워딩(Forwarding) 또는 플러딩(Flooding)을 수행합니다.',
        '신뢰성을 위해 스위치 간에 이중 경로를 연결하면 프레임이 무한 루프를 도는 브로드캐스트 스톰이 발생합니다. 이를 막기 위해 스패닝 트리 프로토콜(STP: IEEE 802.1D)은 가장 작은 브리지 ID를 가진 루트 브리지(Root Bridge)를 선출한 뒤, 루트까지의 최소 비용 경로만 남기고 나머지 중복 포트를 논리적으로 차단(Blocking)합니다.',
      ],
      table: {
        headers: ['연결 장치', '동작 계층', '주소 필터링 여부', '충돌 영역 / 브로드캐스트 영역'],
        rows: [
          ['수동 허브 (Passive Hub)', '계층 0 (물리적 연결점)', '없음 (단순 전선 결합)', '분리 못 함 / 분리 못 함'],
          ['능동 허브 (Repeater Hub)', '1계층 (물리층)', '없음 (신호 재생 후 모든 포트 브로드캐스트)', '분리 못 함 / 분리 못 함'],
          ['L2 스위치 (Bridge)', '1~2계층 (물리 + 데이터링크)', '있음 (48비트 MAC 주소 기반 필터링)', '포트별 충돌 영역 분리 / 브로드캐스트는 통과'],
          ['라우터 (3계층 스위치)', '1~3계층 (물리 + 링크 + 네트워크)', '있음 (논리적 IP 주소 및 라우팅 테이블 기반)', '충돌 영역 분리 + 브로드캐스트 영역까지 분리'],
        ],
      },
    },
  ],
  LabComponent: SwitchLearningAndStpLab,
};