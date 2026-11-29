import { SectionModule } from '../types';

export const s19_2: SectionModule = {
  id: '19.2',
  sectionNum: '19.2 ~ 19.3',
  title: 'ICMPv4 (오류 보고 · 질의 · 디버깅 도구) 및 이동 IP (Mobile IP)',
  lead: 'IP의 비신뢰성과 오류 보고 부재를 보완하는 ICMPv4의 메시지 유형과 Ping/Traceroute 동작 원리, 그리고 호스트 이동 시에도 기존 IP 주소를 유지하는 이동 IP(Mobile IP)를 학습합니다.',
  subsections: [
    {
      subNum: '19.2.1 ~ 19.2.3',
      title: 'ICMPv4 메시지 분류 (오류 보고 vs. 질의) 및 Ping · Traceroute 원리',
      paragraphs: [
        'ICMPv4는 IP 데이터그램에 캡슐화되어 전송되며, 오류 보고 메시지(Error-Reporting)와 질의 메시지(Query)로 나뉩니다. 무한 루프를 방지하기 위해 ICMP 오류 메시지에 대해서는 다시 ICMP 오류 메시지를 생성하지 않으며, 단편화된 패킷은 첫 번째 단편(Offset = 0)에 대해서만 오류를 보고합니다.',
      ],
      table: {
        headers: ['분류', '주요 메시지 유형 (Type)', '발생 원인 및 디버깅 활용'],
        rows: [
          ['오류 보고 (Error)', '목적지 도달 불가 (Type 3)', '라우팅 경로 부재, 포트 비활성화, 또는 DF=1인데 MTU 초과로 단편화 불가 시 발생'],
          ['오류 보고 (Error)', '발신지 억제 (Type 4) / 시간 초과 (Type 11)', '혼잡 완화(폐기 예정) 또는 TTL이 0이 되어 폐기될 때(Traceroute가 이를 이용해 경로 추적)'],
          ['오류 보고 (Error)', '매개변수 문제 (Type 12) / 재지정 (Type 5)', 'IP 헤더 필드 오류(Type 12) 또는 더 나은 경로의 라우터 안내(Redirect, Type 5)'],
          ['질의 (Query)', '에코 요청 / 응답 (Type 8 / Type 0)', '대상 호스트의 생존 여부와 왕복 시간(RTT)을 측정하는 Ping 도구가 사용'],
          ['질의 (Query)', '타임스탬프 요청 / 응답 (Type 13 / Type 14)', '두 시스템 간의 왕복 지연 측정 및 시계 동기화 검증'],
        ],
      },
    },
    {
      subNum: '19.3.1 ~ 19.3.4',
      title: '이동 IP (Mobile IP): 두 가지 주소, 에이전트 및 삼각 라우팅 비효율성',
      paragraphs: [
        '이동 호스트(Mobile Host)가 외부 네트워크로 이동하더라도 기존 TCP 연결과 영구적인 홈 주소(Home Address)를 유지하기 위해 이동 IP는 외부 에이전트(FA)로부터 임시 의탁 주소(CoA: Care-of Address)를 추가로 할당받습니다.',
        '동작은 (1) 에이전트 발견(Agent Discovery), (2) 홈 에이전트(HA)에 CoA 등록(Registration), (3) 데이터 전송(원격 호스트 → HA → IP-in-IP 터널링으로 CoA 전송)의 3단계를 거칩니다. 이때 원격 호스트가 같은 네트워크에 있는 이동 호스트에게 보낼 때도 반드시 멀리 떨어진 홈 에이전트(HA)를 경유해야 하는 삼각 라우팅(Triangle Routing / 이중 횡단) 비효율성이 발생합니다.',
      ],
    },
  ],
};