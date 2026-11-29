'use client';

import React, { useState } from 'react';

export default function Ch25SocketSim() {
  const [serverType, setServerType] = useState<'CONCURRENT' | 'ITERATIVE'>('CONCURRENT');

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Chapter 25 — Client-Server Socket API (Iterative vs. Concurrent Server)
            </span>
            <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
              TCP 소켓 생명주기 및 반복적/병행 서버 프로세스 구조
            </h3>
          </div>

          <div className="flex gap-1.5 font-mono text-xs">
            <button
              onClick={() => setServerType('CONCURRENT')}
              className={`px-3 py-1 border ${
                serverType === 'CONCURRENT' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              CONCURRENT TCP SERVER
            </button>
            <button
              onClick={() => setServerType('ITERATIVE')}
              className={`px-3 py-1 border ${
                serverType === 'ITERATIVE' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              ITERATIVE SERVER
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="border border-neutral-200 p-3.5 bg-[#FCFCFD] space-y-1.5">
            <div className="text-[10px] text-neutral-400">SOCKET SYSTEM CALL SEQUENCE</div>
            <div className="p-2 bg-white border border-neutral-200">1. Server: <strong>socket() → bind(:80) → listen()</strong></div>
            <div className="p-2 bg-white border border-neutral-200">2. Client: <strong>socket() → connect(Server:80)</strong></div>
            <div className="p-2 bg-blue-50 border border-blue-200 text-blue-950 font-semibold">
              3. Server: <strong>connSock = accept()</strong> (연결 전용 새 소켓 반환)
            </div>
            <div className="p-2 bg-white border border-neutral-200">4. Both: <strong>send() / recv() → close()</strong></div>
          </div>

          <div className="border border-neutral-200 p-3.5 bg-white flex flex-col justify-between">
            <div>
              <div className="text-[10px] text-neutral-400 mb-2">ACTIVE SERVER ARCHITECTURE</div>
              {serverType === 'CONCURRENT' ? (
                <div className="space-y-2">
                  <div className="p-2 bg-neutral-900 text-white font-bold">Parent Process (Listening Socket :80)</div>
                  <div className="pl-4 border-l-2 border-blue-600 space-y-1.5">
                    <div className="p-1.5 bg-blue-50 border border-blue-200">Child #1 (fork) ↔ Client A (동시 처리)</div>
                    <div className="p-1.5 bg-blue-50 border border-blue-200">Child #2 (fork) ↔ Client B (동시 처리)</div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="p-2 bg-neutral-900 text-white font-bold">Single Process Queue (FIFO)</div>
                  <div className="p-2 bg-amber-50 border border-amber-200 text-amber-900">
                    Client A 처리 중 → Client B는 큐에서 대기(Blocking)
                  </div>
                </div>
              )}
            </div>
            <p className="font-sans text-[11px] text-neutral-600 mt-3">
              {serverType === 'CONCURRENT'
                ? 'TCP 병행 서버는 부모 프로세스가 연결 수락(accept)만 전담하고, 실제 데이터 송수신은 자식 프로세스/스레드에 위임합니다.'
                : '반복적 서버는 한 번에 하나의 클라이언트 요청만 순차 처리하므로 처리 시간이 긴 작업에서는 대기 지연이 발생합니다.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}