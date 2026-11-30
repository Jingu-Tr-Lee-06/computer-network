import { ChapterPackage } from '../types';
import { s31_1 } from './s1-crypto-symmetric-asymmetric';
import { s31_2 } from './s2-hash-hmac-signature-pki';

export const ch31Package: ChapterPackage = {
  id: 'ch31',
  part: 'Part VII',
  partTitle: '보안 및 QoS (Security & QoS)',
  num: 'Ch.31',
  title: '암호화와 네트워크 보안 (Cryptography & Network Security)',
  intro: '대칭키 암호(AES, ECB/CBC), 비대칭키 암호(RSA), 암호학적 해시(SHA)와 HMAC, 전자서명, 그리고 KDC 및 PKI(X.509 인증서)를 학습합니다.',
  sections: [s31_1, s31_2],
};