'use client';

import React, { useState } from 'react';

interface MacEntry {
  mac: string;
  port: number;
}

export default function Ch17SwitchStpSim() {
  const [macTable, setMacTable] = useState<MacEntry[]>([]);
  const [srcHost, setSrcHost] = useState('A');
  const [dstHost, setDstHost] = useState('C');
  const [lastAction, setLastAction] = useState<string>('송신 호스트와 목적지 호스트를 선택한 뒤 프레임을 전송하세요.');
  const [activePorts, setActivePorts] = useState<number[]>([]);

  const hosts: Record<string, { mac: string; port: number }> = {
    A: { mac: 'AA:01', port: 1 },
    B: { mac: 'BB:02', port: 2 },
    C: { mac: 'CC:03', port: 3 },
    D: { mac: 'DD:04', port: 4 },
  };

  const sendFrame = () => {
    if (srcHost === dstHost) {
      setLastAction('출발지와 목적지가 동일합니다. 다른 호스트를 선택하세요.');
      return;
    }

    const src = hosts[srcHost];
    const dst = hosts[dstHost];

    // 1. Learning: 출발지 MAC 테이블에 없으면 등록
    const alreadyLearned = macTable.some((e) => e.mac === src.mac);
    const updatedTable = alreadyLearned
      ? macTable
      : [...macTable, { mac: src.mac, port: src.port }];
    setMacTable(updatedTable);

    // 2. Forwarding vs Flooding: 목적지 MAC 조회
    const foundDst = updatedTable.find((e) => e.mac === dst.mac);
    if (foundDst) {
      setActivePorts([src.port, foundDst.port]);
      setLastAction(
        `[FORWARDING] 목적지 ${dst.mac}가 테이블에 존재함 → Port ${foundDst.port}로만 단일 전달`
      );
    } else {
      const floodPorts = [1, 2, 3, 4].filter((p) => p !== src.port);
      setActivePorts([src.port, ...floodPorts]);
      setLastAction(
        `[FLOODING] 목적지 ${dst.mac} 미등록 → 수신 포트(${src.port})를 제외한 모든 포트(${floodPorts.join(', ')})로 플러딩`
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Figure 17.5 — Learning Switch & Forwarding/Flooding Table
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              L2 스위치 MAC 주소 학습(Learning) 및 플러딩 시뮬레이터
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <select
              value={srcHost}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setSrcHost(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50"
            >
              {Object.keys(hosts).map((h) => (
                <option key={h} value={h}>Src: Host {h}</option>
              ))}
            </select>
            <span>→</span>
            <select
              value={dstHost}
              onMouseDown={(e) => e.stopPropagation()}
              onChange={(e) => setDstHost(e.target.value)}
              className="px-2 py-1 border border-neutral-300 bg-neutral-50"
            >
              {Object.keys(hosts).map((h) => (
                <option key={h} value={h}>Dst: Host {h}</option>
              ))}
            </select>
            <button
              onClick={sendFrame}
              className="px-3 py-1 bg-neutral-900 text-white font-semibold hover:bg-neutral-800"
            >
              SEND FRAME
            </button>
            <button
              onClick={() => {
                setMacTable([]);
                setActivePorts([]);
                setLastAction('MAC 주소 테이블이 초기화되었습니다.');
              }}
              className="px-2.5 py-1 border border-neutral-300 text-neutral-600 hover:border-neutral-900"
            >
              FLUSH
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 4포트 스위치 토폴로지 */}
          <div className="lg:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-3">
            <svg viewBox="0 0 440 220" className="w-full h-auto">
              {/* 중앙 스위치 */}
              <rect x="150" y="85" width="140" height="46" rx="2" fill="#18181B" />
              <text x="220" y="112" textAnchor="middle" className="fill-white text-xs font-mono font-bold">
                L2 SWITCH
              </text>

              {/* 4개 호스트 연결 */}
              {[
                { key: 'A', x: 70, y: 35, px: 175, py: 85 },
                { key: 'B', x: 370, y: 35, px: 265, py: 85 },
                { key: 'C', x: 70, y: 185, px: 175, py: 131 },
                { key: 'D', x: 370, y: 185, px: 265, py: 131 },
              ].map((item) => {
                const info = hosts[item.key];
                const isActive = activePorts.includes(info.port);
                const isSrc = srcHost === item.key && activePorts.length > 0;
                return (
                  <g key={item.key}>
                    <line
                      x1={item.x}
                      y1={item.y}
                      x2={item.px}
                      y2={item.py}
                      stroke={isSrc ? '#18181B' : isActive ? '#2563EB' : '#D4D4D8'}
                      strokeWidth={isActive ? '2.5' : '1.4'}
                    />
                    <rect
                      x={item.x - 42}
                      y={item.y - 18}
                      width="84"
                      height="36"
                      fill="#FFFFFF"
                      stroke={isActive ? '#2563EB' : '#A1A1AA'}
                      strokeWidth={isActive ? '1.8' : '1.2'}
                    />
                    <text x={item.x} y={item.y - 2} textAnchor="middle" className="fill-neutral-900 text-[11px] font-semibold">
                      Host {item.key} (P{info.port})
                    </text>
                    <text x={item.x} y={item.y + 11} textAnchor="middle" className="fill-blue-600 text-[10px] font-mono">
                      {info.mac}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 우측: 동적 MAC 주소 테이블 */}
          <div className="lg:col-span-5 border border-neutral-200 p-3.5 font-mono text-xs flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">SWITCH MAC ADDRESS TABLE</div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] text-neutral-500">
                    <th className="py-1.5">MAC ADDRESS</th>
                    <th className="py-1.5">PORT</th>
                    <th className="py-1.5">TYPE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {macTable.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-6 text-center text-neutral-400 text-[11px]">
                        테이블 비어 있음 (아직 학습된 주소 없음)
                      </td>
                    </tr>
                  ) : (
                    macTable.map((entry) => (
                      <tr key={entry.mac}>
                        <td className="py-1.5 font-semibold text-blue-600">{entry.mac}</td>
                        <td className="py-1.5">Port {entry.port}</td>
                        <td className="py-1.5 text-neutral-400">Dynamic</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-2.5 bg-neutral-50 border border-neutral-200 font-sans text-[11px] text-neutral-700 leading-relaxed">
              {lastAction}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}