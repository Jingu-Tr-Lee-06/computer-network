'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function ChordDhtLab() {
  const m = 5; // 2^5 = 32 식별자 공간 (0 ~ 31)
  const ringSize = 32;
  const activeNodes = [1, 4, 9, 14, 20, 27];

  const [startNode, setStartNode] = useState(1);
  const [lookupKey, setLookupKey] = useState(25);

  const findSuccessor = (k: number) => {
    const key = ((k % ringSize) + ringSize) % ringSize;
    for (const n of activeNodes) {
      if (n >= key) return n;
    }
    return activeNodes[0];
  };

  // startNode의 m=5개 핑거 테이블 생성
  const fingerTable = Array.from({ length: m }, (_, idx) => {
    const i = idx + 1;
    const start = (startNode + Math.pow(2, i - 1)) % ringSize;
    return { i, start, successor: findSuccessor(start) };
  });

  // 핑거 테이블을 이용한 O(log N) 라우팅 경로 추적
  const path: number[] = [startNode];
  let cur = startNode;
  const targetOwner = findSuccessor(lookupKey);

  for (let hop = 0; hop < 8; hop++) {
    if (cur === targetOwner) break;
    const curSucc = findSuccessor((cur + 1) % ringSize);
    const inFirstHop =
      cur < curSucc
        ? lookupKey > cur && lookupKey <= curSucc
        : lookupKey > cur || lookupKey <= curSucc;
    if (inFirstHop) {
      path.push(curSucc);
      break;
    }
    // cur와 lookupKey 사이에 있는 가장 먼 선행 핑거 선택
    let nextHop = curSucc;
    for (let idx = m - 1; idx >= 0; idx--) {
      const fStart = (cur + Math.pow(2, idx)) % ringSize;
      const fNode = findSuccessor(fStart);
      const between =
        cur < lookupKey
          ? fNode > cur && fNode < lookupKey
          : fNode > cur || fNode < lookupKey;
      if (between) {
        nextHop = fNode;
        break;
      }
    }
    if (nextHop === cur) break;
    path.push(nextHop);
    cur = nextHop;
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 29.3] CHORD DHT IDENTIFIER RING (m = 5, 0 ~ 31) & FINGER TABLE LOOKUP
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span>Start Node:</span>
          <select
            value={startNode}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setStartNode(Number(e.target.value))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50"
          >
            {activeNodes.map((n) => (
              <option key={n} value={n}>Node {n}</option>
            ))}
          </select>
          <span>Lookup Key (0~31):</span>
          <input
            type="number"
            min={0}
            max={31}
            value={lookupKey}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setLookupKey(Math.min(31, Math.max(0, Number(e.target.value))))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-16 select-text"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3 bg-[#FCFCFD]">
          <div className="text-[10px] text-neutral-400 mb-1.5">NODE {startNode} FINGER TABLE (n + 2^(i-1) mod 32)</div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 text-[10px] text-neutral-500">
                <th className="py-1">i</th>
                <th className="py-1">Start ID</th>
                <th className="py-1">Successor Node</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {fingerTable.map((f) => (
                <tr key={f.i}>
                  <td className="py-1">{f.i}</td>
                  <td className="py-1">{f.start}</td>
                  <td className="py-1 font-bold text-blue-600">Node {f.successor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border border-neutral-900 bg-neutral-900 text-white p-3.5 flex flex-col justify-between space-y-2">
          <div>
            <div className="text-[10px] text-neutral-400">KEY {lookupKey} RESPONSIBILITY & ROUTING PATH</div>
            <div className="text-sm font-bold text-emerald-400 mt-1">
              담당 노드 (Successor({lookupKey})) = Node {targetOwner}
            </div>
            <div className="text-xs text-neutral-300 mt-2">
              탐색 경로 ({path.length - 1} hops): <strong>{path.map((n) => `Node ${n}`).join(' → ')}</strong>
            </div>
          </div>
          <p className="font-sans text-[11px] text-neutral-400">
            매 홉마다 링 거리를 최소 절반 이상 좁히므로 전체 노드 수가 N개일 때 평균 O(log₂ N) 홉 만에 목적지 노드를 찾습니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export const s29_1: SectionModule = {
  id: '29.1',
  sectionNum: '29.1 ~ 29.4',
  title: '대등-대-대등 (P2P) 패러다임 및 분산 해시 테이블 (DHT · Chord)',
  lead: '전용 중앙 서버 없이 인터넷 가장자리의 피어(Peer)들이 스스로 자원과 인덱스를 분산 관리하는 비구조적 P2P와 구조적 P2P(Chord, Pastry, Kademlia)의 원리를 학습합니다.',
  subsections: [
    {
      subNum: '29.1 ~ 29.2',
      title: '중앙집중형 · 비구조적 P2P vs. 구조적 P2P (DHT)',
      paragraphs: [
        '초기 Napster처럼 중앙 인덱스 서버에 파일 목록만 두는 하이브리드 P2P는 단일 실패점(SPOF) 문제가 있었고, Gnutella처럼 이웃 피어들에게 질의를 플러딩(Flooding)하는 비구조적 P2P는 희귀 파일 탐색 실패와 트래픽 폭증을 겪었습니다.',
        '이를 해결한 구조적 P2P(Structured P2P)는 피어들을 엄격한 수학적 토폴로지(링, 하이퍼큐브, XOR 트리)로 조직화하고, 파일 키(Key)와 피어 노드 ID를 동일한 m비트 해시 공간(SHA-1 등)에 매핑하는 분산 해시 테이블(DHT: Distributed Hash Table)을 사용해 O(log N) 홉 내에 정확한 검색을 보장합니다.',
      ],
    },
    {
      subNum: '29.3 ~ 29.4',
      title: 'Chord 링 라우팅 및 대표 구조적 P2P 시스템 (Pastry · Kademlia · BitTorrent)',
      paragraphs: [
        'Chord는 0부터 2^m - 1까지의 원형 식별자 링에서 키 k를 시계 방향으로 k와 같거나 가장 먼저 만나는 활성 노드(Successor(k))에 저장합니다. 각 노드는 최대 m개의 항목을 가진 핑거 테이블(Finger Table: i번째 항목은 (n + 2^(i-1)) mod 2^m 의 후계자 노드)을 유지하며, 새 노드 가입·탈퇴 시 안정화(Stabilization) 프로토콜로 링 포인터를 자동 복구합니다.',
      ],
      table: {
        headers: ['P2P 시스템', '토폴로지 및 라우팅 거리 척도', '특징'],
        rows: [
          ['Chord', '원형 식별자 링 (시계 방향 모듈러 거리)', 'm개 핑거 테이블을 통해 O(log N) 홉 탐색'],
          ['Pastry', '원형 링 + 접두사(Prefix) 기반 라우팅 테이블', '해시 접두사 일치 길이를 1자리씩 늘려가며 O(log_b N) 탐색'],
          ['Kademlia', '이진 트리 기반 XOR 거리 (d(x, y) = x ⊕ y)', 'XOR 거리의 대칭성을 활용해 k-버킷 라우팅 테이블 자동 갱신 (BitTorrent DHT 표준)'],
        ],
      },
      formula: 'Chord 핑거 테이블 i번째 시작점: start_i = (n + 2^(i - 1)) mod 2^m   |   탐색 복잡도 = O(log₂ N)',
    },
  ],
  LabComponent: ChordDhtLab,
};