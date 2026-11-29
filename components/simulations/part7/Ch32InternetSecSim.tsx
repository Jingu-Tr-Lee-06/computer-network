'use client';

import React, { useState } from 'react';

export default function Ch32InternetSecSim() {
  const [ipsecMode, setIpsecMode] = useState<'TUNNEL' | 'TRANSPORT'>('TUNNEL');
  const [testPort, setTestPort] = useState<number>(23); // 23: Telnet(차단 대상), 443: HTTPS(허용)

  const aclRules = [
    { rule: 1, action: 'DENY', proto: 'TCP', port: 23, desc: '평문 원격 접속(Telnet) 차단' },
    { rule: 2, action: 'PERMIT', proto: 'TCP', port: 443, desc: 'HTTPS 웹 트래픽 허용' },
    { rule: 3, action: 'PERMIT', proto: 'TCP', port: 22, desc: 'SSH 보안 접속 허용' },
    { rule: 4, action: 'DENY', proto: 'ANY', port: 0, desc: 'Default Deny (나머지 전체 차단)' },
  ];

  const matchedRule = aclRules.find((r) => r.port === testPort) || aclRules[3];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6 select-none">
      <div className="w-full max-w-4xl border border-neutral-200 bg-white p-6 space-y-6">
        {/* 상단: IPSec Transport vs Tunnel Mode */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Chapter 32 — IPSec (Transport vs. Tunnel Mode) & Packet-Filter Firewall
              </span>
              <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                IPSec ESP 캡슐화 구조 및 방화벽 ACL 패킷 필터링
              </h3>
            </div>

            <div className="flex gap-1.5 font-mono text-xs">
              <button
                onClick={() => setIpsecMode('TUNNEL')}
                className={`px-3 py-1 border ${
                  ipsecMode === 'TUNNEL' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
                }`}
              >
                IPSEC TUNNEL MODE (VPN)
              </button>
              <button
                onClick={() => setIpsecMode('TRANSPORT')}
                className={`px-3 py-1 border ${
                  ipsecMode === 'TRANSPORT' ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
                }`}
              >
                IPSEC TRANSPORT MODE
              </button>
            </div>
          </div>

          <div className="flex flex-wrap border border-neutral-900 font-mono text-xs text-center">
            {ipsecMode === 'TUNNEL' && (
              <div className="px-3 py-2.5 bg-neutral-900 text-white font-bold border-r border-neutral-700">
                New IP Header (GW1→GW2)
              </div>
            )}
            <div className="px-3 py-2.5 bg-blue-600 text-white font-bold border-r border-blue-500">
              ESP Header
            </div>
            <div className="px-3 py-2.5 bg-blue-50 text-blue-950 font-semibold border-r border-blue-200">
              {ipsecMode === 'TUNNEL' ? 'Original IP Header (암호화됨)' : 'Original IP Header (비암호화)'}
            </div>
            <div className="flex-1 px-3 py-2.5 bg-blue-50 text-blue-950 font-bold border-r border-blue-200">
              TCP/UDP + Payload (암호화)
            </div>
            <div className="px-3 py-2.5 bg-emerald-50 text-emerald-900 font-semibold">
              ESP Trailer + Auth (ICV)
            </div>
          </div>
        </div>

        {/* 하단: 패킷 필터 방화벽 ACL 테스트 */}
        <div className="pt-4 border-t border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
            <span className="font-semibold text-neutral-800">STATELESS PACKET-FILTER FIREWALL (ACL)</span>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500">TEST DST PORT:</span>
              {[23, 22, 443, 8080].map((pt) => (
                <button
                  key={pt}
                  onClick={() => setTestPort(pt)}
                  className={`px-2.5 py-1 border ${
                    testPort === pt ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
                  }`}
                >
                  :{pt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs items-center">
            <div className="md:col-span-8 border border-neutral-200 divide-y divide-neutral-100">
              {aclRules.map((r) => {
                const isHit = matchedRule.rule === r.rule;
                return (
                  <div
                    key={r.rule}
                    className={`px-3 py-1.5 flex justify-between ${
                      isHit ? 'bg-blue-50 font-bold text-blue-950' : 'text-neutral-500'
                    }`}
                  >
                    <span>#{r.rule} {r.action} {r.proto} {r.port > 0 ? `Port ${r.port}` : '*'}</span>
                    <span className="font-sans text-[11px]">{r.desc}</span>
                  </div>
                );
              })}
            </div>

            <div
              className={`md:col-span-4 p-4 border text-center ${
                matchedRule.action === 'PERMIT'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-red-300 bg-red-50 text-red-700'
              }`}
            >
              <div className="text-[10px]">PACKET VERDICT (Port :{testPort})</div>
              <div className="text-base font-bold mt-1">{matchedRule.action}</div>
              <div className="font-sans text-[11px] mt-1">Matched Rule #{matchedRule.rule}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}