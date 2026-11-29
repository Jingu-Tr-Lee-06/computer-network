import { SectionModule } from '../types';

export const s1_4: SectionModule = {
  id: '1.4',
  sectionNum: '1.4 ~ 1.5',
  title: '인터넷 역사 및 표준화 관리조직 (RFC · IETF · IEEE)',
  lead: '전 세계 수많은 이기종 네트워크와 장비가 호환되도록 이끄는 인터넷의 발전 역사와 국제 표준화 기구 체계를 학습합니다.',
  subsections: [
    {
      subNum: '1.4.1 ~ 1.4.3',
      title: '인터넷의 탄생과 진화: ARPANET에서 현대 인터넷으로',
      paragraphs: [
        '1960년대 중반까지 대형 메인프레임 컴퓨터들은 서로 호환되지 않는 독자 규격을 사용했습니다. 1967년 미 국방부 고등연구계획국(ARPA)은 연구 기관의 컴퓨터들을 연결하는 패킷 교환망 ARPANET을 구상했고, 1969년 UCLA, UCSB, SRI, 유타 대학의 4개 노드를 연결하며 첫 가동을 시작했습니다.',
        '1972~1973년 Vint Cerf와 Bob Kahn은 서로 다른 물리적 네트워크들을 하나로 묶는 인터네트워킹(Internetworking) 개념과 TCP/IP 프로토콜 그룹을 제안했습니다. 1983년 ARPANET의 공식 프로토콜로 TCP/IP가 채택되면서 현대 인터넷이 탄생했고, 이후 NSFNET 백본과 상용 ISP의 등장, 1990년대 팀 버너스리의 월드 와이드 웹(WWW) 발명으로 폭발적으로 성장했습니다.',
      ],
    },
    {
      subNum: '1.5.1',
      title: '인터넷 표준(Internet Standard)과 RFC 성숙 단계',
      paragraphs: [
        '인터넷 표준은 인터넷 전반에 걸쳐 광범위하게 적용되고 검증된 기술 명세입니다. 모든 인터넷 표준은 RFC(Request for Comments)라는 고유 번호가 부여된 문서 형태로 공개되며, 다음 성숙 단계를 거쳐 발전합니다.',
      ],
      bullets: [
        { label: '1. 인터넷 초안 (Internet Draft)', text: '아직 공식 RFC 번호가 부여되지 않은 작업 문서로, 6개월의 유효 기간을 가지며 누구나 검토 및 의견을 제시할 수 있습니다.' },
        { label: '2. 제안 표준 (Proposed Standard)', text: '충분한 검토를 거쳐 안정적이라고 판단되어 RFC 번호가 부여된 초기 표준 단계입니다.' },
        { label: '3. 인터넷 표준 (Internet Standard)', text: '다수의 독립적인 상용 구현과 상호운용성 테스트를 성공적으로 마친 최고 등급의 최종 표준입니다(STD 번호 병행 부여).' },
        { label: '기타 RFC 분류', text: '정보성(Informational), 실험적(Experimental), 역사적(Historic) RFC로 구분됩니다.' },
      ],
    },
    {
      subNum: '1.5.2',
      title: '인터넷 관리 및 표준 제정 기구',
      paragraphs: [
        '인터넷의 기술 표준과 주소 자원은 여러 비영리 전문 기구들의 협력으로 관리됩니다.',
      ],
      table: {
        headers: ['기구 약칭', '정식 명칭', '핵심 역할'],
        rows: [
          ['ISOC', 'Internet Society', '인터넷 표준화 과정과 전 세계 인터넷 정책·교육을 지원하는 최상위 비영리 기구'],
          ['IAB', 'Internet Architecture Board', 'ISOC의 기술 자문 기구로서 인터넷의 전반적인 아키텍처와 표준 방향 감독'],
          ['IETF', 'Internet Engineering Task Force', '단기·중기 인터넷 프로토콜(TCP/IP, HTTP, DNS, TLS 등) 표준을 개발하는 실무 기술 그룹'],
          ['IRTF', 'Internet Research Task Force', '장기적인 인터넷 프로토콜, 아키텍처, 보안 및 응용 기술을 연구하는 연구 그룹'],
          ['ICANN / IANA', 'Internet Corp. for Assigned Names & Numbers', '전 세계 IP 주소 블록, 도메인 네임 시스템(DNS) 루트, 프로토콜 포트 번호 할당 관리'],
          ['IEEE', 'Institute of Electrical and Electronics Engineers', '유선 이더넷(802.3), 무선 LAN(802.11) 등 물리층·데이터링크층 LAN/MAN 표준 제정'],
        ],
      },
    },
  ],
};