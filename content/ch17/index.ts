import { ChapterPackage } from '../types';
import { s17_1 } from './s1-connecting-devices';
import { s17_2 } from './s2-virtual-lans';

export const ch17Package: ChapterPackage = {
  id: 'ch17',
  part: 'Part III',
  partTitle: '데이터 링크 계층 (Data Link Layer)',
  num: 'Ch.17',
  title: '연결 장치 및 가상 LAN (Connecting Devices & VLANs)',
  intro: '계층별 연결 장치(허브, 투명 스위치 MAC 학습, 스패닝 트리 프로토콜 STP, 라우터)와 논리적 브로드캐스트 도메인 분리를 위한 가상 LAN(IEEE 802.1Q)을 학습합니다.',
  sections: [s17_1, s17_2],
};