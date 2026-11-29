import { SectionModule } from '../types';

export const s22_2: SectionModule = {
  id: '22.2',
  sectionNum: '22.2 ~ 22.3',
  title: 'IPv6 패킷 형식 (고정 40B 헤더 · 확장 헤더) 및 ICMPv6 (NDP)',
  lead: 'IPv6는 중간 라우터의 패킷 처리 속도를 극대화하기 위해 기본 헤더를 40바이트 고정 길이로 단순화하고, 부가 기능은 확장 헤더(Extension Headers) 체인으로 분리했습니다.',
  subsections: [
    {
      subNum: '22.2.1 ~ 22.2.2',
      title: 'IPv4 대비 IPv6 기본 헤더(40 Bytes)의 핵심 변경 사항 및 확장 헤더 6종',
      paragraphs: [
        'IPv6 기본 헤더에는 8개 필드만 존재합니다: Version(4b=6), Traffic Class(8b, QoS 우선순위), Flow Label(20b, 실시간 흐름 식별), Payload Length(16b, 기본 헤더 40B를 제외한 확장 헤더+데이터 길이), Next Header(8b, 다음 확장 헤더 또는 TCP=6/UDP=17 식별), Hop Limit(8b, IPv4의 TTL 대체), Source Address(128b), Destination Address(128b).',
        'IPv4에 있던 HLEN(고정 40B이므로 불필요), Identification/Flags/Fragment Offset(중간 라우터 단편화 폐지, 송신 호스트만 단편화 확장 헤더 사용), 그리고 Header Checksum(상위 TCP/UDP 및 하위 L2에서 검사하므로 매 홉 재계산 오버헤드 제거)이 모두 삭제되었습니다.',
      ],
      table: {
        headers: ['IPv6 확장 헤더 (권장 순서)', 'Next Header 값', '핵심 기능'],
        rows: [
          ['1. 홉-대-홉 옵션 (Hop-by-Hop)', '0', '경로 상의 모든 라우터가 반드시 검사해야 하는 옵션 (예: 점보그램 Jumbogram)'],
          ['2. 목적지 옵션 (Destination Options)', '60', '중간 라우터는 건너뛰고 최종 목적지 노드만 처리하는 옵션 (이동 IPv6 등)'],
          ['3. 경로 배정 (Routing Header)', '43', '패킷이 거쳐 가야 할 중간 라우터 목록 지정 (Source Routing)'],
          ['4. 단편화 (Fragment Header)', '44', '발신지 호스트만 수행하는 패킷 분할 정보 (13b Offset, M 플래그, 32b Identification)'],
          ['5. 인증 헤더 (AH)', '51', 'IPSec 데이터 무결성 및 발신지 인증 제공'],
          ['6. 암호화 보안 페이로드 (ESP)', '50', 'IPSec 데이터 기밀성(암호화) 및 인증 제공'],
        ],
      },
    },
    {
      subNum: '22.3',
      title: 'ICMPv6와 이웃 탐색 프로토콜 (NDP: Neighbor Discovery Protocol)',
      paragraphs: [
        'ICMPv6는 기존 ICMPv4의 오류 보고·질의 기능뿐만 아니라, IPv4에서 별도로 존재하던 ARP(주소 변환)와 IGMP(그룹 관리)의 역할까지 통합 흡수했습니다.',
        '특히 이웃 탐색 프로토콜(NDP)은 네 가지 ICMPv6 메시지를 사용하여 IPv6의 플러그-앤-플레이 자동 주소 구성(SLAAC)과 MAC 주소 탐색을 수행합니다: 라우터 간청(RS) & 라우터 광고(RA: 네트워크 접두사 및 기본 라우터 정보 브로드캐스트), 이웃 간청(NS: IPv4의 ARP 요청 대체) & 이웃 광고(NA: ARP 응답 대체).',
      ],
    },
  ],
};