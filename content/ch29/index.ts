import { ChapterPackage } from '../types';
import { s29_1 } from './s1-p2p-dht-chord';

export const ch29Package: ChapterPackage = {
  id: 'ch29',
  part: 'Part VI',
  partTitle: '응용 계층 (Application Layer)',
  num: 'Ch.29',
  title: '대등-대-대등 패러다임 (Peer-to-Peer: DHT & Chord)',
  intro: '중앙집중형·비구조적·구조적 P2P 네트워크의 진화와 분산 해시 테이블(DHT), Chord 링 식별자 공간 및 핑거 테이블 라우팅을 학습합니다.',
  sections: [s29_1],
};
