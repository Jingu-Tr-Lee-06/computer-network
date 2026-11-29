'use client';

import React, { useState } from 'react';

export default function Ch29P2pChordSim() {
  const [targetKey, setTargetKey] = useState<number>(26);
  const [startNode, setStartNode] = useState<number>(1);

  const ringSize = 32;
  const activeNodes = [1, 4, 9, 14, 21, 28];

  // 시계 방향 후계자(Successor) 탐색 함수
  const findSuccessor = (id: number) => {
    const found = activeNodes.find((n) => n >= id);
    return found !== undefined ? found : activeNodes[0];
  };

  // Finger Table 생성 (m = 5 -> i = 0..4)
  const buildFingerTable = (nodeId: number) =>
    [0, 1, 2, 3, 4].map((i) => {
      const start = (nodeId + Math.pow(2, i)) % ringSize;
      return {
        i: i + 1,
        start,
        successor: findSuccessor(start),
      };
    });

  // Greedy Chord 라우팅 경로 추적
  const traceChordLookup = () => {
    const path = [startNode];
    let curr = startNode;
    const responsible = findSuccessor(targetKey);

    for (let guard = 0; guard < 6; guard++) {
      if (curr === responsible) break;
      const fingers = buildFingerTable(curr);
      // targetKey를 넘지 않으면서 가장 가까운 선행 핑거 선택
      const dist = (a: number, b: number) => (b - a + ringSize) % ringSize;
      const targetDist = dist(curr, targetKey);
      let nextHop = fingers[0].successor;

      for (let f = fingers.length - 1; f >= 0; f--) {
        const cand = fingers[f].successor;
        if (dist(curr, cand) > 0 && dist(curr, cand) <= targetDist) {
          nextHop = cand;
          break;
        }
      }
      if (path.includes(nextHop)) break;
      path.push(nextHop);
      curr = nextHop;
    }
    return { path, responsible };
  };

  const { path, responsible } = traceChordLookup();
  const startFingers = buildFingerTable(startNode);

  // 원형 링 좌표 계산
  const cx = 175;
  const cy = 155;
  const r = 115;
  const getCoord = (id: number) => {
    const angle = (2 * Math.PI * id) / ringSize - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 29 — Peer-to-Peer Distributed Hash Table (Chord Ring, m=5)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              Chord 식별자 링(0~31) 및 핑거 테이블(Finger Table) 기반 키 탐색
            </h3>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <label className="flex items-center gap-1">
              <span className="text-neutral-500">START NODE:</span>
              <select
                value={startNode}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setStartNode(Number(e.target.value))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50"
              >
                {activeNodes.map((n) => (
                  <option key={n} value={n}>N{n}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-1">
              <span className="text-neutral-500">LOOKUP KEY:</span>
              <input
                type="number"
                min={0}
                max={31}
                value={targetKey}
                onMouseDown={(e) => e.stopPropagation()}
                onChange={(e) => setTargetKey(Math.min(31, Math.max(0, Number(e.target.value))))}
                className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 좌측: 32-슬롯 Chord 식별자 링 */}
          <div className="lg:col-span-6 border border-neutral-200 bg-[#FCFCFD] p-3 flex items-center justify-center">
            <svg viewBox="0 0 350 310" className="w-full max-w-[330px] h-auto">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#D4D4D8" strokeWidth="1.5" />

              {/* 라우팅 홉 화살표 */}
              {path.slice(0, -1).map((fromId, idx) => {
                const toId = path[idx + 1];
                const p1 = getCoord(fromId);
                const p2 = getCoord(toId);
                return (
                  <line
                    key={idx}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#2563EB"
                    strokeWidth="2.2"
                    strokeDasharray="4 2"
                  />
                );
              })}

              {/* 32개 슬롯 눈금 및 피어 노드 */}
              {Array.from({ length: ringSize }, (_, id) => {
                const pos = getCoord(id);
                const isPeer = activeNodes.includes(id);
                const isKey = id === targetKey;
                const isResp = id === responsible;

                if (!isPeer && !isKey) {
                  return <circle key={id} cx={pos.x} cy={pos.y} r="2" fill="#A1A1AA" />;
                }

                return (
                  <g
                    key={id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setTargetKey(id)}
                    className="cursor-pointer"
                  >
                    <circle
                      r={isPeer ? '14' : '10'}
                      fill={isResp ? '#2563EB' : isPeer ? '#18181B' : '#FEF2F2'}
                      stroke={isKey ? '#DC2626' : '#18181B'}
                      strokeWidth="1.8"
                    />
                    <text
                      y="3.5"
                      textAnchor="middle"
                      className={`text-[9px] font-mono font-bold ${
                        isPeer ? 'fill-white' : 'fill-red-600'
                      }`}
                    >
                      {isPeer ? `N${id}` : `K${id}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 우측: Finger Table 및 탐색 경로 결과 */}
          <div className="lg:col-span-6 border border-neutral-200 p-3.5 font-mono text-xs flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">
                FINGER TABLE OF NODE N{startNode} (n + 2^(i-1) mod 32)
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] text-neutral-500">
                    <th className="py-1">INDEX (i)</th>
                    <th className="py-1">START KEY</th>
                    <th className="py-1">SUCCESSOR NODE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {startFingers.map((f) => (
                    <tr key={f.i}>
                      <td className="py-1">i = {f.i}</td>
                      <td className="py-1 text-neutral-500">{f.start}</td>
                      <td className="py-1 font-bold text-blue-600">N{f.successor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-3 bg-neutral-50 border border-neutral-200 space-y-1">
              <div className="text-[10px] text-neutral-400">LOOKUP RESOLUTION PATH</div>
              <div className="text-neutral-900 font-bold">
                {path.map((n) => `N${n}`).join(' → ')} (Responsible: N{responsible})
              </div>
              <div className="font-sans text-[11px] text-neutral-600">
                Key {targetKey}는 시계 방향 첫 번째 후계자 노드인 <strong>N{responsible}</strong>에 저장됩니다.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}