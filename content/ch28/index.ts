import { ChapterPackage } from '../types';
import { s28_1 } from './s1-digitizing-compression';
import { s28_2 } from './s2-streaming-rtp-sip';

export const ch28Package: ChapterPackage = {
  id: 'ch28',
  part: 'Part VI',
  partTitle: '응용 계층 (Application Layer)',
  num: 'Ch.28',
  title: '멀티미디어 (Multimedia: 압축 · RTP/RTCP · SIP)',
  intro: '오디오·비디오 디지털화와 무손실(허프만)/손실(JPEG, MPEG, MP3) 압축, 스트리밍 재생 버퍼, RTP/RTCP 및 SIP 인터넷 전화 시그널링을 학습합니다.',
  sections: [s28_1, s28_2],
};