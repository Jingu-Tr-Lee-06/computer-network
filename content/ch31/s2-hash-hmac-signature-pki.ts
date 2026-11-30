import { SectionModule } from '../types';

export const s31_2: SectionModule = {
  id: '31.2',
  sectionNum: '31.4 ~ 31.5',
  title: '암호학적 해시(SHA), HMAC, 전자서명 및 키 관리 (KDC · PKI)',
  lead: '메시지 위변조를 탐지하는 무결성 검증(해시 및 HMAC), 송신자 신원 증명과 부인 방지를 제공하는 전자서명, 그리고 공개키 신뢰를 보증하는 인증기관(CA) 및 X.509 인증서를 학습합니다.',
  subsections: [
    {
      subNum: '31.4',
      title: '암호학적 해시 함수 (SHA-256), HMAC 및 전자서명 (Digital Signature)',
      paragraphs: [
        '암호학적 해시 함수(MD5 128b, SHA-1 160b, SHA-256 256b)는 임의 길이 메시지를 고정 길이 다이제스트(Digest)로 압축하며, 일방향성(Preimage Resistance), 제2역상 저항성(Second Preimage Resistance), 충돌 저항성(Collision Resistance)을 만족해야 합니다.',
        '해시 자체에는 비밀키가 없으므로 메시지 인증을 위해 해시 함수와 비밀키를 결합한 키 포함 메시지 인증 코드인 HMAC(Hash-based MAC)을 사용합니다. 나아가 제3자에게까지 송신자를 증명하는 부인 방지(Non-repudiation)를 위해서는 송신자가 메시지 해시값을 자신의 개인키(Private Key)로 서명하고, 검증자는 송신자의 공개키(Public Key)로 서명을 검증하는 전자서명(Digital Signature)을 사용합니다.',
      ],
    },
    {
      subNum: '31.5',
      title: '대칭키 분배(KDC · Diffie-Hellman) 및 공개키 기반구조(PKI · X.509)',
      paragraphs: [
        'N명의 사용자가 대칭키를 직접 나누어 가지면 N(N-1)/2개의 키가 필요하므로 중앙의 신뢰 기관인 키 분배 센터(KDC)가 임시 세션 키를 발급하거나(예: Kerberos), 두 당사자가 공개 채널에서 이산 대수 난제를 이용해 공통 비밀키를 합의하는 디피-헬만(Diffie-Hellman) 키 교환을 사용합니다.',
        '공개키 암호에서는 공격자가 자신의 공개키를 피해자의 공개키인 것처럼 속이는 중간자 공격(Man-in-the-Middle Attack)을 막기 위해, 신뢰할 수 있는 인증기관(CA: Certification Authority)이 사용자의 신원과 공개키를 묶어 CA의 개인키로 전자서명한 표준 디지털 인증서(ITU-T X.509 형식)를 발급하는 PKI 체계를 사용합니다.',
      ],
    },
  ],
};