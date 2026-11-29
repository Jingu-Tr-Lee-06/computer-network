import { ChapterPackage } from '../types';
import { s22_1 } from './s1-ipv6-addressing';
import { s22_2 } from './s2-ipv6-packet-icmpv6';
import { s22_3 } from './s3-ipv6-transition';

export const ch22Package: ChapterPackage = {
  id: 'ch22',
  part: 'Part IV',
  partTitle: '네트워크 계층 (Network Layer)',
  num: 'Ch.22',
  title: '차세대 IP (Next Generation IP: IPv6)',
  intro: '128비트 IPv6 주소 체계와 축약·EUI-64 규칙, 40바이트 고정 기본 헤더와 확장 헤더, ICMPv6 이웃 탐색(NDP), 그리고 IPv4→IPv6 전환 전략 3가지를 학습합니다.',
  sections: [s22_1, s22_2, s22_3],
};