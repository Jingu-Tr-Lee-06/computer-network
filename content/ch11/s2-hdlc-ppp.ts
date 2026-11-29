import { SectionModule } from '../types';

export const s11_2: SectionModule = {
  id: '11.2',
  sectionNum: '11.3 ~ 11.4',
  title: 'HDLC 및 점대점 프로토콜 (PPP)',
  lead: '현대 모든 비트 중심 데이터 링크 프로토콜의 기초가 된 HDLC와, 인터넷에서 가정용 라우터와 ISP 간 점대점 연결에 가장 널리 쓰이는 PPP의 프레임 및 제어 프로토콜을 학습합니다.',
  subsections: [
    {
      subNum: '11.3.1 ~ 11.3.2',
      title: 'HDLC 구성 모드와 3가지 프레임 유형 (I · S · U 프레임)',
      paragraphs: [
        '하이레벨 데이터 링크 제어(HDLC)는 주국(Primary)과 종속국(Secondary)이 명령/응답을 주고받는 정규 응답 모드(NRM: 불균형 구성)와 두 지국이 대등하게 동작하는 비동기 균형 모드(ABM: 균형 구성, 현재 주로 사용)를 정의합니다.',
        'HDLC는 제어(Control) 필드의 첫 1~2비트에 따라 세 가지 프레임 형식으로 구분됩니다.',
      ],
      table: {
        headers: ['HDLC 프레임 유형', '제어 필드 시작 비트', '주요 역할 및 제어 정보'],
        rows: [
          ['정보 프레임 (I-Frame)', '0 (첫 비트 0)', '사용자 데이터(정보) 전송 및 피기배킹(Piggybacking) 제어 정보(N(S), N(R)) 포함'],
          ['감시 프레임 (S-Frame)', '10 (첫 2비트 10)', '데이터 없이 흐름 및 오류 제어만 수행: RR(수신 준비), RNR(수신 불가), REJ(거부/Go-Back-N), SREJ(선택적 거부)'],
          ['무번호 프레임 (U-Frame)', '11 (첫 2비트 11)', '링크 자체의 시스템 관리 및 연결 설정/해제 제어 명령 교환'],
        ],
      },
    },
    {
      subNum: '11.4.1 ~ 11.4.4',
      title: 'PPP 프레임 형식, 전이 단계 및 다중화 (LCP · PAP/CHAP · NCP/IPCP)',
      paragraphs: [
        'PPP(Point-to-Point Protocol)는 바이트 중심 프로토콜로서 모든 프레임이 플래그(01111110 = 0x7E), 고정 주소(11111111 = 0xFF), 고정 제어(00000011 = 0x03) 필드를 가지며, 오직 한 가지 프레임 형식만 사용하되 1~2바이트 프로토콜(Protocol) 필드 값으로 다양한 상위 제어 및 네트워크 패킷을 다중화합니다.',
        'PPP 연결은 정지(Dead) → 설정(Establish, LCP 협상) → 인증(Authenticate, 선택) → 네트워크(Network, NCP/IPCP 구성) → 열림(Open, 데이터 전송) → 해제(Terminate) 단계를 거칩니다.',
      ],
      table: {
        headers: ['PPP 다중화 프로토콜', '프로토콜 필드 값', '핵심 기능'],
        rows: [
          ['LCP (Link Control Protocol)', '0xC021', '링크 설정, 유지, 옵션(최대 프레임 크기, 인증 방식 등) 협상 및 해제'],
          ['PAP (Password Auth Protocol)', '0xC023', '2단계 평문(ID/비밀번호) 단방향 인증 (보안 취약)'],
          ['CHAP (Challenge Handshake Auth)', '0xC223', '3단계 도전자(Challenge) 해시 응답 인증 (비밀번호를 회선으로 보내지 않아 안전)'],
          ['IPCP (IP Control Protocol)', '0x8021', '네트워크층 IP 연결 설정·종료 및 동적 IP 주소 할당 협상'],
          ['IPv4 사용자 데이터그램', '0x0021', '실제 네트워크층 IP 패킷 데이터 전송 (OSI 네트워크층 데이터는 0x0023)'],
        ],
      },
    },
  ],
  examples: [
    {
      title: '예제 (심화문제 P-12) — PPP 통신에서 교환되는 총 프레임 수 계산',
      problem: '주택에서 컴퓨터가 ISP로 네트워크층 패킷 10개를 PPP를 통해 보내고 연결을 종료할 때, (a) 인증을 사용하지 않는 경우와 (b) CHAP 인증을 사용하는 경우 교환되는 최소 프레임 수는 각각 몇 개인가?',
      solutionSteps: [
        '1. 링크 설정(LCP): Configure-Request(1) + Configure-Ack(1) = 2 프레임.',
        '2. 인증 단계: (a) 인증 미사용 시 0 프레임, (b) CHAP 사용 시 Challenge(1) + Response(1) + Success(1) = 3 프레임.',
        '3. 네트워크 구성(IPCP): Configure-Request(1) + Configure-Ack(1) = 2 프레임.',
        '4. 데이터 전송: IP 패킷 10개 = 10 프레임 (종료 시 IPCP 종료 2프레임 선택적 포함 가능).',
        '5. 링크 종료(LCP): Terminate-Request(1) + Terminate-Ack(1) = 2 프레임.',
      ],
      answer: '(a) 인증 미사용 시 2 + 0 + 2 + 10 + 2 = 16 프레임(IPCP 종료 포함 시 18 프레임), (b) CHAP 사용 시 19 프레임(IPCP 종료 포함 시 21 프레임)이 교환됩니다.',
    },
  ],
};