import { ChapterPackage } from '../types';
import { s13_1 } from './s1-standard-ethernet';
import { s13_2 } from './s2-high-speed-ethernet';
import { s13_3 } from './s3-switched-ethernet';

export const ch13Package: ChapterPackage = {
  id: 'ch13',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.13',
  title: '유선 LAN: 이더넷 (Ethernet)',
  intro: 'IEEE 802 LLC/MAC 구조, 표준 이더넷 프레임과 효율, 허브/브리지/교환 이더넷 충돌 영역 분리, 고속·기가비트·10기가비트 이더넷을 학습합니다.',
  sections: [s13_1, s13_2, s13_3],
};
