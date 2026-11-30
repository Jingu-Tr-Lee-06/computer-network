'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function JitterBufferLab() {
  const [playbackDelayMs, setPlaybackDelayMs] = useState(45);
  const arrivals = [
    { pkt: 1, tx: 0, netDelay: 20 },
    { pkt: 2, tx: 20, netDelay: 55 }, // 높은 지터 발생 (도착 시각 75ms)
    { pkt: 3, tx: 40, netDelay: 25 }, // 도착 시각 65ms
    { pkt: 4, tx: 60, netDelay: 30 }, // 도착 시각 90ms
  ];

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 28.3] REAL-TIME STREAMING PLAYBACK BUFFER & JITTER ABSORPTION
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>재생 버퍼 지연 (Playback Offset): {playbackDelayMs} ms</span>
          <input
            type="range"
            min={20}
            max={80}
            step={5}
            value={playbackDelayMs}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setPlaybackDelayMs(Number(e.target.value))}
            className="w-28 accent-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 font-mono text-xs">
        {arrivals.map((a) => {
          const arrivalTime = a.tx + a.netDelay;
          const deadline = a.tx + playbackDelayMs;
          const onTime = arrivalTime <= deadline;
          return (
            <div
              key={a.pkt}
              className={`p-3 border ${
                onTime ? 'border-emerald-300 bg-emerald-50/40' : 'border-red-300 bg-red-50/60'
              }`}
            >
              <div className="font-bold text-neutral-900">Packet #{a.pkt} (송신 {a.tx}ms)</div>
              <div className="text-[11px] mt-1">실제 도착: {arrivalTime} ms</div>
              <div className="text-[11px]">재생 마감: {deadline} ms</div>
              <div className={`mt-1.5 font-bold ${onTime ? 'text-emerald-700' : 'text-red-600'}`}>
                {onTime ? '정상 재생 (OK)' : '마감 초과 폐기 (DROP)'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const s28_2: SectionModule = {
  id: '28.2',
  sectionNum: '28.3 ~ 28.5',
  title: '실시간 스트리밍, RTP · RTCP 및 인터넷 전화 시그널링 (SIP · H.323)',
  lead: '실시간 오디오·비디오 트래픽은 약간의 패킷 손실에는 강인하지만 지연(Delay)과 지연 변동(Jitter)에는 매우 민감합니다. 이를 지원하는 재생 버퍼, RTP/RTCP, SIP 표준을 학습합니다.',
  subsections: [
    {
      subNum: '28.3 ~ 28.4',
      title: '재생 버퍼(Playback Buffer) 및 실시간 전송 프로토콜 (RTP · RTCP)',
      paragraphs: [
        '네트워크의 가변적인 큐잉 지연으로 인해 패킷 도착 간격이 불규칙해지는 지터(Jitter)를 흡수하기 위해, 수신측은 첫 패킷 도착 즉시 재생하지 않고 일정 시간(Playback Delay) 동안 재생 버퍼에 패킷을 모은 뒤 타임스탬프 간격대로 균일하게 재생합니다.',
        'RTP(Real-Time Transport Protocol)는 UDP 위에서 동작하며 실시간 미디어 재생에 필수적인 32비트 타임스탬프(동기화 및 지터 계산용), 16비트 순서 번호(손실 감지 및 순서 재정렬용), 페이로드 유형(Payload Type: 인코딩 코덱 식별)을 제공합니다. 쌍을 이루는 RTCP(RTP Control Protocol)는 패킷 손실률, 지터, 수신자 품질 보고서(SR/RR)를 주기적으로 교환하여 송신측이 비트 전송률을 동적으로 조절하도록 돕습니다(RTP는 짝수 UDP 포트, RTCP는 바로 다음 홀수 UDP 포트 사용).',
      ],
    },
    {
      subNum: '28.5',
      title: '인터넷 전화(VoIP) 세션 시그널링: SIP 대 H.323',
      paragraphs: [
        '실시간 음성/화상 통화를 시작하기 전 상대방의 현재 IP 주소를 찾고 코덱을 협상하며 통화를 설정·종료하는 제어 프로토콜이 필요합니다.',
      ],
      bullets: [
        { label: 'SIP (Session Initiation Protocol)', text: 'IETF가 제정한 HTTP와 유사한 텍스트 기반의 경량 시그널링 프로토콜(UDP/TCP 포트 5060). INVITE, ACK, BYE 등의 메시지와 등록 서버(Registrar), 프록시 서버, 리다이렉트 서버를 사용해 사용자 위치 추적 및 통화 연결을 수행합니다.' },
        { label: 'H.323', text: 'ITU-T가 제정한 포괄적인 멀티미디어 통신 표준으로, 게이트웨이(전화망 연동)와 게이트키퍼(주소 변환 및 대역폭 관리)를 중심으로 동작합니다.' },
      ],
    },
  ],
  LabComponent: JitterBufferLab,
};