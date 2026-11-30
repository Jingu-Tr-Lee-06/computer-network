import { ChapterPackage } from '../types';
import { s23_1 } from './s1-transport-services';
import { s23_2 } from './s2-transport-concepts';

export const ch23Package: ChapterPackage = {
  id: 'ch23',
  part: 'Part V',
  partTitle: '전송 계층 (Transport Layer)',
  num: 'Ch.23',
  title: '전송층 소개 (Introduction to Transport Layer)',
  intro: '프로세스 대 프로세스 전달, 16비트 포트 번호 3대 범위와 소켓 주소, 다중화/역다중화, 그리고 흐름·오류·혼잡 제어 및 연결-지향형 서비스의 원리를 학습합니다.',
  sections: [s23_1, s23_2],
};