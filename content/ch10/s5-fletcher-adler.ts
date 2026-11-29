import { SectionModule } from '../types';

export const s10_5: SectionModule = {
  id: '10.4.2',
  sectionNum: '10.4.2',
  title: '가중 검사합: 플레처(Fletcher) 및 애들러(Adler) 알고리즘',
  lead: '전통적인 1의 보수 검사합은 두 데이터 워드의 같은 비트 위치가 반대 방향(0→1, 1→0)으로 동시에 바뀌면 합이 변하지 않아 오류를 놓치는 한계가 있습니다. 이를 해결하기 위해 위치별 가중치를 부여하는 알고리즘을 학습합니다.',
  subsections: [
    {
      subNum: '10.4.2',
      title: '플레처(Fletcher) 알고리즘 vs. 애들러(Adler) 알고리즘 비교',
      paragraphs: [
        '가중 검사합(Weighted Checksum)은 각 데이터 항목의 위치에 따라 서로 다른 가중치를 곱해 더함으로써, 두 항목의 값이 서로 맞바뀌는(Transposition) 오류까지 검출할 수 있습니다.',
      ],
      table: {
        headers: ['알고리즘', '연산 단위', '모듈로(Modulo) 기준', '특징 및 사용처'],
        rows: [
          ['플레처-16 (Fletcher-16)', '8비트(1바이트) 단위', 'mod 256 (8비트 L, R 합산)', 'L = (L + D_i) mod 256, R = (R + L) mod 256 연산으로 16비트 검사합 생성'],
          ['애들러-32 (Adler-32)', '8비트(1바이트) 단위', 'mod 65,521 (가장 큰 16비트 소수)', 'L은 1로 초기화, R은 0으로 초기화하여 소수 65521 나머지 연산 수행(zlib 압축 표준)'],
        ],
      },
      formula: 'Adler-32: L = (L + D_i) mod 65521 (초기값 L=1),  R = (R + L) mod 65521 (초기값 R=0),  Checksum = R × 65536 + L',
    },
  ],
  problems: [
    {
      code: 'P-18',
      question: '두 개의 1바이트 데이터 (0xFB, 0xFF)에 대해 애들러-32(Adler-32) 알고리즘을 수동으로 계산하시오.',
      solution: '초기값 L = 1, R = 0. 첫 바이트 0xFB(251): L = (1 + 251) mod 65521 = 252, R = (0 + 252) mod 65521 = 252. 둘째 바이트 0xFF(255): L = (252 + 255) mod 65521 = 507 (0x01FB), R = (252 + 507) mod 65521 = 759 (0x02F7). 최종 32비트 애들러 검사합은 0x02F701FB입니다.',
    },
  ],
};