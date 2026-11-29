import { ChapterPackage } from '../types';
import { s3_1 } from './s1-signals-bandwidth';
import { s3_2 } from './s2-impairment-limits-perf';

export const ch03Package: ChapterPackage = {
  id: 'ch3',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.03',
  title: '데이터와 신호 (Data and Signals)',
  intro: '아날로그와 디지털 신호의 특성, 푸리에 고조파와 대역폭, 감쇠/왜곡/잡음, 나이퀴스트·섀넌 한계 및 4대 네트워크 지연을 학습합니다.',
  sections: [s3_1, s3_2],
};