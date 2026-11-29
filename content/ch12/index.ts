import { ChapterPackage } from '../types';
import { s12_1 } from './s1-random-access';
import { s12_2 } from './s2-controlled-channelization';
import { s12_3 } from './s3-csma-ca-controlled';

export const ch12Package: ChapterPackage = {
  id: 'ch12',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.12',
  title: '매체 접근 제어 (MAC)',
  intro: '임의 접근(ALOHA, CSMA/CD, CSMA/CA), 제어 접근(예약, 폴링, 토큰 통과), 그리고 채널화(FDMA, TDMA, CDMA)를 학습합니다.',
  sections: [s12_1, s12_2, s12_3],
};
