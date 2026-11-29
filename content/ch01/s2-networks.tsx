'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function TopologyInteractiveLab() {
  const [topology, setTopology] = useState<'MESH' | 'STAR' | 'BUS' | 'RING'>('MESH');
  const [n, setN] = useState(5);
  const [broken, setBroken] = useState<string[]>([]);

  const toggleFault = (id: string) => {
    setBroken((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const cx = 210;
  const cy = 130;
  const r = 85;
  const nodes = Array.from({ length: n }, (_, i) => {
    const ang = (2 * Math.PI * i) / n - Math.PI / 2;
    return {
      id: i,
      label: `D${i + 1}`,
      x: topology === 'BUS' ? 65 + (i * 290) / Math.max(1, n - 1) : cx + r * Math.cos(ang),
      y: topology === 'BUS' ? (i % 2 === 0 ? 75 : 185) : cy + r * Math.sin(ang),
    };
  });

  const links: { id: string; x1: number; y1: number; x2: number; y2: number; backbone?: boolean }[] = [];
  if (topology === 'MESH') {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        links.push({ id: `m-${i}-${j}`, x1: nodes[i].x, y1: nodes[i].y, x2: nodes[j].x, y2: nodes[j].y });
      }
    }
  } else if (topology === 'STAR') {
    nodes.forEach((nd, i) => links.push({ id: `s-${i}`, x1: cx, y1: cy, x2: nd.x, y2: nd.y }));
  } else if (topology === 'RING') {
    nodes.forEach((nd, i) => {
      const nxt = nodes[(i + 1) % n];
      links.push({ id: `r-${i}`, x1: nd.x, y1: nd.y, x2: nxt.x, y2: nxt.y });
    });
  } else {
    links.push({ id: 'bus-main', x1: 35, y1: 130, x2: 385, y2: 130, backbone: true });
    nodes.forEach((nd, i) => links.push({ id: `b-${i}`, x1: nd.x, y1: nd.y, x2: nd.x, y2: 130 }));
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 1.2.2] PHYSICAL TOPOLOGY & FAULT TOLERANCE INSPECTOR
        </span>
        <div className="flex flex-wrap gap-1 font-mono text-xs">
          {(['MESH', 'STAR', 'BUS', 'RING'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTopology(t);
                setBroken([]);
              }}
              className={`px-2.5 py-1 border ${
                topology === t ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 border border-neutral-200 bg-[#FCFCFD] p-2">
          <div className="text-[10px] font-mono text-neutral-500 px-1 flex justify-between">
            <span>링크(선)를 클릭해 케이블 단선 결함을 주입하세요</span>
            {broken.length > 0 && (
              <button onClick={() => setBroken([])} className="text-red-600 underline">
                복구 ({broken.length})
              </button>
            )}
          </div>
          <svg viewBox="0 0 420 250" className="w-full h-auto">
            {links.map((l) => {
              const isCut = broken.includes(l.id);
              return (
                <g key={l.id} onClick={() => toggleFault(l.id)} className="cursor-pointer">
                  <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="transparent" strokeWidth="12" />
                  <line
                    x1={l.x1}
                    y1={l.y1}
                    x2={l.x2}
                    y2={l.y2}
                    stroke={isCut ? '#DC2626' : l.backbone ? '#18181B' : '#A1A1AA'}
                    strokeWidth={l.backbone ? '3' : '1.6'}
                    strokeDasharray={isCut ? '5 4' : undefined}
                  />
                </g>
              );
            })}
            {topology === 'STAR' && (
              <g transform={`translate(${cx - 22}, ${cy - 14})`}>
                <rect width="44" height="28" fill="#18181B" />
                <text x="22" y="18" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">HUB</text>
              </g>
            )}
            {nodes.map((nd) => (
              <g key={nd.id} transform={`translate(${nd.x}, ${nd.y})`}>
                <circle r="15" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
                <text y="4" textAnchor="middle" className="fill-neutral-900 text-[10px] font-mono font-bold">{nd.label}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 font-mono text-xs">
          <div className="border border-neutral-200 p-3 bg-neutral-50">
            <div className="text-[10px] text-neutral-400 mb-1.5">DEVICE COUNT (n)</div>
            <div className="flex gap-1">
              {[4, 5, 6, 7, 8].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setN(num);
                    setBroken([]);
                  }}
                  className={`w-7 h-7 border ${
                    n === num ? 'border-blue-600 bg-blue-600 text-white font-bold' : 'border-neutral-300 bg-white'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-neutral-200 p-3 space-y-1.5">
            <div>
              필요 링크 수:{' '}
              <strong className="text-blue-600">
                {topology === 'MESH' ? `${(n * (n - 1)) / 2}개 (n(n-1)/2)` : topology === 'BUS' ? `1개 백본 + ${n}개 드롭선` : `${n}개`}
              </strong>
            </div>
            <div>
              장치당 포트 수: <strong>{topology === 'MESH' ? `${n - 1}개` : '1개'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s1_2: SectionModule = {
  id: '1.2',
  sectionNum: '1.2',
  title: '네트워크 (Networks)',
  lead: '네트워크는 통신이 가능한 장치(노드)들이 링크로 서로 연결된 집합체입니다. 노드는 컴퓨터, 프린터, 라우터 등 데이터를 송수신할 수 있는 모든 장치입니다.',
  subsections: [
    {
      subNum: '1.2.1',
      title: '네트워크 평가기준 (Network Criteria)',
      paragraphs: [
        '네트워크가 효과적이고 효율적으로 동작하기 위해서는 성능(Performance), 신뢰성(Reliability), 보안(Security) 세 가지 기준을 충족해야 합니다.',
      ],
      bullets: [
        { label: '성능 (Performance)', text: '전달 시간(Transit Time: 메시지가 한 장치에서 다른 장치로 이동하는 시간)과 응답 시간(Response Time: 질의와 응답 사이의 경과 시간)으로 측정합니다. 처리량(Throughput)은 높을수록, 지연(Delay)은 낮을수록 좋습니다.' },
        { label: '신뢰성 (Reliability)', text: '전달 정확성 외에 고장 빈도(Frequency of Failure), 고장 후 링크 복구에 걸리는 시간(Recovery Time), 그리고 재난에 대한 견고성으로 측정합니다.' },
        { label: '보안 (Security)', text: '비인가 접근으로부터 데이터를 보호하고, 손상 및 변경을 방지하며, 침해 발생 시 데이터를 복구하는 정책과 절차를 포함합니다.' },
      ],
    },
    {
      subNum: '1.2.2',
      title: '물리적 구조: 연결 유형 및 4가지 기본 접속형태',
      paragraphs: [
        '연결 유형은 두 장치 간 전용 링크를 제공하는 점대점(Point-to-Point)과 둘 이상의 장치가 단일 링크 용량을 공간적·시간적으로 공유하는 다중점(Multipoint)으로 나뉩니다. 이를 바탕으로 4가지 기본 물리적 접속형태가 구성됩니다.',
      ],
      table: {
        headers: ['접속형태', '연결 방식', '필요 케이블 수', '장점', '단점'],
        rows: [
          ['그물형 (Mesh)', '점대점 (전용)', 'n(n - 1) / 2', '트래픽 독점, 최고 수준의 신뢰성 및 보안, 결함 격리 용이', '막대한 케이블과 I/O 포트 비용, 배선 공간 부족'],
          ['성형 (Star)', '점대점 (중앙 허브)', 'n (허브 연결)', 'Mesh 대비 저렴, 설치/재구성 용이, 단일 링크 단선 시 해당 단말만 격리', '중앙 허브(스위치) 고장 시 전체 네트워크 마비'],
          ['버스형 (Bus)', '다중점 (공유)', '1개 백본 + n개 드롭선', '설치가 쉽고 케이블 사용량이 가장 적음', '백본 단선 시 반사파로 전체 마비, 결함 분리 어려움'],
          ['링형 (Ring)', '점대점 (인접 2개)', 'n (단방향 루프)', '설치 및 재구성 용이, 리피터 신호 재생으로 장거리 유리', '단방향 링에서는 단일 링크/지국 고장 시 전체 마비'],
        ],
      },
      formula: '전이중(Full-Duplex) 링크를 사용하는 n개 노드의 Mesh 네트워크 케이블 수 = n(n - 1) / 2',
    },
  ],
  examples: [
    {
      title: '예제 1.1 — 완전연결 그물형(Mesh) 네트워크의 케이블 및 포트 계산',
      problem: '6개의 장치가 전이중(Full-Duplex) 링크를 통해 완전연결 그물형(Mesh) 접속형태로 연결되어 있다. 총 몇 개의 케이블이 필요하며, 각 장치는 몇 개의 I/O 포트를 가져야 하는가?',
      solutionSteps: [
        '각 장치는 자신을 제외한 나머지 (n - 1)개의 장치와 각각 연결되어야 하므로 장치당 포트 수는 6 - 1 = 5개입니다.',
        '양방향(전이중) 링크 하나가 두 장치 간의 송수신을 모두 담당하므로, 중복 연결을 2로 나눕니다.',
        '총 케이블 수 = n(n - 1) / 2 = 6 × 5 / 2 = 15개입니다.',
      ],
      answer: '총 15개의 전이중 케이블과 각 장치당 5개의 I/O 포트가 필요합니다.',
    },
  ],
  problems: [
    {
      code: 'P-7',
      question: '그물형 접속형태에 8개의 장치가 배치되어 있다고 가정하자. 얼마나 많은 케이블이 필요하며, 각 장치마다 필요한 포트 수는 얼마인가?',
      solution: '케이블 수 = 8 × (8 - 1) / 2 = 28개, 각 장치당 필요한 포트 수 = 8 - 1 = 7개입니다.',
    },
    {
      code: 'P-10',
      question: '단일 링(Ring) 접속형태에서 만일 지국 하나가 제거(단선)되면 무슨 일이 생기는가?',
      solution: '단방향 단일 링에서는 데이터가 한 방향으로 순환하므로, 한 지국이나 링크가 끊어지면 루프가 개방되어 전체 네트워크 통신이 중단됩니다(이를 해결하기 위해 이중 링이나 우회 스위치를 사용합니다).',
    },
  ],
  LabComponent: TopologyInteractiveLab,
};