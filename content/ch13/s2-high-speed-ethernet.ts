import { SectionModule } from '../types';

export const s13_2: SectionModule = {
  id: '13.2',
  sectionNum: '13.3 ~ 13.5',
  title: '이더넷의 진화: 고속 · 기가비트 · 10기가비트 이더넷',
  lead: '이더넷은 프레임 형식과 주소 체계를 그대로 유지하면서 데이터 전송률을 10 Mbps에서 100 Mbps, 1 Gbps, 10 Gbps 이상으로 1,000배 확장하며 유선 LAN 시장을 통일했습니다.',
  subsections: [
    {
      subNum: '13.3 ~ 13.5',
      title: '4세대 이더넷 기술 사양 비교 (표준 · 고속 · 기가비트 · 10기가비트)',
      paragraphs: [
        '데이터 전송률이 10배 빨라지면 비트 지속 시간이 1/10로 줄어드므로, 반이중 CSMA/CD에서 충돌을 제때 감지하려면 케이블 최대 길이를 1/10로 줄이거나(고속 이더넷에서 2500m → 250m) 최소 프레임 크기를 인위적으로 늘려야 합니다(기가비트 이더넷 반이중 모드의 반송파 확장 Carrier Extension 512바이트 및 프레임 버스팅).',
        '10기가비트 이더넷부터는 반이중 모드를 아예 제거하고 전이중(Full-Duplex) 광섬유/차폐 케이블 전용으로 설계하여 CSMA/CD를 완전히 폐기했습니다.',
      ],
      table: {
        headers: ['이더넷 세대', '전송 속도', 'MAC / CSMA/CD 여부', '주요 물리층 구현 및 회선 부호화'],
        rows: [
          ['표준 이더넷 (IEEE 802.3)', '10 Mbps', '반이중 CSMA/CD 필수', '10Base5, 10Base2, 10Base-T(UTP 2쌍), 10Base-F (Manchester)'],
          ['고속 이더넷 (IEEE 802.3u)', '100 Mbps', '반이중(CSMA/CD) / 전이중(자동협상)', '100Base-TX(UTP 2쌍, 4B/5B+MLT-3), 100Base-FX(광섬유), 100Base-T4(UTP 4쌍, 8B/6T)'],
          ['기가비트 이더넷 (IEEE 802.3z/ab)', '1 Gbps', '전이중 표준 (반이중 시 반송파 확장 512B)', '1000Base-SX(단파장 광), 1000Base-LX(장파장 광), 1000Base-T(UTP 4쌍, 4D-PAM5)'],
          ['10기가비트 이더넷 (IEEE 802.3ae)', '10 Gbps', '전이중 전용 (CSMA/CD 없음)', '10GBase-SR, 10GBase-LR, 10GBase-EW, 10GBase-X4 (64B/66B 부호화)'],
        ],
      },
    },
  ],
};