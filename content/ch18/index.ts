import { ChapterPackage } from '../types';
import { s18_1 } from './s1-services-switching-perf';
import { s18_2 } from './s2-ipv4-cidr-dhcp-nat';
import { s18_3 } from './s3-forwarding-mpls';

export const ch18Package: ChapterPackage = {
  id: 'ch18',
  part: 'Part IV',
  partTitle: '네트워크 계층 (Network Layer)',
  num: 'Ch.18',
  title: '네트워크층의 소개 (Introduction to Network Layer)',
  intro: '네트워크층의 호스트 대 호스트 전달, 최선형 서비스와 혼잡 제어, IPv4 클래스리스(CIDR) 서브넷팅, DHCP, NAT 및 최장 마스크 일치·MPLS 포워딩을 학습합니다.',
  sections: [s18_1, s18_2, s18_3],
};