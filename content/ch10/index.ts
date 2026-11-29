import { ChapterPackage } from '../types';
import { s10_1 } from './s1-block-coding-hamming';
import { s10_2 } from './s2-crc-polynomial';
import { s10_3 } from './s3-checksum-fec';
import { s10_4 } from './s4-checksum-lab';
import { s10_5 } from './s5-fletcher-adler';

export const ch10Package: ChapterPackage = {
  id: 'ch10',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.10',
  title: '오류 검출과 오류 정정 (Error Detection and Correction)',
  intro: '블록 코딩과 최소 해밍 거리, CRC 다항식 나눗셈, 16비트 1의 보수 검사합, 플레처/애들러 가중 검사합 및 전향 오류 정정(FEC)을 상세히 학습합니다.',
  sections: [s10_1, s10_2, s10_3, s10_4, s10_5],
};
