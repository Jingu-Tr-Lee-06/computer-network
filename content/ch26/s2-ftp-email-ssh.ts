import { SectionModule } from '../types';

export const s26_2: SectionModule = {
  id: '26.2',
  sectionNum: '26.2 ~ 26.4',
  title: '파일 전송(FTP), 전자우편(SMTP · POP3 · IMAP · MIME) 및 원격 접속(SSH)',
  lead: '인터넷의 고전적 핵심 응용인 파일 전송(FTP), 전자우편 아키텍처(사용자 에이전트 · MTA · MAA), 그리고 암호화된 원격 터미널 프로토콜 SSH를 학습합니다.',
  subsections: [
    {
      subNum: '26.2',
      title: 'FTP (File Transfer Protocol): 대역외(Out-of-Band) 이중 TCP 연결',
      paragraphs: [
        'FTP는 제어 명령과 실제 파일 데이터를 분리하기 위해 두 개의 독립된 TCP 연결을 사용합니다. 제어 연결(Control Connection, 서버 포트 21)은 세션 전체 동안 열려 있으면서 ASCII 명령어(USER, PASS, LIST, RETR, STOR)를 주고받고, 데이터 연결(Data Connection, 서버 포트 20)은 파일이 전송될 때마다 열렸다가 전송 완료 후 닫힙니다.',
      ],
    },
    {
      subNum: '26.3',
      title: '전자우편 아키텍처: SMTP(푸시) · POP3/IMAP4(풀) 및 MIME 확장',
      paragraphs: [
        '전자우편 송신에는 메시지 전송 에이전트(MTA) 간에 메일을 밀어 넣는 푸시(Push) 프로토콜인 SMTP(TCP 포트 25)를 사용하며, 수신자가 메일 서버 사서함에서 메일을 꺼내 올 때는 메시지 접근 에이전트(MAA) 프로토콜인 POP3(TCP 포트 110: 다운로드 후 삭제/유지 단순 방식) 또는 IMAP4(TCP 포트 143: 서버 측 폴더 관리 및 부분 다운로드 지원)를 사용합니다.',
        '원래 SMTP는 7비트 ASCII 텍스트만 전송할 수 있으므로, 한글·이미지·오디오·첨부파일 같은 비-ASCII 이진 데이터를 7비트 ASCII 형식(Base64, Quoted-Printable)으로 변환해 전송하기 위해 MIME(Multipurpose Internet Mail Extensions) 헤더를 사용합니다.',
      ],
    },
    {
      subNum: '26.4',
      title: '원격 로그인: TELNET (평문, 포트 23) 대 SSH (암호화, 포트 22)',
      paragraphs: [
        'TELNET(TCP 포트 23)은 이기종 터미널 간 호환을 위해 네트워크 가상 터미널(NVT) 문자 집합을 사용하지만, 비밀번호를 포함한 모든 키 입력을 평문(Cleartext)으로 전송하여 도청에 완전히 노출됩니다. 이를 대체한 SSH(Secure Shell, TCP 포트 22)는 전송층 프로토콜(SSH-TRANS), 사용자 인증 프로토콜(SSH-AUTH), 연결 채널 다중화 프로토콜(SSH-CONN)의 3계층 구조로 암호화된 보안 원격 접속 및 포트 포워딩을 제공합니다.',
      ],
    },
  ],
};