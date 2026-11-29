import { SectionModule } from '../types';

export const s1_3: SectionModule = {
  id: '1.3',
  sectionNum: '1.3 ~ 1.5',
  title: '네트워크 유형, 인터넷 역사 및 표준 기구',
  lead: '근거리 통신망(LAN)과 광역 통신망(WAN)이 교환(Switching)을 통해 거대한 인터넷(Internet)으로 결합되는 과정과 인터넷 표준화 기구를 학습합니다.',
  subsections: [
    {
      subNum: '1.3.1 ~ 1.3.2',
      title: 'LAN(근거리 통신망) 대 WAN(광역 통신망)',
      paragraphs: [
        '오늘날 네트워크를 구분하는 기준은 단순한 물리적 거리보다 소유권(Ownership)과 관리 주체입니다.',
      ],
      table: {
        headers: ['구분 기준', 'LAN (Local Area Network)', 'WAN (Wide Area Network)'],
        rows: [
          ['소유권', '개인 또는 단일 조직이 사적으로 소유 및 관리', '통신 사업자(ISP)가 구축하고 사용자에게 임대'],
          ['지리적 범위', '사무실, 단일 건물, 캠퍼스 수준 (수 km 이내)', '도시, 국가, 대륙을 아우르는 광역 범위'],
          ['연결 방식', '호스트들을 스위치(Switch)로 직접 상호 연결', '라우터와 교환기(Switch)를 통해 LAN들을 상호 연결'],
          ['유형 분류', '유선 이더넷 LAN, 무선 LAN (Wi-Fi)', '점대점(Point-to-Point) WAN, 교환형(Switched) WAN'],
        ],
      },
    },
    {
      subNum: '1.3.3 ~ 1.3.5',
      title: '교환(Switching)과 인터넷(The Internet)',
      paragraphs: [
        '둘 이상의 네트워크가 라우터나 게이트웨이로 상호 연결된 것을 인터네트워크(internetwork)라고 하며, 전 세계적으로 가장 거대한 인터네트워크가 바로 인터넷(The Internet)입니다.',
        '인터넷은 최상위 백본 망(Backbone)과 지역 망(Regional Networks)이 피어링 포인트(Peering Point)에서 서로 연결되며, 일반 사용자는 ISP(인터넷 서비스 제공자)를 통해 인터넷에 접속합니다.',
      ],
    },
    {
      subNum: '1.4 ~ 1.5',
      title: '인터넷 역사와 표준 관리 조직 (RFC, IETF, IEEE)',
      paragraphs: [
        '1960년대 말 미 국방부 고등연구계획국(ARPA)의 패킷 교환망 연구인 ARPANET에서 출발하여, 1973년 Vint Cerf와 Bob Kahn의 TCP/IP 프로토콜 제안을 거쳐 오늘날의 인터넷으로 발전했습니다.',
      ],
      bullets: [
        { label: 'ISOC (Internet Society)', text: '인터넷 표준화 과정을 총괄 지원하는 비영리 국제 기구.' },
        { label: 'IAB (Internet Architecture Board)', text: '인터넷의 전반적인 기술 아키텍처와 표준 방향을 감독하는 자문 위원회.' },
        { label: 'IETF (Internet Engineering Task Force)', text: '인터넷의 실질적인 프로토콜 표준(TCP/IP, HTTP, DNS 등)을 개발하는 실무 워킹그룹.' },
        { label: 'RFC (Request for Comments)', text: 'IETF가 발행하는 인터넷 표준 문서 체계. 초안(Internet Draft)을 거쳐 제안 표준(Proposed Standard) 및 인터넷 표준(Internet Standard)으로 성숙합니다.' },
        { label: 'IEEE (전기전자공학회)', text: '유선 이더넷(IEEE 802.3)과 무선 LAN(IEEE 802.11) 등 물리·데이터링크 계층 표준을 제정합니다.' },
      ],
    },
  ],
  problems: [
    {
      code: 'P-9',
      question: '집에 두 대의 컴퓨터를 이더넷 허브(또는 스위치)에 연결하여 사용한다고 한다. 이는 LAN인가 MAN인가 또는 WAN인가? 그 이유를 설명하시오.',
      solution: 'LAN(근거리 통신망)입니다. 지리적 범위가 가정 내로 국한될 뿐만 아니라, 네트워크 장비와 회선을 개인이 사적으로 소유하고 직접 관리하기 때문입니다.',
    },
  ],
};