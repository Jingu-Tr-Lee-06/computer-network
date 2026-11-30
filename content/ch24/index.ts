import { ChapterPackage } from '../types';
import { s24_1 } from './s1-udp-protocol';
import { s24_2 } from './s2-tcp-handshake-fsm';
import { s24_3 } from './s3-tcp-flow-error-control';
import { s24_4 } from './s4-tcp-congestion-sctp';

export const ch24Package: ChapterPackage = {
  id: 'ch24',
  part: 'Part V',
  partTitle: '전송 계층 (Transport Layer)',
  num: 'Ch.24',
  title: '전송층 프로토콜 (UDP · TCP · SCTP)',
  intro: 'UDP의 8바이트 헤더와 의사헤더 검사합, TCP의 세그먼트 헤더·3-Way/4-Way Handshake·흐름/오류/혼잡 제어(Reno/Tahoe), 그리고 SCTP의 다중 스트리밍·다중 홈을 학습합니다.',
  sections: [s24_1, s24_2, s24_3, s24_4],
};

