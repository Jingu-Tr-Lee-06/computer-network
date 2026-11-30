'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function BucketShapingLab() {
  const [leakyQueue, setLeakyQueue] = useState(2);
  const [leakyDropped, setLeakyDropped] = useState(0);
  const [tokens, setTokens] = useState(4);
  const [tokenPassed, setTokenPassed] = useState(0);
  const [tokenDropped, setTokenDropped] = useState(0);

  const leakyCap = 8;
  const leakyOutRate = 2; // 틱당 2패킷 고정 방출
  const tokenCap = 8;
  const tokenAddRate = 2; // 틱당 2토큰 보충

  const injectBurst = () => {
    const burst = 5;
    // 리키 버킷: 버퍼 초과분 즉시 폐기
    const nextLeaky = leakyQueue + burst;
    if (nextLeaky > leakyCap) {
      setLeakyDropped((d) => d + (nextLeaky - leakyCap));
      setLeakyQueue(leakyCap);
    } else {
      setLeakyQueue(nextLeaky);
    }

    // 토큰 버킷: 보유 토큰 수만큼 즉시 버스트 통과, 부족분 폐기(폴리싱 기준)
    const pass = Math.min(burst, tokens);
    setTokens((t) => t - pass);
    setTokenPassed((p) => p + pass);
    if (burst > pass) {
      setTokenDropped((d) => d + (burst - pass));
    }
  };

  const advanceTick = () => {
    setLeakyQueue((q) => Math.max(0, q - leakyOutRate));
    setTokens((t) => Math.min(tokenCap, t + tokenAddRate));
  };

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 30.2] LEAKY BUCKET vs. TOKEN BUCKET TRAFFIC SHAPING
        </span>
        <div className="flex gap-1.5 font-mono text-xs">
          <button onClick={injectBurst} className="px-2.5 py-1 bg-blue-600 text-white font-bold">
            +5 PACKETS BURST 유입
          </button>
          <button onClick={advanceTick} className="px-2.5 py-1 bg-neutral-900 text-white font-bold">
            +1 TICK 경과 (방출/토큰충전)
          </button>
          <button
            onClick={() => {
              setLeakyQueue(0);
              setLeakyDropped(0);
              setTokens(4);
              setTokenPassed(0);
              setTokenDropped(0);
            }}
            className="px-2 py-1 border border-neutral-300"
          >
            RESET
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="border border-neutral-200 p-3.5 bg-[#FCFCFD] space-y-2">
          <div className="font-bold text-neutral-900">1. 리키 버킷 (Leaky Bucket — 엄격한 일정 출력률)</div>
          <div>버퍼 점유율: <strong>{leakyQueue} / {leakyCap} pkts</strong> (틱당 최대 {leakyOutRate} pkts만 방출)</div>
          <div className="text-red-600 font-bold">버퍼 오버플로 폐기(Drop): {leakyDropped} pkts</div>
          <p className="font-sans text-[11px] text-neutral-600">
            유휴 시간에 크레딧이 축적되지 않으며, 버스트 트래픽을 일정한 속도의 매끄러운 흐름으로 평활화합니다.
          </p>
        </div>

        <div className="border border-blue-200 p-3.5 bg-blue-50/40 space-y-2">
          <div className="font-bold text-blue-950">2. 토큰 버킷 (Token Bucket — 버스트 전송 허용)</div>
          <div>현재 보유 토큰: <strong>{tokens} / {tokenCap} tokens</strong> (틱당 +{tokenAddRate} tokens 충전)</div>
          <div className="text-emerald-700 font-bold">
            즉시 통과: {tokenPassed} pkts | 토큰 부족 폐기: {tokenDropped} pkts
          </div>
          <p className="font-sans text-[11px] text-neutral-700">
            유휴 시간에 모은 토큰 개수만큼 순간적인 버스트 패킷을 지연 없이 한꺼번에 내보낼 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export const s30_1: SectionModule = {
  id: '30.1',
  sectionNum: '30.1 ~ 30.4',
  title: '서비스 품질 (QoS: 트래픽 셰이핑 · 패킷 스케줄링 · IntServ · DiffServ)',
  lead: '실시간 멀티미디어와 미션 크리티컬 트래픽이 최선형(Best-Effort) 인터넷에서도 안정적인 대역폭과 낮은 지연을 보장받기 위한 QoS 메커니즘과 아키텍처를 학습합니다.',
  subsections: [
    {
      subNum: '30.1 ~ 30.2',
      title: '흐름의 4대 특성, 패킷 스케줄링 및 트래픽 셰이핑 (리키 버킷 vs. 토큰 버킷)',
      paragraphs: [
        '트래픽 흐름(Flow)의 QoS는 신뢰성(Reliability), 지연(Delay), 지터(Jitter), 대역폭(Bandwidth)의 4가지 특성으로 측정됩니다.',
        '라우터 출력 큐에서는 단순 선입선출(FIFO) 대신 중요 트래픽을 먼저 내보내는 우선순위 큐잉(Priority Queuing: 낮은 우선순위 기아 현상 발생 가능)과 클래스별 가중치에 비례해 대역폭을 공정 분배하는 가중 공정 큐잉(WFQ: Weighted Fair Queuing)을 사용합니다. 또한 리키 버킷과 토큰 버킷을 결합하면 버스트 전송을 허용하면서도 최대 전송률을 제한할 수 있습니다.',
      ],
    },
    {
      subNum: '30.3 ~ 30.4',
      title: '인터넷 QoS 두 가지 아키텍처: 통합 서비스(IntServ) 대 차별화 서비스(DiffServ)',
      paragraphs: [
        '인터넷에 QoS를 도입하기 위해 IETF는 두 가지 서로 다른 철학의 모델을 표준화했습니다.',
      ],
      table: {
        headers: ['비교 기준', '통합 서비스 (IntServ / RSVP)', '차별화 서비스 (DiffServ / DSCP)'],
        rows: [
          ['제어 단위', '개별 흐름(Per-Flow) 단위의 세밀한 자원 예약', '트래픽 클래스(Per-Class) 단위의 계층적 우선순위 처리'],
          ['시그널링 프로토콜', 'RSVP(자원 예약 프로토콜)를 이용해 경로 상의 모든 라우터에 대역폭·버퍼 사전 예약', '사전 시그널링 불필요 (IPv4 TOS / IPv6 Traffic Class의 6비트 DSCP 코드만 마킹)'],
          ['상태 유지 여부', '경로 상의 모든 라우터가 수만 개의 흐름 상태(State)를 저장해야 함', '코어 라우터는 무상태(Stateless)로 DSCP 값만 보고 홉별 동작(PHB: EF, AF) 수행'],
          ['확장성 (Scalability)', '백본 코어망에서 흐름 수 폭증 시 상태 저장 오버헤드로 확장성 한계', '코어 라우터 부담이 없어 대규모 인터넷 백본에 매우 뛰어난 확장성 제공'],
        ],
      },
    },
  ],
  LabComponent: BucketShapingLab,
};