import { SectionModule } from '../types';

export const s15_1: SectionModule = {
  id: '15.1',
  sectionNum: '15.1',
  title: '무선 LAN 소개 (특성 · 숨겨진/노출된 터미널 · BSS와 ESS)',
  lead: '유선 LAN과 달리 무선 LAN(WLAN)은 전파 감쇠, 다중 경로 전파, 간섭, 그리고 이동성이라는 물리적 제약을 극복하기 위한 고유한 네트워크 구조를 가집니다.',
  subsections: [
    {
      subNum: '15.1.1 ~ 15.1.2',
      title: '무선 매체의 4대 특성 및 숨겨진/노출된 터미널 문제',
      paragraphs: [
        '무선 통신에서는 송신 신호의 세기가 거리의 제곱에 반비례해 급격히 감쇠(Attenuation)하므로, 수신 신호가 잡음보다 훨씬 약해 송신자가 자신의 전송 중 충돌을 감지(CD)할 수 없습니다. 또한 벽이나 장애물에 반사된 여러 경로의 신호가 시차를 두고 도착하는 다중 경로 전파(Multipath Propagation)와 동일 대역 주파수 간섭(Interference)이 발생합니다.',
      ],
      bullets: [
        {
          label: '숨겨진 터미널 문제 (Hidden Station Problem)',
          text: '지국 B가 중앙의 AP(또는 지국 A)와 통신하는 동안, 장애물이나 거리 때문에 B의 신호가 닿지 않는 지국 C가 매체가 유휴(Idle)하다고 오판하여 동시에 전송함으로써 A(또는 AP)에서 충돌이 발생하는 현상입니다. RTS/CTS 제어 프레임과 NAV 타이머로 해결합니다.',
        },
        {
          label: '노출된 터미널 문제 (Exposed Station Problem)',
          text: '지국 A가 B에게 데이터를 전송하고 있을 때, A의 전파 범위 안에 있는 지국 C가 수신자 D에게 데이터를 보내려 해도 A의 신호가 감지되어 불필요하게 전송을 포기함으로써 채널 효율이 떨어지는 현상입니다.',
        },
      ],
    },
    {
      subNum: '15.1.3',
      title: 'IEEE 802.11 무선 LAN의 두 가지 구조: BSS와 ESS',
      paragraphs: [
        'IEEE 802.11 표준은 기본 서비스 세트(BSS)와 확장 서비스 세트(ESS)라는 두 가지 아키텍처를 정의합니다.',
      ],
      table: {
        headers: ['구조 유형', '구성 방식 및 AP 유무', '특징 및 이동성'],
        rows: [
          ['독립 BSS (Ad-hoc BSS)', 'AP(Access Point) 없이 이동 지국들만으로 구성', '임시 피어-투-피어 네트워크. 다른 BSS로 이동 불가'],
          ['하부구조 BSS (Infrastructure BSS)', '중앙의 AP(기지국)와 여러 이동 지국으로 구성', '모든 통신이 AP를 경유하며 유선 분배 시스템(DS)과 연결 가능'],
          ['확장 서비스 세트 (ESS)', '2개 이상의 하부구조 BSS를 유선 분배 시스템(DS)으로 연결', '지국(STA)이 BSS 간을 이동해도 연결이 유지되는 로밍(Roaming) 지원'],
        ],
      },
    },
  ],
};