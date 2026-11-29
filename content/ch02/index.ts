import { ChapterPackage } from '../types';
import { s2_1 } from './s1-protocol-layering';
import { s2_2 } from './s2-tcpip-suite';
import { s2_3 } from './s3-osi-model';

export const ch02Package: ChapterPackage = {
  id: 'ch2',
  part: 'Part I',
  partTitle: '개요 (Overview)',
  num: 'Ch.02',
  title: '네트워크 모델 (Network Models)',
  intro: '프로토콜 계층화의 두 가지 원칙, 논리적 연결, TCP/IP 5계층 프로토콜 그룹의 캡슐화/역캡슐화 및 OSI 7계층 참조 모델과의 비교를 학습합니다.',
  sections: [s2_1, s2_2, s2_3],
};