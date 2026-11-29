import { ChapterPackage } from '../types';
import { s16_1 } from './s1-wimax-cellular';
import { s16_2 } from './s2-satellite-networks';

export const ch16Package: ChapterPackage = {
  id: 'ch16',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.16',
  title: '기타 무선 네트워크 (WiMAX · 셀 방식 전화 · 위성망)',
  intro: '광대역 무선 접속(WiMAX), 셀룰러 이동통신의 주파수 재사용(N = i² + ij + j²) 및 1G~4G 진화, 그리고 GEO·MEO·LEO 위성 네트워크를 학습합니다.',
  sections: [s16_1, s16_2],
};