import { ChapterPackage } from '../types';
import { s26_1 } from './s1-www-http';
import { s26_2 } from './s2-ftp-email-ssh';
import { s26_3 } from './s3-dns';

export const ch26Package: ChapterPackage = {
  id: 'ch26',
  part: 'Part VI',
  partTitle: '응용 계층 (Application Layer)',
  num: 'Ch.26',
  title: '표준 클라이언트-서버 프로토콜 (HTTP · FTP · E-mail · SSH · DNS)',
  intro: 'WWW와 HTTP(비지속/지속 연결, 쿠키), FTP 이중 연결, 전자우편(SMTP/POP3/IMAP/MIME), SSH 원격 접속, 그리고 DNS 계층적 이름 해석을 학습합니다.',
  sections: [s26_1, s26_2, s26_3],
};