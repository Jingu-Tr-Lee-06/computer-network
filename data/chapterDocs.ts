export interface DocSection {
  heading: string;
  content: string[];
  bullets?: string[];
  formulaOrRule?: string;
}

export interface ChapterDoc {
  chapterNum: string;
  title: string;
  subtitle: string;
  objectives: string[];
  sections: DocSection[];
  keyTerms: { term: string; def: string }[];
  checkpointQuestion: {
    q: string;
    a: string;
  };
}

export const CHAPTER_DOCS: Record<string, ChapterDoc> = {
  ch1: {
    chapterNum: 'Chapter 01',
    title: '개요 (Introduction)',
    subtitle: '데이터 통신의 5대 구성 요소, 데이터 흐름 방식 및 4가지 기본 네트워크 접속형태(Topology)',
    objectives: [
      '데이터 통신 시스템의 5가지 구성 요소와 전송 품질을 결정하는 4대 특성을 이해한다.',
      '단방향(Simplex), 반이중(Half-Duplex), 전이중(Full-Duplex) 통신 방식의 차이를 구분한다.',
      'Mesh, Star, Bus, Ring 접속형태의 물리적 링크 수 공식과 결함 포용성을 비교한다.',
    ],
    sections: [
      {
        heading: '1.1 데이터 통신(Data Communications)의 구성 요소',
        content: [
          '데이터 통신은 전선이나 무선 매체와 같은 전송 매체를 통해 두 장치 간에 데이터를 교환하는 과정입니다. 효과적인 통신 시스템은 전달성(Delivery), 정확성(Accuracy), 적시성(Timeliness), 파형 난조(Jitter)라는 4가지 기본 특성에 의존합니다.',
        ],
        bullets: [
          '메시지(Message): 통신의 대상이 되는 정보(텍스트, 숫자, 이미지, 오디오, 비디오).',
          '송신자(Sender) & 수신자(Receiver): 데이터 메시지를 보내고 받는 장치(컴퓨터, 워크스테이션, 전화기 등).',
          '전송 매체(Transmission Medium): 메시지가 송신자에서 수신자까지 이동하는 물리적 경로(꼬임쌍선, 동축, 광섬유, 라디오파).',
          '프로토콜(Protocol): 데이터 통신을 통제하는 규칙들의 집합으로, 통신 당사자 간의 약속을 정의합니다.',
        ],
      },
      {
        heading: '1.2 데이터 흐름 방향 (Data Flow)',
        content: [
          '두 장치 간의 통신은 신호가 흐르는 방향에 따라 세 가지 방식으로 분류됩니다.',
        ],
        bullets: [
          '단방향(Simplex): 통신이 한 방향으로만 이루어집니다. 두 장치 중 하나는 송신만, 다른 하나는 수신만 가능합니다(예: 키보드와 모니터).',
          '반이중(Half-Duplex): 각 지국이 송신과 수신을 모두 할 수 있지만, 동시에 할 수는 없습니다. 한 장치가 송신할 때 다른 장치는 수신만 해야 합니다(예: 무전기).',
          '전이중(Full-Duplex): 양쪽 지국이 동시에 송신과 수신을 수행할 수 있습니다. 링크 용량을 두 방향이 나누어 쓰거나 두 개의 물리적 경로를 사용합니다(예: 전화망, 현대 스위치 이더넷).',
        ],
      },
      {
        heading: '1.3 물리적 접속형태 (Physical Topologies)',
        content: [
          '접속형태(Topology)는 네트워크가 물리적으로 배치된 방식을 의미합니다. 둘 이상의 장치가 하나의 링크에 연결되고, 둘 이상의 링크가 하나의 접속형태를 구성합니다.',
        ],
        bullets: [
          '그물형(Mesh): 모든 장치가 다른 모든 장치와 전용 점대점(Point-to-Point) 링크를 가집니다. 보안성과 신뢰성이 뛰어나지만 케이블과 I/O 포트 비용이 매우 큽니다.',
          '성형(Star): 각 장치가 중앙 제어 장치(허브 또는 스위치)와 전용 점대점 링크로만 연결됩니다. 설치와 재구성이 쉽고 한 링크의 단선이 다른 링크에 영향을 주지 않지만, 중앙 허브가 고장 나면 전체가 마비됩니다.',
          '버스형(Bus): 하나의 긴 백본 케이블(트렁크)이 모든 장치를 연결하며, 각 장치는 탭(Tap)과 유도선(Drop line)으로 연결됩니다. 백본 케이블이 단선되면 반사파가 발생해 전체 전송이 중단됩니다.',
          '링형(Ring): 각 장치가 자신의 양옆에 있는 두 장치와만 전용 점대점 연결을 맺습니다. 신호는 한 방향으로 순환하며 각 장치의 리피터를 거쳐 재생됩니다.',
        ],
        formulaOrRule: '완전연결 Mesh 필요 케이블 수 = n(n - 1) / 2   |   장치당 필요 I/O 포트 수 = n - 1',
      },
    ],
    keyTerms: [
      { term: 'Protocol (프로토콜)', def: '데이터 통신을 규율하는 규칙의 집합(구문, 의미, 타이밍 정의).' },
      { term: 'Point-to-Point (점대점)', def: '두 장치 간에 전용 링크를 제공하는 연결 방식.' },
      { term: 'Multipoint (다중점)', def: '둘 이상의 특정 장치가 단일 링크의 용량을 공유하는 연결 방식.' },
      { term: 'Jitter (지터)', def: '패킷 도착 시간의 불균일한 변동으로 실시간 오디오/비디오 품질을 저하시키는 요인.' },
    ],
    checkpointQuestion: {
      q: '6개의 노드를 완전연결 그물형(Full-Mesh)으로 구성할 때 필요한 물리적 케이블 수와 각 노드가 가져야 할 I/O 포트 수는 각각 몇 개인가?',
      a: '케이블 수 = 6 × (6 - 1) / 2 = 15개, 각 노드당 필요 I/O 포트 수 = 6 - 1 = 5개입니다.',
    },
  },
  ch2: {
    chapterNum: 'Chapter 02',
    title: '네트워크 모델 (Network Models)',
    subtitle: '프로토콜 계층화 원리, TCP/IP 5계층 프로토콜 그룹 및 캡슐화/역캡슐화 메커니즘',
    objectives: [
      '프로토콜 계층화의 두 가지 핵심 원리(양방향 대칭 임무, 동일 계층 간 논리적 객체 일치)를 설명할 수 있다.',
      'TCP/IP 5계층의 각 계층별 역할, PDU 명칭, 주소 지정 체계를 구분한다.',
      '송신 호스트의 캡슐화와 수신 호스트의 역캡슐화 과정을 단계별로 추적할 수 있다.',
    ],
    sections: [
      {
        heading: '2.1 프로토콜 계층화 (Protocol Layering)',
        content: [
          '복잡한 네트워크 통신 작업을 관리 가능한 작은 모듈 단위로 나누는 것을 프로토콜 계층화라고 합니다. 계층화를 설계할 때는 두 가지 기본 원리를 따릅니다.',
        ],
        bullets: [
          '제1원리: 양방향 통신을 원한다면 각 계층이 양방향으로 서로 반대되는 두 가지 임무(예: 암호화/복호화, 캡슐화/역캡슐화)를 수행할 수 있어야 합니다.',
          '제2원리: 양측 사이트의 동일 계층(Peer Layer) 아래에 놓인 객체(PDU)는 서로 동일해야 합니다.',
        ],
      },
      {
        heading: '2.2 TCP/IP 프로토콜 그룹 (5계층 모델)',
        content: [
          '현대 인터넷의 표준 아키텍처인 TCP/IP 프로토콜 그룹은 하위부터 물리, 데이터링크, 네트워크, 전송, 응용의 5개 계층으로 구성됩니다.',
        ],
        bullets: [
          '5계층 응용층(Application): 사용자에게 직접 네트워크 서비스를 제공합니다(HTTP, DNS, SMTP, FTP, SSH). PDU는 메시지(Message)입니다.',
          '4계층 전송층(Transport): 프로세스 대 프로세스(Process-to-Process) 전달을 책임집니다(TCP, UDP). 16비트 포트 번호를 사용하며 PDU는 세그먼트(Segment) 또는 사용자 데이터그램입니다.',
          '3계층 네트워크층(Network): 호스트 대 호스트(Host-to-Host) 패킷 전달과 최적 경로 라우팅을 수행합니다(IP, ICMP, ARP). 32비트/128비트 논리적 IP 주소를 사용하며 PDU는 데이터그램(Datagram)입니다.',
          '2계층 데이터링크층(Data-Link): 인접한 노드 간(Node-to-Node / Hop-by-Hop) 프레임 전달을 담당합니다(Ethernet, Wi-Fi, PPP). 48비트 물리적 MAC 주소를 사용하며 PDU는 프레임(Frame)입니다.',
          '1계층 물리층(Physical): 프레임의 개별 비트(Bit)를 전기적·광학적 신호로 변환해 전송 매체로 내보냅니다.',
        ],
        formulaOrRule: 'PDU 변환 흐름: Message (L5) → Segment (L4) → Datagram (L3) → Frame (L2) → Bits (L1)',
      },
      {
        heading: '2.3 캡슐화(Encapsulation)와 역캡슐화(Decapsulation)',
        content: [
          '송신 호스트에서는 상위 계층에서 내려온 데이터(페이로드)에 각 계층의 제어 정보가 담긴 헤더(Header, L2에서는 트레일러 포함)를 덧붙여 하위 계층으로 전달합니다. 반대로 수신 호스트에서는 하위 계층부터 헤더를 하나씩 제거하며 오류를 검사하고 상위 계층으로 페이로드를 올려보냅니다.',
          '중간 라우터는 물리층, 데이터링크층, 네트워크층까지만 관여하여 링크 계층 헤더(MAC)를 교체하고, 종단 호스트는 5개 계층 전체를 처리합니다.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Encapsulation (캡슐화)', def: '상위 계층 데이터에 현재 계층의 헤더(및 트레일러)를 덧붙여 새로운 PDU를 만드는 과정.' },
      { term: 'Logical Connection (논리적 연결)', def: '양 끝단 호스트의 동일 계층(Peer-to-Peer)끼리 가상의 직접 통신을 하는 것처럼 동작하는 개념.' },
      { term: 'Port Address (포트 주소)', def: '호스트 내에서 실행 중인 특정 응용 프로세스를 식별하는 16비트 주소(0~65535).' },
    ],
    checkpointQuestion: {
      q: '패킷이 송신 호스트에서 2개의 라우터를 거쳐 수신 호스트로 전달될 때, 데이터링크 계층(2계층)의 역캡슐화 및 재캡슐화는 총 몇 번 일어나는가?',
      a: '송신 호스트(캡슐화 1회), 라우터 1(역캡슐화 1회 + 재캡슐화 1회), 라우터 2(역캡슐화 1회 + 재캡슐화 1회), 수신 호스트(역캡슐화 1회)가 발생합니다.',
    },
  },
  ch9: {
    chapterNum: 'Chapter 09',
    title: '데이터링크층 소개 (Introduction to Data-Link Layer)',
    subtitle: '노드 대 노드(Node-to-Node) 전달, 링크 계층 주소 지정 및 ARP 동작 원리',
    objectives: [
      '네트워크 계층의 종단간 주소(IP)와 데이터링크 계층의 홉간 주소(MAC)의 역할 차이를 명확히 구분한다.',
      '전송 중 링크 계층 주소는 홉마다 바뀌지만 네트워크 계층 주소는 불변인 이유를 이해한다.',
    ],
    sections: [
      {
        heading: '9.1 노드와 링크 (Nodes and Links)',
        content: [
          '데이터링크층의 핵심 임무는 인접한 한 노드에서 다음 노드(Node-to-Node)로 프레임을 안전하게 전달하는 것입니다. 호스트와 라우터는 노드(Node)이며, 이들을 연결하는 네트워크 구간은 링크(Link)에 해당합니다.',
        ],
      },
      {
        heading: '9.2 두 가지 주소 체계의 공존 (IP vs. MAC)',
        content: [
          '인터넷에서 패킷을 최종 목적지까지 배달하려면 종단간(End-to-End) 식별자와 구간별(Hop-by-Hop) 식별자가 모두 필요합니다.',
        ],
        bullets: [
          '네트워크 계층 주소(IP): 발신지 호스트와 최종 목적지 호스트를 식별하며 패킷이 라우터를 거치는 동안 절대 변하지 않습니다.',
          '링크 계층 주소(MAC): 현재 링크 상에서 프레임을 보낼 직전 노드와 받을 다음 홉 노드를 식별하며, 라우터를 지날 때마다 다음 구간의 링크 주소로 새롭게 교체됩니다.',
        ],
        formulaOrRule: '프레임 헤더의 주소 배치 관례: [ 목적지 MAC (Dst Link) | 출발지 MAC (Src Link) | 상위 IP 데이터그램 ]',
      },
    ],
    keyTerms: [
      { term: 'Link-Layer Address (MAC)', def: '로컬 네트워크(LAN) 내에서 노드를 물리적으로 식별하는 48비트(6바이트) 주소.' },
      { term: 'ARP (Address Resolution Protocol)', def: '다음 홉 노드의 논리적 IP 주소를 이용해 해당 노드의 물리적 MAC 주소를 동적으로 알아내는 프로토콜.' },
    ],
    checkpointQuestion: {
      q: '이더넷 프레임 헤더에서 출발지 MAC 주소보다 목적지 MAC 주소를 앞에 배치하는 이유는 무엇인가?',
      a: '수신측 네트워크 인터페이스 카드(NIC)가 프레임의 맨 앞부분만 읽고 자신의 MAC 주소(또는 브로드캐스트 주소)와 일치하지 않으면 나머지 비트를 버퍼에 저장하지 않고 즉시 폐기하여 처리 효율을 높이기 위함입니다.',
    },
  },
  ch10: {
    chapterNum: 'Chapter 10',
    title: '오류 검출과 오류 정정 (Error Detection and Correction)',
    subtitle: '블록 코딩, 해밍 거리(Hamming Distance), 순환 중복 검사(CRC) 및 체크섬',
    objectives: [
      '단일 비트 오류와 버스트 오류(Burst Error)의 차이를 이해한다.',
      '생성 다항식(Generator Polynomial)을 이용한 CRC 모듈로-2(XOR) 나눗셈 부호화 및 복호화 과정을 계산할 수 있다.',
    ],
    sections: [
      {
        heading: '10.1 오류의 유형과 중복(Redundancy)',
        content: [
          '전송 매체 상의 전자기 간섭은 신호의 모양을 변형시켜 비트 오류를 유발합니다. 오류 검출 및 정정의 핵심 원리는 송신측이 원본 데이터워드(k비트)에 잉여 비트(r비트)를 추가해 코드워드(n = k + r비트)를 전송하는 것입니다.',
        ],
        bullets: [
          '단일 비트 오류(Single-bit Error): 데이터 단위 내에서 오직 1개의 비트만 0→1 또는 1→0으로 바뀐 경우입니다.',
          '버스트 오류(Burst Error): 2개 이상의 비트가 연속 또는 일정 구간 내에서 손상된 경우로, 첫 번째 손상 비트부터 마지막 손상 비트까지의 길이를 버스트 길이로 측정합니다.',
        ],
      },
      {
        heading: '10.3 순환 중복 검사 (CRC: Cyclic Redundancy Check)',
        content: [
          'CRC는 이더넷, Wi-Fi, HDLC 등 현대 유무선 링크 계층에서 가장 널리 쓰이는 강력한 오류 검출 기법입니다. 송신자와 수신자는 사전에 (r + 1)비트 길이의 약속된 생성자(Divisor, G)를 공유합니다.',
        ],
        bullets: [
          '송신측 부호화: k비트 데이터워드 뒤에 r개의 0을 붙인 뒤, 생성자 G로 모듈로-2(자리올림 없는 XOR) 나눗셈을 수행하여 얻은 r비트 나머지(CRC)를 0 자리에 채워 전송합니다.',
          '수신측 복호화: 수신된 n비트 코드워드를 동일한 생성자 G로 나누어 나머지(Syndrome)가 모두 0이면 오류 없음으로 수락하고, 0이 아니면 오류가 발생한 것으로 판단해 프레임을 폐기합니다.',
        ],
        formulaOrRule: '최소 해밍 거리 조건: s개 오류 검출 → d_min = s + 1   |   t개 오류 정정 → d_min = 2t + 1',
      },
    ],
    keyTerms: [
      { term: 'Hamming Distance (해밍 거리)', def: '길이가 같은 두 이진 워드에서 서로 다른 비트 위치의 개수(XOR 연산 후 1의 개수).' },
      { term: 'Syndrome (신드롬)', def: '수신측에서 코드워드를 생성자로 나눈 나머지 비트열. 0이면 무오류, 0이 아니면 오류 검출.' },
    ],
    checkpointQuestion: {
      q: '생성자(Divisor)의 길이가 4비트(예: 1011)일 때, 데이터워드 뒤에 덧붙여야 하는 CRC 비트의 길이는 몇 비트인가?',
      a: '생성자 길이보다 1 작은 r = 4 - 1 = 3비트입니다.',
    },
  },
  ch18: {
    chapterNum: 'Chapter 18',
    title: '네트워크층의 소개 (Introduction to Network Layer)',
    subtitle: 'IPv4 클래스리스 주소 지정(CIDR), 서브넷팅 블록 계산 및 최장 마스크 일치',
    objectives: [
      'CIDR 표기법(/n)으로부터 네트워크 주소, 브로드캐스트 주소, 블록 크기를 정확히 산출할 수 있다.',
      '라우터 포워딩 테이블에서 최장 프리픽스(마스크) 일치 규칙이 적용되는 원리를 이해한다.',
    ],
    sections: [
      {
        heading: '18.2 클래스리스 주소 지정 (Classless Addressing / CIDR)',
        content: [
          '클래스풀(A, B, C 클래스) 주소 지정의 심각한 주소 고갈 문제를 해결하기 위해 도입된 CIDR은 32비트 IPv4 주소를 가변 길이의 접두사(Prefix, n비트)와 접미사(Suffix, 32-n비트)로 나눕니다.',
        ],
        bullets: [
          '블록 크기(N): 할당된 전체 주소 개수는 2^(32 - n)개입니다.',
          '첫 번째 주소(네트워크 주소): 접미사(하위 32-n비트)를 모두 0으로 설정한 주소로, 네트워크 자체를 식별합니다.',
          '마지막 주소(직접 브로드캐스트 주소): 접미사를 모두 1로 설정한 주소입니다.',
        ],
        formulaOrRule: 'First Address = IP AND Mask   |   Last Address = IP OR (NOT Mask)   |   Size = 2^(32 - n)',
      },
      {
        heading: '18.3 최장 마스크 일치 (Longest Mask Matching)',
        content: [
          '주소 집약(Route Aggregation)과 서브넷 분할이 혼재된 라우팅 테이블에서는 하나의 목적지 IP가 여러 엔트리와 동시에 매칭될 수 있습니다. 이때 라우터는 서브넷 마스크 길이가 가장 긴(/n 값이 가장 큰) 가장 구체적인 경로를 선택합니다.',
        ],
      },
    ],
    keyTerms: [
      { term: 'CIDR (Classless Inter-Domain Routing)', def: '클래스 구분 없이 슬래시(/n) 접두사 길이로 네트워크 크기를 유연하게 할당하는 체계.' },
      { term: 'Route Aggregation (경로 집약)', def: '인접한 여러 하위 네트워크 블록을 하나의 상위 접두사로 묶어 라우팅 테이블 크기를 줄이는 기법.' },
    ],
    checkpointQuestion: {
      q: '192.168.10.75/26 주소가 속한 서브넷의 네트워크 주소와 브로드캐스트 주소는 무엇인가?',
      a: '/26은 블록 크기가 2^(32-26) = 64이므로 [0~63], [64~127] 구간 중 두 번째 블록에 속합니다. 따라서 네트워크 주소는 192.168.10.64, 브로드캐스트 주소는 192.168.10.127입니다.',
    },
  },
  ch20: {
    chapterNum: 'Chapter 20',
    title: '유니캐스트 라우팅 (Unicast Routing)',
    subtitle: '거리 벡터 라우팅(Bellman-Ford / RIP) vs 링크 상태 라우팅(Dijkstra / OSPF)',
    objectives: [
      '거리 벡터 라우팅의 동작 원리와 무한 카운트(Count-to-Infinity) 문제의 해결책을 이해한다.',
      '링크 상태 라우팅에서 Dijkstra 최단 경로 트리(SPT)가 단계별로 확장되는 과정을 추적할 수 있다.',
    ],
    sections: [
      {
        heading: '20.2.1 거리 벡터 라우팅 (Distance Vector / RIP)',
        content: [
          '각 라우터는 전체 네트워크 지도를 알지 못하며, 오직 직접 연결된 이웃 라우터에게 자신의 거리 벡터(목적지까지의 최소 비용 목록)를 주기적으로 교환하여 벨만-포드(Bellman-Ford) 방정식으로 테이블을 갱신합니다.',
        ],
        bullets: [
          '장점: 구현이 단순하고 계산 부하가 적습니다.',
          '단점: 링크 단선 등 나쁜 소식이 느리게 전파되어 라우팅 루프가 생기는 무한 카운트(Count-to-Infinity) 문제가 발생하며, 이를 완화하기 위해 수평 분할(Split Horizon)과 포이즌 리버스(Poison Reverse)를 사용합니다.',
        ],
        formulaOrRule: 'Bellman-Ford 방정식: D_x(y) = min_v { c(x, v) + D_v(y) }',
      },
      {
        heading: '20.2.2 링크 상태 라우팅 (Link State / OSPF)',
        content: [
          '모든 라우터가 자신의 인접 링크 상태 패킷(LSP)을 네트워크 전체에 플러딩(Flooding)하여 동일한 전체 토폴로지 지도(LSDB)를 구축한 뒤, 각자 독립적으로 다익스트라(Dijkstra) 알고리즘을 실행해 자신을 루트로 하는 최단 경로 트리(SPT)를 만듭니다.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Split Horizon (수평 분할)', def: '특정 인터페이스를 통해 학습한 경로 정보는 다시 그 인터페이스로 되돌려 보내지 않는 루프 방지 규칙.' },
      { term: 'LSDB (Link State Database)', def: '영역 내 모든 라우터가 LSP 플러딩을 통해 동일하게 유지하는 전체 네트워크 링크 상태 지도.' },
    ],
    checkpointQuestion: {
      q: '거리 벡터 라우팅과 링크 상태 라우팅 중, 라우팅 테이블 수렴 속도가 빠르고 계층적 영역(Area) 분할을 지원하는 프로토콜은 무엇인가?',
      a: '링크 상태(Link State) 라우팅 기반의 OSPF입니다.',
    },
  },
  ch24_cc: {
    chapterNum: 'Chapter 24',
    title: 'TCP 혼잡 제어 (TCP Congestion Control)',
    subtitle: '느린 시작(Slow Start), 혼잡 회피(AIMD), 빠른 재전송 및 Reno vs Tahoe 비교',
    objectives: [
      'Slow Start의 지수 증가 구간과 Congestion Avoidance의 선형 증가(AIMD) 구간 전환 조건을 설명할 수 있다.',
      '타임아웃(Timeout) 발생 시와 3개의 중복 ACK 수신 시 cwnd와 ssthresh의 변화 차이를 구분한다.',
    ],
    sections: [
      {
        heading: '24.3.7 혼잡 제어 정책의 3단계',
        content: [
          'TCP는 수신측 광고 윈도우(rwnd) 외에 네트워크 내부 혼잡을 제어하기 위한 혼잡 윈도우(cwnd)를 유지하며, 실제 송신 윈도우 크기는 min(rwnd, cwnd)로 결정됩니다.',
        ],
        bullets: [
          '1. 느린 시작(Slow Start, 지수 증가): 연결 초기 cwnd = 1 MSS에서 시작해 ACK가 도착할 때마다 cwnd를 1 MSS씩 늘려 결과적으로 1 RTT마다 cwnd가 2배씩 지수적으로 증가합니다(cwnd < ssthresh 구간).',
          '2. 혼잡 회피(Congestion Avoidance, 가산 증가): cwnd가 임계값(ssthresh)에 도달하면 네트워크 혼잡에 대비해 1 RTT당 cwnd를 1 MSS씩만 선형적으로 증가시킵니다.',
          '3. 혼잡 감지 및 회복(Multiplicative Decrease): 타임아웃 발생 시 심각한 혼잡으로 간주하여 ssthresh = cwnd / 2로 줄이고 cwnd = 1 MSS로 초기화합니다.',
        ],
        formulaOrRule: '송신 윈도우 크기 = min(rwnd, cwnd)   |   혼잡 발생 시: ssthresh = max(2, floor(cwnd / 2))',
      },
      {
        heading: 'TCP Tahoe vs. TCP Reno의 결정적 차이',
        content: [
          '송신측이 동일한 순서 번호에 대한 중복 ACK를 연속 3번(3 Duplicate ACKs) 수신하면, 타이머 만료 전이라도 해당 세그먼트가 유실된 것으로 판단해 즉시 재전송(Fast Retransmit)합니다.',
        ],
        bullets: [
          'TCP Tahoe: 타임아웃과 3 중복 ACK를 구분하지 않고 무조건 cwnd = 1 MSS로 떨어뜨린 뒤 Slow Start부터 다시 시작합니다.',
          'TCP Reno: 3 중복 ACK 수신 시에는 후속 세그먼트들이 수신측에 도달하고 있다는 신호(경미한 혼잡)로 보아, 빠른 회복(Fast Recovery)을 수행해 cwnd를 1이 아닌 새로운 ssthresh 값으로 절반만 줄이고 곧바로 혼잡 회피(선형 증가)를 이어갑니다.',
        ],
      },
    ],
    keyTerms: [
      { term: 'AIMD (Additive Increase Multiplicative Decrease)', def: '혼잡이 없을 때는 전송률을 선형(가산)으로 조금씩 높이고, 혼잡 감지 시에는 절반(승산)으로 급격히 줄이는 제어 원리.' },
      { term: 'Fast Recovery (빠른 회복)', def: 'TCP Reno에서 3 중복 ACK 발생 시 Slow Start를 생략하고 ssthresh 수준에서 선형 증가로 복귀하는 기법.' },
    ],
    checkpointQuestion: {
      q: 'TCP Reno 환경에서 현재 cwnd = 20 MSS, ssthresh = 16 MSS인 상태로 통신하던 중 3개의 중복 ACK가 발생했다면, 직후의 ssthresh와 cwnd는 각각 얼마로 조정되는가?',
      a: 'ssthresh는 현재 cwnd의 절반인 10 MSS로 설정되고, Fast Recovery에 의해 cwnd 역시 10 MSS(또는 중복 ACK 보상 포함 13 MSS 후 선형 증가)로 조정됩니다.',
    },
  },
};