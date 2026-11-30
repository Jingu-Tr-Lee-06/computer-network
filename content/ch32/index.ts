import { ChapterPackage } from '../types';
import { s32_1 } from './s1-ipsec-tls-pgp';
import { s32_2 } from './s2-firewalls';

export const ch32Package: ChapterPackage = {
  id: 'ch32',
  part: 'Part VII',
  partTitle: '보안 및 QoS (Security & QoS)',
  num: 'Ch.32',
  title: '인터넷 보안 (Internet Security: IPSec · TLS · PGP · Firewall)',
  intro: '네트워크층 보안 IPSec(AH/ESP, 전송/터널 모드), 전송층 보안 SSL/TLS, 응용층 전자우편 보안 PGP/S/MIME 및 패킷 필터·프록시 방화벽을 학습합니다.',
  sections: [s32_1, s32_2],
};