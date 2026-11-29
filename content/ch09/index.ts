import { ChapterPackage } from '../types';
import { s9_1 } from './s1-dll-overview';
import { s9_2 } from './s2-link-addressing-arp';

export const ch09Package: ChapterPackage = {
  id: 'ch9',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.09',
  title: '데이터링크층 소개 (Introduction to Data-Link Layer)',
  intro: '노드 대 노드 프레임 전달, DLC와 MAC 두 하위계층, 유니캐스트/멀티캐스트/브로드캐스트 MAC 주소 및 ARP 동적 주소 변환 과정을 학습합니다.',
  sections: [s9_1, s9_2],
};