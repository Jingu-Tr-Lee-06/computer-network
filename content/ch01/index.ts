import { ChapterPackage } from '../types';
import { s1_1 } from './s1-data-comm';
import { s1_2 } from './s2-networks';
import { s1_3 } from './s3-types-history-standards';
import { s1_4 } from './s4-history-standards';

export const ch01Package: ChapterPackage = {
  id: 'ch1',
  part: 'Part I',
  partTitle: '개요 (Overview)',
  num: 'Ch.01',
  title: '개요 (Introduction)',
  intro: '데이터 통신의 5대 구성 요소, 신호 흐름 방향, 4가지 물리적 접속형태(Topology), LAN/WAN 구조, 인터넷 역사 및 표준화 관리조직까지 제1장의 모든 절을 상세히 다룹니다.',
  sections: [s1_1, s1_2, s1_3, s1_4],
};
