import { ChapterPackage } from '../types';
import { s6_1 } from './s1-multiplexing';
import { s6_2 } from './s2-spread-spectrum';

export const ch06Package: ChapterPackage = {
  id: 'ch6',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.06',
  title: '대역폭 활용: 다중화와 스펙트럼 확장',
  intro: '주파수 분할(FDM), 파장 분할(WDM), 동기식·통계적 시분할 다중화(TDM)의 효율성 원리와 주파수 뛰기(FHSS)·직접 순열 확산(DSSS) 보안 기술을 학습합니다.',
  sections: [s6_1, s6_2],
};