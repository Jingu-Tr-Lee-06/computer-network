'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function HttpRttLab() {
  const [objects, setObjects] = useState(4);
  const [mode, setMode] = useState<'NON_PERSISTENT' | 'PERSISTENT_SEQ' | 'PERSISTENT_PIPE'>('PERSISTENT_PIPE');

  // 기본 HTML(2 RTT: TCP 연결 1 RTT + 요청/수신 1 RTT) + 추가 객체 N개
  const totalRtt =
    mode === 'NON_PERSISTENT'
      ? 2 * (1 + objects)
      : mode === 'PERSISTENT_SEQ'
      ? 2 + objects
      : 2 + 1;

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 26.1] HTTP CONNECTION MODES & TOTAL RTT CALCULATOR (기본 HTML + 참조 객체 {objects}개)
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>참조 객체 수(N):</span>
          {[1, 2, 4, 8].map((n) => (
            <button
              key={n}
              onClick={() => setObjects(n)}
              className={`w-6 h-6 border ${
                objects === n ? 'border-neutral-900 bg-neutral-900 text-white font-bold' : 'border-neutral-200'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
        <button
          onClick={() => setMode('NON_PERSISTENT')}
          className={`px-2.5 py-1 border ${
            mode === 'NON_PERSISTENT' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
          }`}
        >
          비지속 연결 (HTTP/1.0: 2(N+1) RTT)
        </button>
        <button
          onClick={() => setMode('PERSISTENT_SEQ')}
          className={`px-2.5 py-1 border ${
            mode === 'PERSISTENT_SEQ' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
          }`}
        >
          지속 · 비파이프라이닝 (2 + N RTT)
        </button>
        <button
          onClick={() => setMode('PERSISTENT_PIPE')}
          className={`px-2.5 py-1 border ${
            mode === 'PERSISTENT_PIPE' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
          }`}
        >
          지속 · 파이프라이닝 (HTTP/1.1: 3 RTT)
        </button>
      </div>

      <div className="p-3 bg-neutral-900 text-white font-mono text-xs flex justify-between items-center">
        <span>
          {mode === 'NON_PERSISTENT' && `매 객체마다 TCP 3-Way Handshake 반복 → 2 × (1 + ${objects})`}
          {mode === 'PERSISTENT_SEQ' && `단일 TCP 연결 유지, 한 번에 1개씩 순차 요청 → 2 + ${objects}`}
          {mode === 'PERSISTENT_PIPE' && `단일 TCP 연결 유지 + ${objects}개 객체 요청 일괄 파이프라이닝 → 2 + 1`}
        </span>
        <strong className="text-base text-emerald-400">총 소요 지연 = {totalRtt} RTT</strong>
      </div>
    </div>
  );
}

export const s26_1: SectionModule = {
  id: '26.1',
  sectionNum: '26.1',
  title: '월드 와이드 웹(WWW) 및 HTTP 프로토콜',
  lead: 'HTTP(HyperText Transfer Protocol)는 웹 클라이언트(브라우저)와 웹 서버 간에 하이퍼미디어 문서를 교환하기 위한 응용 계층 프로토콜로, TCP 포트 80번(HTTPS는 443번)을 사용합니다.',
  subsections: [
    {
      subNum: '26.1.1 ~ 26.1.3',
      title: 'URL 구조, 비지속 대 지속 연결 및 HTTP 요청/응답 메시지',
      paragraphs: [
        '웹 자원의 위치를 식별하는 URL은 [프로토콜://호스트명:포트/경로] 형식으로 구성됩니다. HTTP/1.0의 비지속 연결(Non-Persistent Connection)은 객체 하나를 전송할 때마다 TCP 연결을 새로 맺고 끊어 객체당 2 RTT가 소모되지만, HTTP/1.1의 지속 연결(Persistent Connection)은 단일 TCP 세션을 유지한 채 후속 객체들을 연속 전송합니다.',
        'HTTP는 서버가 이전 클라이언트의 요청 이력을 기억하지 않는 무상태(Stateless) 프로토콜이므로, 사용자 인증 상태나 장바구니를 유지하기 위해 응답 헤더의 Set-Cookie와 후속 요청 헤더의 Cookie를 사용하는 쿠키(Cookie) 메커니즘과 프록시 서버(Web Cache)를 활용합니다.',
      ],
      table: {
        headers: ['HTTP 메서드 / 상태 코드', '의미 및 동작'],
        rows: [
          ['GET / HEAD', 'GET: 지정된 URL의 자원 요청 / HEAD: 본문(Body) 없이 응답 헤더 메타데이터만 요청'],
          ['POST / PUT / DELETE', 'POST: 서버 처리용 입력 데이터 전송 / PUT: 지정 URL에 자원 업로드 / DELETE: 자원 삭제'],
          ['200 OK / 301 Moved Permanently', '200: 요청 성공 및 본문 반환 / 301: 요청 객체가 새 Location 헤더 URL로 영구 이동됨'],
          ['400 Bad Request / 404 Not Found', '400: 클라이언트 구문 오류 / 404: 요청한 문서가 서버에 존재하지 않음'],
          ['500 Internal Server Error / 503', '500: 서버 내부 실행 오류 / 503: 서버 과부하 또는 점검으로 일시 서비스 불가'],
        ],
      },
      formula: '비지속 연결 총 지연 = 2(N + 1) RTT   |   지속(순차) = (2 + N) RTT   |   지속(파이프라이닝) = 3 RTT',
    },
  ],
  LabComponent: HttpRttLab,
};