import { ChapterPackage } from '../types';
import { s25_1 } from './s1-app-paradigms-sockets';

export const ch25Package: ChapterPackage = {
  id: 'ch25',
  part: 'Part VI',
  partTitle: '응용 계층 (Application Layer)',
  num: 'Ch.25',
  title: '응용층 소개 (Introduction to Application Layer)',
  intro: '클라이언트-서버 및 P2P 응용 패러다임, TCP/UDP 소켓 인터페이스(Socket API) 시스템 콜 구조, 그리고 반복적 서버와 병행 서버 아키텍처를 학습합니다.',
  sections: [s25_1],
};