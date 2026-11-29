import { ChapterPackage } from '../types';
import { s8_1 } from './s1-switching-networks';
import { s8_2 } from './s2-switch-fabrics';
import { s8_3 } from './s3-virtual-circuit-lab';

export const ch08Package: ChapterPackage = {
  id: 'ch8',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.08',
  title: '교환 (Switching)',
  intro: '회선 교환 망, 데이터그램 패킷 교환 망, 가상-회선 망(VCI 테이블 변환), 그리고 공간분할·시분할(TSI)·클로스 다단계 교환기 구조를 학습합니다.',
  sections: [s8_1, s8_2, s8_3],
};
