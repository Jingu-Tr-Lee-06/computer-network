import { ChapterPackage } from '../types';
import { s19_1 } from './s1-ipv4-header-fragmentation';
import { s19_2 } from './s2-icmp-mobile-ip';

export const ch19Package: ChapterPackage = {
  id: 'ch19',
  part: 'Part IV',
  partTitle: '네트워크 계층 (Network Layer)',
  num: 'Ch.19',
  title: '네트워크층 프로토콜 (IPv4 · ICMPv4 · Mobile IP)',
  intro: 'IPv4 데이터그램 헤더 구조와 단편화 계산, ICMPv4 오류 보고·질의(Ping/Traceroute), 그리고 이동 IP(CoA, HA/FA, 삼각 라우팅)를 학습합니다.',
  sections: [s19_1, s19_2],
};