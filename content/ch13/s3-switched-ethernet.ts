import { SectionModule } from '../types';

export const s13_3: SectionModule = {
  id: '13.3',
  sectionNum: '13.2.6',
  title: '허브 · 브리지 · 교환(Switched) 이더넷의 충돌 영역 진화',
  lead: '초기 공유 버스/허브 기반 이더넷이 브리지와 L2 스위치를 거쳐 각 포트가 독립된 대역폭과 전이중 무충돌 환경을 갖게 된 구조적 변화를 학습합니다.',
  subsections: [
    {
      subNum: '13.2.6',
      title: '충돌 영역(Collision Domain) 분할과 전이중(Full-Duplex) 전환',
      paragraphs: [
        '단일 버스나 1계층 리피터 허브(Hub)를 사용하는 10Base-T 이더넷에서는 연결된 모든 지국이 하나의 거대한 충돌 영역(Collision Domain)과 10 Mbps 대역폭을 공유합니다.',
        '2계층 브리지(Bridge)를 도입하면 네트워크가 여러 충돌 영역으로 나뉘어 각 세그먼트가 독립된 10 Mbps 대역폭을 갖게 됩니다. 이를 극대화하여 포트마다 호스트 1대씩만 연결한 것이 교환 이더넷(Switched Ethernet, N-포트 L2 스위치)이며, 각 포트가 독립된 전용 회선이 되면서 전이중 통신이 가능해지고 CSMA/CD 충돌이 완전히 소멸했습니다.',
      ],
    },
  ],
};