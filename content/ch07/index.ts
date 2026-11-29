import { ChapterPackage } from '../types';
import { s7_1 } from './s1-guided-media';
import { s7_2 } from './s2-unguided-media';

export const ch07Package: ChapterPackage = {
  id: 'ch7',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.07',
  title: '전송 매체 (Transmission Media)',
  intro: '물리층 아래(계층 0)에서 신호를 나르는 유도 매체(꼬임쌍선, 동축케이블, 광섬유)와 비유도 매체(라디오파, 마이크로파, 적외선파)의 물리적 특성과 응용을 학습합니다.',
  sections: [s7_1, s7_2],
};