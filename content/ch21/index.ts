import { ChapterPackage } from '../types';
import { s21_1 } from './s1-multicast-addressing-igmp';
import { s21_2 } from './s2-multicast-trees-rpf';
import { s21_3 } from './s3-multicast-protocols';

export const ch21Package: ChapterPackage = {
  id: 'ch21',
  part: 'Part IV',
  partTitle: '네트워크 계층 (Network Layer)',
  num: 'Ch.21',
  title: '멀티캐스트 라우팅 (Multicast Routing)',
  intro: 'IPv4 Class D 멀티캐스트 주소와 이더넷 MAC 매핑, IGMP 그룹 관리, RPF·RPB·RPM 트리 포워딩, 그리고 DVMRP·MOSPF·PIM-DM·PIM-SM 프로토콜을 학습합니다.',
  sections: [s21_1, s21_2, s21_3],
};