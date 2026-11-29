import { ChapterPackage } from '../types';
import { s4_1 } from './s1-line-block-coding';
import { s4_2 } from './s2-pcm-transmission-modes';
import { s4_3 } from './s3-scrambling-delta-serial';

export const ch04Package: ChapterPackage = {
  id: 'ch4',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.04',
  title: '디지털 전송 (Digital Transmission)',
  intro: '회선 부호화(NRZ, Manchester, AMI), 블록 부호화(4B/5B), 스크램블링(B8ZS, HDB3), PCM 및 델타 변조, 병렬/직렬 전송 모드를 상세히 다룹니다.',
  sections: [s4_1, s4_2, s4_3],
};
