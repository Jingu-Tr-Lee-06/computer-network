import { ChapterPackage } from '../types';
import { s30_1 } from './s1-qos-shaping-scheduling';

export const ch30Package: ChapterPackage = {
  id: 'ch30',
  part: 'Part VII',
  partTitle: '보안 및 QoS (Security & QoS)',
  num: 'Ch.30',
  title: '서비스 품질 (Quality of Service: QoS)',
  intro: '흐름의 4대 특성, 패킷 스케줄링(FIFO, PQ, WFQ), 리키 버킷 및 토큰 버킷 트래픽 셰이핑, 그리고 통합 서비스(IntServ/RSVP)와 차별화 서비스(DiffServ)를 학습합니다.',
  sections: [s30_1],
};