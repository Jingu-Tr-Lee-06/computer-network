import { SectionModule } from '../types';

export const s20_2: SectionModule = {
  id: '20.2',
  sectionNum: '20.3',
  title: '인터넷 유니캐스트 라우팅 프로토콜 (RIP · OSPF · BGP)',
  lead: '거대한 인터넷은 자율 시스템(AS: Autonomous System) 단위로 계층화되어 있으며, AS 내부 라우팅(IGP: RIP, OSPF)과 AS 간 외부 라우팅(EGP: BGP) 프로토콜이 역할 분담을 수행합니다.',
  subsections: [
    {
      subNum: '20.3.1 ~ 20.3.3',
      title: 'RIP · OSPF · BGP 핵심 사양 및 캡슐화 계층 비교',
      paragraphs: [
        'RIP는 홉 수(Hop Count)를 메트릭으로 사용하며 최대 홉 수를 15로 제한합니다(16은 무한대 ∞로 간주하여 소규모 네트워크에만 적합).',
        'OSPF는 대규모 AS를 여러 영역(Area)으로 분할하고 백본 영역(Area 0)을 통해 연결함으로써 LSP 플러딩 범위를 제한해 확장성을 높였으며, Hello, DBD, LSR, LSU, LSAck의 5가지 패킷을 사용합니다.',
        'BGP(Border Gateway Protocol)는 서로 다른 AS 간의 경계 라우터(eBGP) 및 AS 내부(iBGP)에서 경로 벡터 알고리즘으로 도달 가능성(Reachability) 정보를 교환하며, 신뢰성 보장을 위해 전송층 TCP(포트 179)를 사용합니다.',
      ],
      table: {
        headers: ['프로토콜', '적용 범위', '기반 알고리즘', '경로 메트릭', '캡슐화 위치 (전송 수단)'],
        rows: [
          ['RIP (v1 / v2)', 'AS 내부 (IGP)', '거리 벡터 (Distance Vector)', '홉 수 (Hop Count, 최대 15)', 'UDP 포트 520번'],
          ['OSPF (v2 / v3)', 'AS 내부 (IGP)', '링크 상태 (Link State / Dijkstra)', '관리자 지정 비용 (대역폭 반비례 등)', 'IPv4 데이터그램 직접 캡슐화 (Protocol = 89)'],
          ['BGP (BGP-4)', 'AS 간 (EGP)', '경로 벡터 (Path Vector)', '관리자 정책 (Policy) + AS_PATH 속성', 'TCP 포트 179번'],
        ],
      },
    },
  ],
};