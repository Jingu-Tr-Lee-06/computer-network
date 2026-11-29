import { ChapterPackage } from '../types';
import { s20_1 } from './s1-routing-algorithms';
import { s20_2 } from './s2-rip-ospf-bgp';

export const ch20Package: ChapterPackage = {
  id: 'ch20',
  part: 'Part IV',
  partTitle: '네트워크 계층 (Network Layer)',
  num: 'Ch.20',
  title: '유니캐스트 라우팅 (Unicast Routing)',
  intro: '거리 벡터(Bellman-Ford), 링크 상태(Dijkstra), 경로 벡터 라우팅 알고리즘과 인터넷 표준 라우팅 프로토콜 RIP, OSPF, BGP의 구조 및 캡슐화 계층을 학습합니다.',
  sections: [s20_1, s20_2],
};