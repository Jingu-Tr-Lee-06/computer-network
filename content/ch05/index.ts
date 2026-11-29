import { ChapterPackage } from '../types';
import { s5_1 } from './s1-digital-to-analog';
import { s5_2 } from './s2-analog-to-analog';

export const ch05Package: ChapterPackage = {
  id: 'ch5',
  part: 'Part II',
  partTitle: '물리 계층 (Physical Layer)',
  num: 'Ch.05',
  title: '아날로그 전송 (Analog Transmission)',
  intro: '띠대역-통과 채널 전송을 위한 디지털-대-아날로그 변조(ASK, FSK, PSK, QAM)와 아날로그-대-아날로그 변조(AM, FM, PM)를 학습합니다.',
  sections: [s5_1, s5_2],
};