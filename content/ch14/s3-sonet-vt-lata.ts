import { SectionModule } from '../types';

export const s14_3: SectionModule = {
  id: '14.3',
  sectionNum: '14.1.2 & 14.3.6',
  title: '전화망 LATA · SS7 신호방식 및 SONET 가상종속(Virtual Tributary)',
  lead: '지역 전화망의 구역 구분(LATA)과 제어 신호망(SS7), 그리고 51.84 Mbps보다 느린 저속 디지털 신호(T-1, E-1 등)를 SONET STS-1 프레임에 실어 나르는 가상종속(VT) 다중화를 학습합니다.',
  subsections: [
    {
      subNum: '14.1.2 ~ 14.1.3',
      title: 'LATA(지역 접속 전송 구역)와 대역외 SS7 신호방식',
      paragraphs: [
        '미국 통신법 개편 이후 전화 서비스 영역은 약 200여 개의 LATA(Local Access Transport Area)로 나뉘었습니다. 단일 LATA 내부 통화(Intra-LATA)는 지역 전화사(LEC: ILEC/CLEC)가 처리하고, 서로 다른 LATA 간 통화(Inter-LATA)는 장거리 전화사(IXC: AT&T, Sprint 등)의 POP(Point of Presence) 교환국을 거쳐 연결됩니다.',
        '초기 전화망은 음성 통화와 제어 신호(다이얼 톤, 통화중 신호 등)를 같은 회선으로 보내는 대역내 신호방식(In-band Signaling)을 썼으나, 현재는 음성 회선과 완전히 분리된 별도의 고속 패킷 데이터망으로 제어 신호를 주고받는 대역외 공통 채널 신호방식(SS7: Signaling System Seven)을 사용합니다.',
      ],
    },
    {
      subNum: '14.3.6',
      title: 'SONET 가상종속 (VT: Virtual Tributary)',
      paragraphs: [
        'STS-1(51.84 Mbps)보다 전송률이 낮은 기존의 북미 T-1(1.544 Mbps)이나 유럽 E-1(2.048 Mbps) 신호들을 하나의 STS-1 페이로드(SPE) 안에 효율적으로 묶어 전송하기 위해, STS-1 프레임을 더 작은 구획으로 나눈 것이 가상종속(VT)입니다.',
      ],
      table: {
        headers: ['VT 유형', '프레임 열(Column) 수', '전송 속도', '수용 대상 회선'],
        rows: [
          ['VT1.5', '3열 (9행 × 3열 = 27B)', '1.728 Mbps', '북미 T-1 (DS-1, 1.544 Mbps) 수용'],
          ['VT2', '4열 (9행 × 4열 = 36B)', '2.304 Mbps', '유럽 E-1 (2.048 Mbps) 수용'],
          ['VT3', '6열 (9행 × 6열 = 54B)', '3.456 Mbps', 'DS-1C (3.152 Mbps) 수용'],
          ['VT6', '12열 (9행 × 12열 = 108B)', '6.912 Mbps', 'DS-2 (6.312 Mbps) 수용'],
        ],
      },
    },
  ],
};