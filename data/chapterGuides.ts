export interface ChapterGuide {
  summary: string;
  howTo: string[];
  takeaway: string;
}

export const CHAPTER_GUIDES: Record<string, ChapterGuide> = {
  ch1: {
    summary: '장치 간 물리적 연결 구조(Mesh, Star, Bus, Ring)와 데이터 전송 방향(Simplex, Half/Full-Duplex)에 따른 신뢰성 및 비용 차이를 다룹니다.',
    howTo: [
      '상단에서 NODES(n) 개수를 4~7로 바꾸며 필요 케이블 수와 포트 수 공식을 확인하세요.',
      'MESH, STAR, BUS, RING 탭을 전환해 구조 차이를 비교하세요.',
      '캔버스 위 연결선(Link)을 직접 클릭해 단선(Fault)을 유발하고 네트워크 생존 여부를 확인하세요.',
    ],
    takeaway: 'Mesh는 n(n-1)/2개의 링크가 필요해 비용이 높지만 단일 링크 단선 시 우회 경로가 존재해 결함 포용성이 가장 뛰어납니다.',
  },
  ch2: {
    summary: 'TCP/IP 5계층 프로토콜 스택을 따라 송신 측에서 헤더가 붙고(캡슐화), 수신 측에서 헤더가 제거되는(역캡슐화) 논리적·물리적 계층 구조를 학습합니다.',
    howTo: [
      'PAYLOAD 입력창에 원하는 영문 메시지를 직접 타이핑하세요.',
      '상단 STEP 버튼을 누르거나 좌/우 계층 박스를 클릭해 단계별로 이동하세요.',
      '1계층(Physical) 단계에서 입력한 텍스트가 실제 8비트 ASCII 이진수로 변환되는 것을 확인하세요.',
    ],
    takeaway: '동일 계층 간에는 논리적(Peer-to-Peer)으로 통신하지만, 실제 데이터는 물리 계층의 비트 신호를 통해서만 전달됩니다.',
  },
  ch3: {
    summary: '디지털 구형파는 기본 주파수(f)와 홀수 고조파(3f, 5f, 7f...)가 무한히 합성된 복합 아날로그 신호이며, 채널 대역폭(B)이 신호 품질을 결정합니다.',
    howTo: [
      'MAX HARMONIC 드롭다운에서 1f부터 15f까지 고조파 차수를 높여보세요.',
      '좌측 시간 영역(Time Domain)에서 파란색 합성 파형이 회색 점선(이상적 구형파)에 수렴하는 모습을 관찰하세요.',
      '우측 주파수 스펙트럼에서 차수가 높아질수록 진폭(1/n)이 줄어드는 것을 확인하세요.',
    ],
    takeaway: '전송 매체의 대역폭이 좁아 고차 고조파가 차단되면 수신 신호가 일그러져 비트 오인식(왜곡)이 발생합니다.',
  },
  ch4: {
    summary: '0과 1의 디지털 비트열을 전송 매체 위의 전압 파형(디지털 신호)으로 변환하는 회선 부호화 기법과 자기 동기화(Self-Synchronization) 원리를 실습합니다.',
    howTo: [
      'BIT STREAM 입력창에 연속된 0(예: 00000000) 또는 1(11111111)을 입력해 보세요.',
      'NRZ-L, NRZ-I, RZ, Manchester, Diff. Manchester, AMI 버튼을 번갈아 눌러 파형을 비교하세요.',
      '각 비트 중앙(Mid-bit)이나 경계에서 전압 전이(Transition)가 발생하는지 확인하세요.',
    ],
    takeaway: 'Manchester 계열은 매 비트 중앙마다 반드시 전압 전이가 일어나므로 별도의 클록 선 없이도 수신측 동기화가 유지됩니다.',
  },
  ch5: {
    summary: '디지털 데이터를 아날로그 반송파의 진폭(ASK), 주파수(FSK), 위상(PSK), 또는 진폭+위상 결합(QAM)에 실어 보내는 변조 기법을 학습합니다.',
    howTo: [
      '8-BIT DATA 입력창의 비트를 수정해 반송파 파형 변화를 확인하세요.',
      'ASK, FSK, PSK, 16-QAM 버튼을 눌러 한 심볼(Baud)당 전송 비트 수 차이를 비교하세요.',
      '우측 I-Q 성좌도(Constellation Diagram)에 찍히는 신호점의 개수와 배치를 관찰하세요.',
    ],
    takeaway: '16-QAM은 위상과 진폭을 조합해 16가지 상태를 만들므로 1 Baud당 4비트를 전송해 대역폭 효율을 극대화합니다.',
  },
  ch6: {
    summary: '하나의 고속 링크 대역폭을 여러 사용자가 공유하는 주파수 분할(FDM), 동기식 시분할(TDM), 코드 분할(CDMA) 다중화 기법을 비교합니다.',
    howTo: [
      'TDM 탭에서 데이터가 없는 Input B의 슬롯이 출력 프레임에서 빈 슬롯(--)으로 낭비되는 것을 확인하세요.',
      'FDM 탭에서 채널 간 간섭 방지를 위한 보호 대역(Guard Band) 배치를 확인하세요.',
      'CDMA 탭에서 각 지국의 전송 비트(+1, -1, 0)를 클릭해 바꾸고, 수신측 내적(S·c_i/4)으로 원본 비트가 복원되는 과정을 검증하세요.',
    ],
    takeaway: 'CDMA는 직교(Orthogonal) 칩 시퀀스를 사용하므로 여러 지국이 동시에 같은 주파수로 송신해도 내적 연산으로 완벽히 분리됩니다.',
  },
  ch7: {
    summary: '전송 매체를 통과할 때 발생하는 감쇠(-dB)와 증폭기 이득(+dB)의 누적 전력비 계산, 그리고 광섬유 코어-클래딩 경계면의 전반사 임계각 조건을 실습합니다.',
    howTo: [
      '케이블 손실(dB)과 증폭기 이득(dB) 숫자를 변경해 최종 순 이득(Net Gain)과 전력비(10^(dB/10))를 계산해 보세요.',
      '하단 슬라이더로 광선의 입사각(Incident Angle)을 임계각(60°) 이하와 이상으로 조절해 보세요.',
    ],
    takeaway: '광섬유 코어 내 입사각이 임계각보다 커야 전반사(Total Internal Reflection)가 일어나며, 작으면 클래딩 밖으로 굴절되어 손실됩니다.',
  },
  ch8: {
    summary: '전용 경로를 미리 설정하는 회선 교환(Circuit Switching)과 패킷 단위로 저장-후-전달(Store-and-Forward) 파이프라이닝하는 패킷 교환의 지연을 비교합니다.',
    howTo: [
      'DATA UNITS(패킷 수) 버튼을 2~5로 변경해 보세요.',
      '좌측 회선 교환의 Setup/Teardown 오버헤드 시간과 우측 패킷 교환의 파이프라이닝 총 소요 시간(T)을 비교하세요.',
    ],
    takeaway: '패킷 교환은 사전 연결 설정 지연이 없고 여러 링크가 동시에 패킷을 전달(파이프라이닝)하므로 버스트 데이터 전송에 유리합니다.',
  },
  ch9: {
    summary: '패킷이 여러 라우터를 거쳐 종단간(End-to-End) 전달될 때 네트워크 계층 주소(IP)와 데이터링크 계층 주소(MAC)가 어떻게 다르게 동작하는지 추적합니다.',
    howTo: [
      '상단 RUN 또는 STEP 버튼을 눌러 Alice → R1 → R2 → Bob 순서로 패킷을 이동시키세요.',
      '패킷 아래쪽 ACTIVE FRAME INSPECTOR 박스에서 L2 MAC 주소와 L3 IP 주소의 변화를 비교하세요.',
    ],
    takeaway: 'L3 IP 주소는 출발지부터 최종 목적지까지 불변이지만, L2 MAC 주소는 라우터(홉)를 건널 때마다 다음 홉 주소로 계속 교체됩니다.',
  },
  ch10: {
    summary: '송신측이 생성 다항식(Divisor)으로 모듈로-2(XOR) 나눗셈을 수행해 CRC 비트를 덧붙이고, 수신측이 신드롬(나머지)으로 전송 오류를 검출하는 원리입니다.',
    howTo: [
      'DATAWORD와 DIVISOR를 입력해 자동 생성된 CRC Remainder와 전송 코드워드를 확인하세요.',
      '가운데 CHANNEL 영역의 비트 박스를 클릭해 0↔1 비트 반전(오류 주입)을 일으키세요.',
      '우측 RECEIVER에서 Syndrome이 000이 아닐 때 오류가 검출되는지 확인하세요.',
    ],
    takeaway: '오류 패턴 E(x)가 생성 다항식 G(x)로 나누어떨어지지 않는 한 수신측 신드롬은 0이 아니므로 모든 단일·이중·홀수·버스트 오류를 검출합니다.',
  },
  ch11: {
    summary: '슬라이딩 윈도우 기반 오류 제어(Go-Back-N vs Selective Repeat)의 재전송 방식 차이와 HDLC 플래그 충돌 방지를 위한 비트 스터핑을 실습합니다.',
    howTo: [
      'Go-Back-N과 Selective Repeat 버튼을 전환하며 손실 프레임 이후의 후속 프레임 처리(DROP vs BUF)를 비교하세요.',
      '다이어그램의 F0~F5 박스를 클릭해 프레임 손실(LOST) 위치를 바꿔보세요.',
      '하단 입력창에 111111을 입력해 5번째 1 뒤에 파란색 0 비트가 자동 삽입(Stuffing)되는 것을 확인하세요.',
    ],
    takeaway: 'Go-Back-N은 순서가 어긋난 프레임을 폐기하고 일괄 재전송하지만, Selective Repeat는 버퍼에 저장한 뒤 손실 프레임만 선별 재전송합니다.',
  },
  ch12: {
    summary: '공유 매체에 여러 지국이 임의 접근할 때 트래픽 부하(G) 증가에 따른 Pure ALOHA, Slotted ALOHA, CSMA/CD의 처리율(S) 한계를 비교합니다.',
    howTo: [
      'OFFERED LOAD (G) 슬라이더를 0.1에서 3.0까지 움직여 보세요.',
      'G=0.5일 때 Pure ALOHA 최대 처리율(18.4%), G=1.0일 때 Slotted ALOHA 최대 처리율(36.8%)을 확인하세요.',
    ],
    takeaway: 'Slotted ALOHA는 시간 슬롯 동기화를 통해 충돌 위험 구간을 2Tfr에서 Tfr로 절반 줄여 최대 처리율을 2배로 높입니다.',
  },
  ch13: {
    summary: 'IEEE 802.3 이더넷 프레임의 최소 크기(64바이트) 보장 규칙과 10Mbps부터 10Gbps까지 세대별 MAC/물리 계층 진화를 다룹니다.',
    howTo: [
      'UPPER DATA(B) 입력값을 46바이트 미만(예: 20)으로 낮춰 Padding 바이트가 자동 추가되는지 확인하세요.',
      '하단 10Mbps ~ 10Gbps 탭을 눌러 전이중(Full-Duplex) 전환에 따른 CSMA/CD 폐기 과정을 확인하세요.',
    ],
    takeaway: '최소 64바이트(512비트) 제한은 반이중 CSMA/CD에서 송신 완료 전에 충돌 신호가 되돌아오는 왕복 전파 시간을 보장하기 위함입니다.',
  },
  ch14: {
    summary: '블루투스 피코넷에서 주국(Primary)과 종속국(Secondary)이 625μs 슬롯 단위로 시분할 이중(TDD) 통신하며 주파수를 도약(FHSS)하는 동작을 봅니다.',
    howTo: [
      '상단 RUN 또는 STEP 버튼을 눌러 Slot 0부터 Slot 3까지 진행시켜 보세요.',
      '짝수 슬롯에서는 Primary가 송신하고, 홀수 슬롯에서는 직전에 선택된 Secondary만 응답하는 규칙을 확인하세요.',
    ],
    takeaway: '블루투스는 매 슬롯(625μs)마다 반송파 주파수를 호핑(FHSS)하여 2.4GHz ISM 대역의 간섭을 회피합니다.',
  },
  ch15: {
    summary: '무선 LAN(IEEE 802.11)에서 숨겨진 터미널(Hidden Station) 충돌을 막기 위한 RTS/CTS 제어 프레임과 NAV(네트워크 할당 벡터) 타이머를 실습합니다.',
    howTo: [
      '우측 상단 RTS/CTS HANDSHAKE 토글 버튼을 ON/OFF로 전환해 보세요.',
      'ON 상태일 때 AP가 보낸 CTS를 들은 Station B가 NAV 기간 동안 전송을 연기하는 타임라인을 확인하세요.',
    ],
    takeaway: 'RTS/CTS는 실제 데이터 전송 전에 채널을 예약하고 주변 노드들의 NAV 타이머를 설정해 숨겨진 터미널 문제를 해결합니다.',
  },
  ch16: {
    summary: '셀룰러 이동통신의 주파수 재사용 클러스터 크기(N)에 따른 간섭 비율과 GEO, MEO, LEO 위성 궤도별 고도 및 왕복 지연(RTT)을 비교합니다.',
    howTo: [
      'CLUSTER SIZE (N) 버튼을 3, 4, 7로 바꾸며 동일 채널 재사용 비(D/R = √3N) 변화를 확인하세요.',
      '하단 GEO, MEO, LEO 탭을 눌러 궤도 고도에 따른 전파 왕복 지연(RTT) 차이를 비교하세요.',
    ],
    takeaway: '정지궤도(GEO) 위성은 3기만으로 전 지구를 커버하지만 고도가 35,786km로 높아 약 250ms 이상의 긴 전파 지연이 발생합니다.',
  },
  ch17: {
    summary: 'L2 투명 스위치가 수신 프레임의 출발지 MAC 주소를 학습(Learning)하고, 미등록 목적지에 대해 플러딩(Flooding)하는 테이블 동작을 실습합니다.',
    howTo: [
      '상단에서 Src Host와 Dst Host를 선택한 뒤 SEND FRAME 버튼을 누르세요.',
      '처음 통신할 때는 테이블에 목적지가 없어 모든 포트로 플러딩(FLOODING)되지만, 역방향 응답을 보낼 때는 학습된 포트로만 단일 전송(FORWARDING)되는 것을 확인하세요.',
    ],
    takeaway: '스위치는 오직 들어오는 프레임의 출발지(Source) MAC 주소와 포트 번호만 테이블에 기록하며, 목적지 주소는 조회용으로만 사용합니다.',
  },
  ch18: {
    summary: '클래스리스 주소 지정(CIDR)의 32비트 접두사(/n) 분할 계산과 포워딩 테이블의 최장 마스크 일치(Longest Mask Matching) 규칙을 실습합니다.',
    howTo: [
      '상단 IP 주소와 접두사 길이(/n)를 바꿔 네트워크 주소, 브로드캐스트 주소, 가용 호스트 수를 확인하세요.',
      '하단 DEST IP에 180.70.65.140 또는 180.70.65.200을 입력해 가장 긴 마스크(/26 > /25)가 선택되는지 확인하세요.',
    ],
    takeaway: '라우터 포워딩 테이블에서 목적지 IP가 여러 엔트리에 동시 매칭될 경우, 서브넷 마스크 길이가 가장 긴(/n이 큰) 경로가 최종 선택됩니다.',
  },
  ch19: {
    summary: 'NAPT(포트 주소 변환) 라우터가 다수의 사설 IP를 단일 공인 IP와 서로 다른 포트 번호로 매핑하는 과정과 IPv4 데이터그램 단편화를 실습합니다.',
    howTo: [
      'Host를 선택하고 NEW OUTBOUND SESSION을 눌러 외부 포트 번호가 1400, 1401...로 할당되는 테이블을 확인하세요.',
      '하단 TOTAL(B)과 MTU(B)를 조절해 각 단편의 MF 플래그와 8바이트 단위 Fragment Offset 계산을 검증하세요.',
    ],
    takeaway: 'IPv4 단편화 시 마지막 단편만 MF=0이며, 모든 단편의 페이로드 크기는 Offset 단위(8바이트) 계산을 위해 8의 배수로 분할됩니다.',
  },
  ch20: {
    summary: '링크 상태(Link State) 라우팅에서 다익스트라(Dijkstra) 알고리즘이 최소 비용 경로를 확장해 최단 경로 트리(SPT)를 구축하는 과정을 추적합니다.',
    howTo: [
      '그래프 간선 위의 숫자(Cost)를 직접 클릭해 가중치를 변경해 보세요.',
      '상단 STEP 버튼을 눌러 노드 A에서 출발해 Permanent 집합과 최단 경로 트리(파란선)가 확장되는 과정을 확인하세요.',
    ],
    takeaway: '링크 상태 라우팅은 전체 네트워크 토폴로지(LSDB)를 공유한 뒤 각 라우터가 독립적으로 Dijkstra 최단 경로 트리를 계산합니다.',
  },
  ch21: {
    summary: '멀티캐스트 라우팅에서 루프를 방지하는 역방향 경로 포워딩(RPF)과 그룹 멤버가 없는 서브넷의 트래픽을 차단하는 가지치기(Pruning)를 실습합니다.',
    howTo: [
      '우측 상단 PRUNING (R3) 버튼을 ON/OFF로 전환해 보세요.',
      'R2와 R3 사이의 비최단 횡단 링크로 들어온 패킷이 RPF 검사에 의해 폐기(DROP)되는 구조를 확인하세요.',
    ],
    takeaway: 'RPF는 패킷의 출발지(Source)로 가는 최단 경로 인터페이스로 수신된 패킷만 포워딩하여 멀티캐스트 패킷의 무한 루프를 차단합니다.',
  },
  ch22: {
    summary: '128비트 IPv6 주소의 선행 영 생략 및 영 압축(::) 표기법과 48비트 이더넷 MAC 주소를 64비트 인터페이스 식별자(EUI-64)로 변환하는 규칙을 실습합니다.',
    howTo: [
      '상단 입력창에 0000이 연속된 IPv6 주소를 입력해 최단 축약(::) 결과를 확인하세요.',
      '하단 MAC 주소를 수정해 첫 옥텟의 7번째 비트(U/L 비트) 반전 및 중앙 FFFE 삽입 결과를 검증하세요.',
    ],
    takeaway: '영 압축(::)은 모호성을 피하기 위해 한 IPv6 주소 내에서 가장 긴 연속 0 블록에 단 한 번만 사용할 수 있습니다.',
  },
  ch23: {
    summary: '전송층의 다중화/역다중화 포트 지정과 UDP 8바이트 헤더 및 IPv4 의사헤더(Pseudoheader)를 포함한 16비트 1의 보수 체크섬 계산을 실습합니다.',
    howTo: [
      'SrcPort, DstPort, Payload Bytes 값을 변경해 보세요.',
      '우측 UDP 헤더의 Total Length와 16비트 Checksum(16진수)이 실시간으로 재계산되는 것을 확인하세요.',
    ],
    takeaway: 'UDP는 IP 계층의 헤더 오류로 인해 잘못된 목적지 IP로 배달되는 것을 막기 위해 12바이트 IP 의사헤더를 포함해 체크섬을 계산합니다.',
  },
  ch24_fsm: {
    summary: 'TCP 연결 설정(3-Way Handshake)과 연결 해제(4-Way Handshake) 과정에서 클라이언트와 서버의 상태 전이 및 SYN/FIN 순서 번호 소비를 추적합니다.',
    howTo: [
      '상단 RUN 또는 STEP 버튼을 눌러 Step 1부터 Step 6까지 상태 전이를 진행하세요.',
      'SYN과 FIN 세그먼트 전송 후 확인응답 번호(ack)가 1씩 증가하는 것을 확인하세요.',
    ],
    takeaway: 'SYN과 FIN 플래그는 데이터를 싣지 않더라도 각각 1바이트의 순서 번호를 소비하며, 능동 종료 측은 2MSL 동안 TIME-WAIT 상태를 유지합니다.',
  },
  ch24_cc: {
    summary: 'TCP 혼잡 윈도우(cwnd)의 느린 시작(Slow Start)과 혼잡 회피(AIMD), 그리고 3 중복 ACK 발생 시 TCP Reno와 Tahoe의 회복 차이를 비교합니다.',
    howTo: [
      '+1 RTT 버튼을 반복 클릭해 ssthresh(16) 미만에서는 지수 증가, 이상에서는 선형(+1) 증가하는 곡선을 그리세요.',
      'INJECT 3 DUP ACKs와 INJECT TIMEOUT 버튼을 눌러 Reno(ssthresh로 절반 감소)와 Tahoe(1로 추락)의 차이를 비교하세요.',
    ],
    takeaway: 'TCP Reno는 3개의 중복 ACK를 경미한 혼잡으로 간주해 Fast Recovery를 수행함으로써 cwnd를 1로 떨어뜨리지 않고 처리량을 보존합니다.',
  },
  ch25: {
    summary: '클라이언트-서버 소켓 프로그래밍의 시스템 콜 호출 순서와 단일 큐 기반 반복적(Iterative) 서버 및 다중 프로세스 병행(Concurrent) 서버를 비교합니다.',
    howTo: [
      'CONCURRENT TCP SERVER와 ITERATIVE SERVER 버튼을 전환하며 서버 프로세스 구조를 비교하세요.',
      '좌측 시스템 콜 목록에서 accept()가 연결 전용 새 소켓을 반환하는 시점을 확인하세요.',
    ],
    takeaway: '병행 TCP 서버는 부모 프로세스가 연결 수락(accept)을 전담하고 자식 프로세스/스레드가 개별 클라이언트 통신을 병렬 처리합니다.',
  },
  ch26_dns: {
    summary: '도메인 이름 해석 시 로컬 DNS 리졸버가 Root → TLD → Authoritative 서버를 순차 조회하는 반복 질의(Iterative)와 캐싱 효과를 추적합니다.',
    howTo: [
      'CACHE: MISS 상태에서 STEP 버튼을 눌러 8단계 전체 질의/응답 흐름을 확인하세요.',
      'CACHE: HIT 버튼으로 전환해 로컬 DNS 캐시에 레코드가 있을 때 2단계 만에 즉시 응답되는 차이를 비교하세요.',
    ],
    takeaway: '호스트와 로컬 DNS 간에는 재귀 질의가 주로 쓰이지만, 부하 분산을 위해 로컬 DNS와 상위 네임서버 간에는 반복 질의가 사용됩니다.',
  },
  ch27: {
    summary: '웹 페이지(기본 HTML + 참조 이미지 객체)를 전송할 때 HTTP 비지속 연결과 지속 연결(순차/파이프라이닝)의 총 왕복 지연(RTT) 차이를 비교합니다.',
    howTo: [
      'EMBEDDED OBJECTS 개수를 1~4로 조절해 보세요.',
      'Non-Persistent, Persistent Sequential, Persistent Pipelined 탭을 눌러 소요 RTT 수식을 비교하세요.',
    ],
    takeaway: 'HTTP/1.1 지속 연결은 단일 TCP 세션을 재사용하여 매 객체마다 반복되는 TCP 3-Way Handshake 지연을 제거합니다.',
  },
  ch28: {
    summary: '문자 출현 빈도 기반의 허프만(Huffman) 무손실 가변 길이 부호화와 실시간 스트리밍에서 지연 변동(Jitter)을 흡수하는 재생 버퍼를 실습합니다.',
    howTo: [
      '상단 INPUT에 반복 문자가 많은 문자열을 입력해 ASCII 대비 비트 압축률을 확인하세요.',
      '하단 JITTER와 BUFFER THRESHOLD 슬라이더를 조절해 패킷 도착 지연이 임계치를 넘을 때 재생 폐기(DROP)가 발생하는지 확인하세요.',
    ],
    takeaway: '허프만 코딩은 어떤 코드도 다른 코드의 접두사가 되지 않는 접두사 코드(Prefix Code) 트리를 생성해 모호성 없이 데이터를 압축합니다.',
  },
  ch29: {
    summary: '중앙 서버 없는 구조적 P2P 네트워크인 Chord DHT 링(0~31)에서 각 노드의 핑거 테이블(Finger Table)을 이용해 키를 O(log N) 홉으로 탐색합니다.',
    howTo: [
      'START NODE와 LOOKUP KEY(0~31)를 변경하거나 원형 링 위의 노드를 직접 클릭해 보세요.',
      '우측 핑거 테이블(n + 2^(i-1) mod 32)을 따라 담당 후계자(Successor) 노드까지 이동하는 경로를 확인하세요.',
    ],
    takeaway: 'Chord는 키 k를 식별자 링에서 시계 방향으로 k와 같거나 가장 먼저 만나는 활성 노드(Successor)에 할당합니다.',
  },
  ch30: {
    summary: '네트워크 혼잡 완화를 위한 트래픽 성형(Traffic Shaping) 기법인 리키 버킷(일정 속도 방출)과 토큰 버킷(버스트 허용)의 동작 차이를 비교합니다.',
    howTo: [
      'INJECT BURST (+6 PKTS) 버튼을 연속으로 눌러 두 버킷의 큐/토큰 변화와 패킷 폐기(Drop) 수를 비교하세요.',
      'ADVANCE 1 TICK 버튼을 눌러 유휴 시간에 토큰 버킷에 크레딧이 적립되는 과정을 확인하세요.',
    ],
    takeaway: '리키 버킷은 입력이 몰려도 출력률을 엄격히 고정하지만, 토큰 버킷은 유휴 시간에 모은 토큰만큼 순간적인 버스트 전송을 허용합니다.',
  },
  ch31: {
    summary: '비대칭키 암호(RSA)의 소수 기반 공개키·개인키 생성 및 모듈러 거듭제곱 암복호화와 대칭키 블록 암호 모드(ECB vs CBC)의 패턴 은닉을 실습합니다.',
    howTo: [
      '서로 다른 두 소수(p, q)와 평문 숫자(M)를 선택해 암호문 C와 복호화 결과 M이 일치하는지 확인하세요.',
      '하단에서 ECB MODE와 CBC MODE를 전환해 동일한 평문 블록(0x4A)이 어떻게 다르게 암호화되는지 비교하세요.',
    ],
    takeaway: 'CBC 모드는 이전 암호문 블록을 현재 평문과 XOR한 뒤 암호화하므로 동일한 평문 블록이라도 전혀 다른 암호문을 생성해 패턴 노출을 막습니다.',
  },
  ch32: {
    summary: '네트워크 계층 보안 프로토콜 IPSec의 전송 모드와 터널 모드(VPN) 캡슐화 범위 차이, 그리고 상태 비저장 패킷 필터 방화벽의 ACL 규칙 매칭을 실습합니다.',
    howTo: [
      'IPSEC TUNNEL MODE와 TRANSPORT MODE를 전환해 원본 IP 헤더의 암호화 포함 여부를 확인하세요.',
      '하단 TEST DST PORT(:23, :22, :443, :8080) 버튼을 눌러 방화벽 ACL의 위에서 아래 순차 매칭 결과를 확인하세요.',
    ],
    takeaway: 'IPSec 터널 모드는 원본 IP 헤더까지 통째로 암호화하고 새 IP 헤더를 덧붙이므로 게이트웨이 간 VPN 구축에 사용됩니다.',
  },
};