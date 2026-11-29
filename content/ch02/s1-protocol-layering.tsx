'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function LayeringPrincipleLab() {
  const [scenario, setScenario] = useState<'SIMPLE' | 'THREE_LAYER'>('THREE_LAYER');
  const [message, setMessage] = useState('MEET AT NOON');

  // 간단한 시저/반전 치환 시뮬레이션
  const encrypted = message
    .split('')
    .map((ch) => (ch === ' ' ? '_' : String.fromCharCode(ch.charCodeAt(0) + 1)))
    .join('');

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 2.1] PROTOCOL LAYERING & LOGICAL CONNECTION INSPECTOR
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button
            onClick={() => setScenario('SIMPLE')}
            className={`px-2.5 py-1 border ${
              scenario === 'SIMPLE' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            시나리오 1 (단일 계층)
          </button>
          <button
            onClick={() => setScenario('THREE_LAYER')}
            className={`px-2.5 py-1 border ${
              scenario === 'THREE_LAYER' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
            }`}
          >
            시나리오 2 (3계층 모듈화)
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 font-mono text-xs">
        <span className="text-neutral-500">PLAINTEXT (Maria):</span>
        <input
          type="text"
          value={message}
          maxLength={18}
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => setMessage(e.target.value)}
          className="px-2.5 py-1 border border-neutral-300 bg-neutral-50 w-48 select-text"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 font-mono text-xs items-center">
        {/* Maria (Sender) */}
        <div className="md:col-span-4 border border-neutral-200 p-3 bg-[#FCFCFD] space-y-2">
          <div className="font-bold text-neutral-900">MARIA (송신 측)</div>
          <div className="p-2 border border-neutral-300 bg-white">
            <div className="text-[10px] text-neutral-400">Layer 3 (Listen/Talk)</div>
            <div className="font-semibold text-neutral-900">&quot;{message}&quot;</div>
          </div>
          {scenario === 'THREE_LAYER' && (
            <div className="p-2 border border-blue-300 bg-blue-50/60">
              <div className="text-[10px] text-blue-700">Layer 2 (Encrypt)</div>
              <div className="font-semibold text-blue-950">&quot;{encrypted}&quot;</div>
            </div>
          )}
          <div className="p-2 border border-neutral-900 bg-neutral-900 text-white">
            <div className="text-[10px] text-neutral-400">Layer 1 (Send Mail)</div>
            <div className="text-emerald-400">물리적 우편 발송</div>
          </div>
        </div>

        {/* Logical Connections */}
        <div className="md:col-span-3 space-y-5 text-center text-[10px] text-blue-600 font-bold">
          <div className="border-b border-dashed border-blue-400 pb-1">↔ 동일 평문 교환 (논리적 연결)</div>
          {scenario === 'THREE_LAYER' && (
            <div className="border-b border-dashed border-blue-400 pb-1">↔ 동일 암호문 객체 (제2원칙)</div>
          )}
          <div className="border-b border-neutral-800 pb-1 text-neutral-800">→ 실제 물리적 전달 경로</div>
        </div>

        {/* Ann (Receiver) */}
        <div className="md:col-span-4 border border-neutral-200 p-3 bg-[#FCFCFD] space-y-2">
          <div className="font-bold text-neutral-900">ANN (수신 측)</div>
          <div className="p-2 border border-neutral-300 bg-white">
            <div className="text-[10px] text-neutral-400">Layer 3 (Listen/Talk)</div>
            <div className="font-semibold text-neutral-900">&quot;{message}&quot;</div>
          </div>
          {scenario === 'THREE_LAYER' && (
            <div className="p-2 border border-blue-300 bg-blue-50/60">
              <div className="text-[10px] text-blue-700">Layer 2 (Decrypt)</div>
              <div className="font-semibold text-blue-950">&quot;{encrypted}&quot; → 복호화</div>
            </div>
          )}
          <div className="p-2 border border-neutral-900 bg-neutral-900 text-white">
            <div className="text-[10px] text-neutral-400">Layer 1 (Receive Mail)</div>
            <div className="text-emerald-400">물리적 우편 수신</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const s2_1: SectionModule = {
  id: '2.1',
  sectionNum: '2.1',
  title: '프로토콜 계층화 (Protocol Layering)',
  lead: '프로토콜은 송신자, 수신자, 그리고 모든 중간 장치들이 효과적으로 통신하기 위해 반드시 준수해야 하는 규칙을 정의합니다. 통신이 복잡해질수록 작업을 계층(Layer) 단위로 모듈화해야 합니다.',
  subsections: [
    {
      subNum: '2.1.1',
      title: '시나리오를 통한 계층화 이해',
      paragraphs: [
        '단순한 통신(시나리오 1)에서는 두 사람(Maria와 Ann)이 직접 마주 보고 대화하므로 단일 계층만으로도 충분합니다. 그러나 멀리 떨어진 두 친구가 도청을 피해 비밀 편지를 주고받는 상황(시나리오 2)에서는 작업을 세 계층으로 분리해야 합니다.',
        '계층화의 핵심 장점은 모듈성(Modularity)입니다. 예를 들어 2계층의 암호화/복호화 알고리즘을 더 강력한 방식으로 교체하더라도, 1계층(우편 발송)이나 3계층(대화 내용)의 구조를 전혀 수정할 필요가 없습니다.',
      ],
    },
    {
      subNum: '2.1.2',
      title: '프로토콜 계층화의 두 가지 원칙 (Two Principles)',
      paragraphs: [
        '양방향 통신을 위해 프로토콜 계층화를 설계할 때는 반드시 다음 두 가지 기본 원칙을 지켜야 합니다.',
      ],
      bullets: [
        {
          label: '제1원칙 (양방향 대칭 임무)',
          text: '양방향 통신을 원한다면 각 계층이 양방향으로 서로 반대되는 두 가지 임무를 수행할 수 있어야 합니다(예: 3계층은 말하기/듣기, 2계층은 암호화/복호화, 1계층은 송신/수신).',
        },
        {
          label: '제2원칙 (대응 계층 간 객체 일치)',
          text: '양측 사이트의 동일한 계층(Peer Layer) 아래에 놓인 객체(Object)는 반드시 서로 동일해야 합니다(예: 양측 2계층 아래에는 동일한 암호문 객체가, 1계층 아래에는 동일한 물리적 편지가 존재해야 함).',
        },
      ],
    },
    {
      subNum: '2.1.3',
      title: '논리적 연결 (Logical Connection)',
      paragraphs: [
        '계층화된 통신에서 양측의 동일 계층(Peer-to-Peer) 간에는 가상의 직접 연결(논리적 연결)이 존재하는 것처럼 생각할 수 있습니다. 각 계층은 바로 아래 계층이 제공하는 서비스를 이용해 상대방의 동일 계층에게 논리적인 객체를 전달합니다.',
        '이 책 전체를 관통하여 실제 신호가 이동하는 최하위의 물리적 연결(Physical Connection)과 각 계층 간에 이루어지는 논리적 연결(Logical Connection)을 명확히 구분할 수 있어야 합니다.',
      ],
    },
  ],
  problems: [
    {
      code: 'P-1',
      question: '프로토콜 계층화는 항공 여행에서도 발견할 수 있다. 출발 전 공항에서의 수하물 위탁, 탑승수속, 이착륙 과정을 왕복 여행에 대한 프로토콜 계층화로 설명하시오.',
      solution: '출발지(상위→하위): 티켓 발권 및 수하물 위탁(3계층) → 보안 검색 및 탑승 게이트 통과(2계층) → 항공기 탑승 및 이륙(1계층). 도착지(하위→상위): 항공기 착륙 및 하기(1계층) → 입국 심사 및 보안 통과(2계층) → 수하물 수취 및 공항 퇴장(3계층)으로 양방향 대칭 임무(제1원칙)와 대응 계층의 동일 객체(제2원칙)가 성립합니다.',
    },
    {
      code: 'P-5',
      question: '시나리오 2에서 Maria가 Ann에게 통신을 수행할 때, (a) Maria 측에서 1계층이 2계층에 제공하는 서비스와 (b) Ann 측에서 1계층이 2계층에 제공하는 서비스는 각각 무엇인가?',
      solution: '(a) Maria 측에서는 2계층이 만든 암호문을 받아 우편함(전송 매체)을 통해 물리적으로 발송하는 서비스를 제공합니다. (b) Ann 측에서는 우편함으로부터 물리적 편지를 수신하여 암호문을 추출한 뒤 2계층(복호화 계층)으로 올려보내는 서비스를 제공합니다.',
    },
  ],
  LabComponent: LayeringPrincipleLab,
};