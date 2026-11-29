import { ChapterPackage } from '../types';
import { s14_1 } from './s1-telephone-dsl-hfc';
import { s14_2 } from './s2-sonet-atm';
import { s14_3 } from './s3-sonet-vt-lata';

export const ch14Package: ChapterPackage = {
  id: 'ch14',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.14',
  title: '다른 유선 네트워크들 (전화망 · DSL · HFC · SONET · ATM)',
  intro: '전화망(LATA, SS7, DSL), 케이블 망(HFC), SONET/SDH(프레임, 가상종속 VT) 및 ATM 53바이트 셀 교환 아키텍처를 학습합니다.',
  sections: [s14_1, s14_2, s14_3],
};
