'use client';

import React, { useState } from 'react';
import { SectionModule } from '../types';

function PortAndDemuxLab() {
  const [portInput, setPortInput] = useState<number>(443);

  const getPortCategory = (p: number) => {
    if (p >= 0 && p <= 1023) {
      return {
        range: 'Well-Known Ports (0 ~ 1,023)',
        owner: 'IANA 할당 및 통제 (시스템/서버 특권 포트)',
        desc: 'HTTP(80), HTTPS(443), DNS(53), SSH(22), SMTP(25), FTP(20/21) 등 표준 서버 프로세스가 사용합니다.',
      };
    }
    if (p >= 1024 && p <= 49151) {
      return {
        range: 'Registered Ports (1,024 ~ 49,151)',
        owner: 'IANA 등록 (특권 없이 일반 사용자 프로세스 바인딩 가능)',
        desc: 'MySQL(3306), PostgreSQL(5432), HTTP 대체(8080) 등 벤더 및 응용 소프트웨어가 등록해 사용합니다.',
      };
    }
    return {
      range: 'Dynamic / Ephemeral Ports (49,152 ~ 65,535)',
      owner: 'OS 자동 임시 할당 (비공개/단기 포트)',
      desc: '클라이언트 프로세스가 서버에 접속할 때 운영체제가 일시적으로 자동 부여하는 임시 출발지 포트입니다.',
    };
  };

  const info = getPortCategory(portInput);

  return (
    <div className="border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="text-xs font-mono font-bold text-neutral-900">
          [LAB 23.1.2] 16-BIT PORT NUMBER CLASSIFIER & SOCKET PAIR DEMULTIPLEXER
        </span>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span>PORT (0 ~ 65535):</span>
          <input
            type="number"
            min={0}
            max={65535}
            value={portInput}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => setPortInput(Math.min(65535, Math.max(0, Number(e.target.value))))}
            className="px-2 py-1 border border-neutral-300 bg-neutral-50 w-24 select-text"
          />
          {[22, 53, 80, 443, 3306, 54321].map((preset) => (
            <button
              key={preset}
              onClick={() => setPortInput(preset)}
              className={`px-2 py-1 border ${
                portInput === preset ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="border border-blue-200 bg-blue-50/40 p-3">
          <div className="text-[10px] text-blue-700 font-bold">PORT RANGE CLASSIFICATION</div>
          <div className="text-sm font-bold text-blue-950 mt-1">{info.range}</div>
          <div className="text-[11px] text-neutral-700 mt-1">{info.owner}</div>
        </div>
        <div className="border border-neutral-900 bg-neutral-900 text-white p-3">
          <div className="text-[10px] text-neutral-400 font-bold">SOCKET PAIR (4-TUPLE DEMUX KEY)</div>
          <div className="text-xs text-emerald-400 font-bold mt-1">
            (SrcIP: 192.168.1.10, SrcPort: 54321) ↔ (DstIP: 93.184.216.34, DstPort: {portInput})
          </div>
          <p className="font-sans text-[11px] text-neutral-300 mt-1">{info.desc}</p>
        </div>
      </div>
    </div>
  );
}

export const s23_1: SectionModule = {
  id: '23.1',
  sectionNum: '23.1',
  title: '전송층 서비스 (프로세스 대 프로세스 전달 · 포트 번호 · 소켓 주소)',
  lead: '네트워크층(IP)이 발신지 호스트에서 목적지 호스트까지의 전달을 책임진다면, 전송층(Transport Layer)은 호스트 내부에서 실행 중인 특정 응용 프로세스에서 목적지 호스트의 특정 응용 프로세스까지의 논리적 통신을 담당합니다.',
  subsections: [
    {
      subNum: '23.1.1 ~ 23.1.3',
      title: '포트 번호(Port Numbers) 3대 범위, 소켓 주소 및 다중화/역다중화',
      paragraphs: [
        '한 호스트에서 동시에 여러 클라이언트·서버 프로그램이 실행되므로, 전송층은 16비트 부호 없는 정수(0 ~ 65,535)로 표현되는 포트 번호를 사용하여 프로세스를 식별합니다. 클라이언트는 임시(Ephemeral) 포트 번호를 사용하고, 서버는 사전에 약속된 잘 알려진(Well-Known) 포트 번호를 사용합니다.',
        'IP 주소(호스트 식별)와 포트 번호(프로세스 식별)를 결합한 것을 소켓 주소(Socket Address, 예: 200.23.56.8:69)라 합니다. 송신측 전송층이 여러 응용 소켓으로부터 데이터를 수집해 전송 헤더를 붙이는 과정을 다중화(Multiplexing)라 하고, 수신측이 헤더의 포트 번호(TCP의 경우 출발지·목적지 IP 및 포트 4-튜플 전체)를 보고 올바른 수신 소켓으로 배달하는 과정을 역다중화(Demultiplexing)라 합니다.',
      ],
      table: {
        headers: ['포트 범위', '명칭 (Category)', '관리 주체 및 용도'],
        rows: [
          ['0 ~ 1,023', '잘 알려진 포트 (Well-Known Ports)', 'IANA가 할당 및 통제. 표준 서버 데몬 전용 (FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443)'],
          ['1,024 ~ 49,151', '등록된 포트 (Registered Ports)', 'IANA에 중복 방지를 위해 등록 가능. 일반 사용자 권한 프로세스 및 상용/오픈소스 서버가 사용'],
          ['49,152 ~ 65,535', '동적/임시 포트 (Dynamic / Ephemeral)', 'IANA 통제 없음. 클라이언트 프로세스가 통신할 때마다 OS가 자동 할당하는 단기 포트'],
        ],
      },
      formula: '소켓 주소(Socket Address) = (32/128-bit IP 주소, 16-bit 포트 번호)',
    },
  ],
  LabComponent: PortAndDemuxLab,
};