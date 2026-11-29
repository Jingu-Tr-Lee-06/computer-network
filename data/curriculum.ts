export interface ChapterItem {
  id: string;
  num: string;
  title: string;
  tag: string;
}

export interface PartGroup {
  part: string;
  title: string;
  chapters: ChapterItem[];
}

export const CURRICULUM: PartGroup[] = [
  {
    part: 'Part I',
    title: '개요 (Overview)',
    chapters: [
      { id: 'ch1', num: 'Ch.01', title: '네트워크 토폴로지 & 통신 방식', tag: 'Topology' },
      { id: 'ch2', num: 'Ch.02', title: '프로토콜 계층화 및 캡슐화', tag: 'Encapsulation' },
    ],
  },
  {
    part: 'Part II',
    title: '물리 계층 (Physical Layer)',
    chapters: [
      { id: 'ch3', num: 'Ch.03', title: '푸리에 고조파 신호 합성기', tag: 'Signals' },
      { id: 'ch4', num: 'Ch.04', title: '회선 부호화 (Line Coding) 파형', tag: 'Digital' },
      { id: 'ch5', num: 'Ch.05', title: 'ASK / FSK / PSK / QAM 변조', tag: 'Analog' },
      { id: 'ch6', num: 'Ch.06', title: '다중화 (FDM / TDM / CDMA)', tag: 'Multiplexing' },
      { id: 'ch7', num: 'Ch.07', title: '전송 매체 감쇠(dB) & 광섬유 굴절', tag: 'Media' },
      { id: 'ch8', num: 'Ch.08', title: '회선 교환 vs 패킷 교환 지연 비교', tag: 'Switching' },
    ],
  },
  {
    part: 'Part III',
    title: '데이터 링크 계층 (Data Link Layer)',
    chapters: [
      { id: 'ch9', num: 'Ch.09', title: '단대단 링크 계층 주소 변환', tag: 'Addressing' },
      { id: 'ch10', num: 'Ch.10', title: 'CRC 다항식 나눗셈 & 해밍 코드', tag: 'Error Control' },
      { id: 'ch11', num: 'Ch.11', title: 'ARQ 흐름 제어 & HDLC 프레임', tag: 'DLC' },
      { id: 'ch12', num: 'Ch.12', title: 'ALOHA & CSMA/CD 충돌 실험', tag: 'MAC' },
      { id: 'ch13', num: 'Ch.13', title: '유선 LAN: 이더넷 프레임 & 세대 비교', tag: 'Ethernet' },
      { id: 'ch14', num: 'Ch.14', title: '블루투스 피코넷 & FHSS 슬롯', tag: 'Bluetooth' },
      { id: 'ch15', num: 'Ch.15', title: '무선 LAN: CSMA/CA & 숨겨진 터미널', tag: 'Wi-Fi' },
      { id: 'ch16', num: 'Ch.16', title: '기타 무선망: 셀룰러 주파수 재사용 & 위성', tag: 'Cellular/Sat' },
      { id: 'ch17', num: 'Ch.17', title: '스위치 MAC 학습 & STP 루프 방지', tag: 'Switching' },
    ],
  },
  {
    part: 'Part IV',
    title: '네트워크 계층 (Network Layer)',
    chapters: [
      { id: 'ch18', num: 'Ch.18', title: 'IPv4 서브네팅 & CIDR 비트 맵', tag: 'IPv4' },
      { id: 'ch19', num: 'Ch.19', title: 'ARP 캐시 & NAT 변환 테이블', tag: 'ARP/NAT' },
      { id: 'ch20', num: 'Ch.20', title: '유니캐스트 라우팅 (DV vs LS)', tag: 'Routing' },
      { id: 'ch21', num: 'Ch.21', title: '멀티캐스트 라우팅 (RPF & Pruning)', tag: 'Multicast' },
      { id: 'ch22', num: 'Ch.22', title: 'IPv6 헤더 & 듀얼 스택 터널링', tag: 'IPv6' },
    ],
  },
  {
    part: 'Part V',
    title: '전송 계층 (Transport Layer)',
    chapters: [
      { id: 'ch23', num: 'Ch.23', title: '전송층 소개 & UDP 의사헤더 체크섬', tag: 'UDP/Ports' },
      { id: 'ch24_fsm', num: 'Ch.24', title: 'TCP 3-Way Handshake 상태 머신', tag: 'TCP FSM' },
      { id: 'ch24_cc', num: 'Ch.24', title: 'TCP 혼잡 제어 (cwnd) 시뮬레이터', tag: 'Congestion' },
    ],
  },
  {
    part: 'Part VI',
    title: '응용 계층 (Application Layer)',
    chapters: [
      { id: 'ch25', num: 'Ch.25', title: '소켓 API (반복적 vs 병행 서버)', tag: 'Sockets' },
      { id: 'ch26_dns', num: 'Ch.26', title: 'DNS 반복/재귀 질의 & 캐싱', tag: 'DNS' },
      { id: 'ch26_http', num: 'Ch.27', title: 'HTTP 비지속/지속 연결 & SNMP OID', tag: 'HTTP/SNMP' },
      { id: 'ch28', num: 'Ch.28', title: '허프만 트리 & 스트리밍 지터 버퍼', tag: 'Multimedia' },
      { id: 'ch29', num: 'Ch.29', title: 'P2P Chord DHT 링 라우팅', tag: 'P2P' },
    ],
  },
  {
    part: 'Part VII',
    title: '보안 및 QoS (Security & QoS)',
    chapters: [
      { id: 'ch30', num: 'Ch.30', title: '리키 버킷 vs 토큰 버킷 트래픽 셰이핑', tag: 'QoS' },
      { id: 'ch31', num: 'Ch.31', title: 'RSA 공개키 & 블록 암호 (ECB/CBC)', tag: 'Cryptography' },
      { id: 'ch32', num: 'Ch.32', title: 'IPSec (전송/터널 모드) & 방화벽 ACL', tag: 'NetSec' },
    ],
  },
];