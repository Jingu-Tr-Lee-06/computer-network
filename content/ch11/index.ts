import { ChapterPackage } from '../types';
import { s11_1 } from './s1-framing-dlc-protocols';
import { s11_2 } from './s2-hdlc-ppp';
import { s11_3 } from './s3-sliding-window-arq';
import { s11_4 } from './s4-piggybacking-ppp-auth';

export const ch11Package: ChapterPackage = {
  id: 'ch11',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.11',
  title: '데이터 링크 제어 (DLC)',
  intro: '가변 크기 프레임 짜기, 정지/대기 및 슬라이딩 윈도우 ARQ(GBN/SR), 피기배킹, HDLC 및 PPP(LCP, PAP/CHAP, IPCP)를 상세히 학습합니다.',
  sections: [s11_1, s11_2, s11_3, s11_4],
};
