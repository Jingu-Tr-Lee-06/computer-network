import { ChapterPackage } from '../types';
import { s15_1 } from './s1-wireless-lan-intro';
import { s15_2 } from './s2-ieee80211-mac-phy';
import { s15_3 } from './s3-bluetooth';

export const ch15Package: ChapterPackage = {
  id: 'ch15',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.15',
  title: '무선 LAN (Wireless LANs: IEEE 802.11 & Bluetooth)',
  intro: '무선 매체 특성과 숨겨진/노출된 터미널 문제, IEEE 802.11 BSS/ESS·MAC(DCF/PCF)·4개 주소 필드·물리층 규격 및 블루투스 피코넷·FHSS/TDD를 학습합니다.',
  sections: [s15_1, s15_2, s15_3],
};