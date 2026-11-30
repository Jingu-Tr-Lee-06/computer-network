export interface DsSectionMeta {
  num: string;
  title: string;
  simTopic: string;
}

export interface DsChapterItem {
  id: string;
  num: string;
  title: string;
  tag: string;
  sections: DsSectionMeta[];
}

export interface DsCurriculumGroup {
  part: string;
  title: string;
  chapters: DsChapterItem[];
}

export const DS_CURRICULUM: DsCurriculumGroup[] = [
  {
    part: 'Part I',
    title: '기초 개념과 순환 · 배열 (1~3장)',
    chapters: [
      {
        id: 'ds_ch1',
        num: 'Ch.01',
        title: '자료구조와 알고리즘',
        tag: 'Data Structures & Algorithms',
        sections: [
          { num: '1.1', title: '자료구조와 알고리즘 · 추상 데이터 타입(ADT)', simTopic: 'ADT 명세 구조와 자료구조 분류 매트릭스' },
          { num: '1.2', title: '알고리즘의 성능 분석 (시간복잡도와 빅오 표기법)', simTopic: '입력 크기 N에 따른 Big-O 연산 횟수 곡선 비교기' },
        ],
      },
      {
        id: 'ds_ch2',
        num: 'Ch.02',
        title: '순환 (Recursion)',
        tag: 'Recursion',
        sections: [
          { num: '2.1', title: '순환의 원리 (팩토리얼 · 거듭제곱 · 피보나치)', simTopic: '순환 호출 스택 프레임과 중복 호출 트리 추적기' },
          { num: '2.2', title: '하노이 탑 문제 (Tower of Hanoi)', simTopic: '하노이 탑 원반 이동 애니메이션 (2ⁿ - 1 검증)' },
        ],
      },
      {
        id: 'ds_ch3',
        num: 'Ch.03',
        title: '배열, 구조체, 포인터',
        tag: 'Arrays, Structs & Pointers',
        sections: [
          { num: '3.1', title: '배열의 응용: 다항식(Polynomial)과 희소 행렬(Sparse Matrix)', simTopic: '다항식 항 배열 표현 및 희소 행렬 전치 시뮬레이터' },
          { num: '3.2', title: '구조체와 포인터 · 동적 메모리 할당(malloc/free)', simTopic: '포인터 역참조 및 힙 동적 할당 메모리 블록 추적기' },
        ],
      },
    ],
  },
  {
    part: 'Part II',
    title: '선형 자료구조 (4~7장)',
    chapters: [
      {
        id: 'ds_ch4',
        num: 'Ch.04',
        title: '스택 (Stack)',
        tag: 'Stack',
        sections: [
          { num: '4.1', title: '스택의 개념과 배열/동적 배열 스택 구현', simTopic: 'Push/Pop 및 괄호 검사 스택 상태 머신' },
          { num: '4.2', title: '스택의 응용: 후위 표기식 변환·계산 및 미로 탐색', simTopic: '중위→후위 표기식 변환 & 피연산자 스택 계산기' },
        ],
      },
      {
        id: 'ds_ch5',
        num: 'Ch.05',
        title: '큐 (Queue)',
        tag: 'Queue & Deque',
        sections: [
          { num: '5.1', title: '선형 큐와 원형 큐(Circular Queue)', simTopic: 'front/rear 모듈러 포인터 & 포화·공백 판별 링' },
          { num: '5.2', title: '덱(Deque)과 큐의 응용 (버퍼 · 시뮬레이션)', simTopic: '전단/후단 양방향 삽입·삭제 덱 시뮬레이터' },
        ],
      },
      {
        id: 'ds_ch6',
        num: 'Ch.06',
        title: '연결 리스트 I (단순 연결 리스트)',
        tag: 'Singly Linked List',
        sections: [
          { num: '6.1', title: '리스트 ADT와 배열 리스트 vs 단순 연결 리스트', simTopic: '단순 연결 리스트 노드 삽입·삭제 포인터 추적기' },
          { num: '6.2', title: '연결 리스트의 응용: 다항식 덧셈과 리스트 역순', simTopic: '3포인터(p, q, r) 역순 연결 & 다항식 항 병합' },
        ],
      },
      {
        id: 'ds_ch7',
        num: 'Ch.07',
        title: '연결 리스트 II (원형 · 이중 · 연결 스택/큐)',
        tag: 'Circular & Doubly Linked List',
        sections: [
          { num: '7.1', title: '원형 연결 리스트(Circular Linked List)', simTopic: '헤드 포인터 기준 원형 순환 삽입·삭제 추적기' },
          { num: '7.2', title: '이중 연결 리스트(Doubly Linked List)와 연결된 스택·큐', simTopic: 'llink/rlink 양방향 포인터 4단계 갱신 시뮬레이터' },
        ],
      },
    ],
  },
  {
    part: 'Part III',
    title: '트리와 우선순위 큐 (8~9장)',
    chapters: [
      {
        id: 'ds_ch8',
        num: 'Ch.08',
        title: '트리 (Tree)',
        tag: 'Trees & BST',
        sections: [
          { num: '8.1', title: '트리의 개념과 이진 트리 순회 (전위 · 중위 · 후위 · 레벨)', simTopic: '이진 트리 순회 방문 순서 & 수식 트리 계산기' },
          { num: '8.2', title: '스레드 이진 트리(Threaded Binary Tree)', simTopic: '중위 후속자(Inorder Successor) 스레드 링크 추적' },
          { num: '8.3', title: '이진 탐색 트리(Binary Search Tree)', simTopic: 'BST 탐색·삽입 및 차수별(0·1·2) 후계자 삭제' },
        ],
      },
      {
        id: 'ds_ch9',
        num: 'Ch.09',
        title: '우선순위 큐 (Priority Queue)',
        tag: 'Heap & Huffman',
        sections: [
          { num: '9.1', title: '우선순위 큐와 힙(Heap)의 삽입·삭제 연산', simTopic: '최대/최소 힙 Up-Heap & Down-Heap 배열 트리' },
          { num: '9.2', title: '힙 정렬(Heap Sort)과 허프만 코드(Huffman Codes)', simTopic: '빈도 기반 최소 힙 병합 허프만 트리 생성기' },
        ],
      },
    ],
  },
  {
    part: 'Part IV',
    title: '그래프 · 정렬 · 탐색 (10~13장)',
    chapters: [
      {
        id: 'ds_ch10',
        num: 'Ch.10',
        title: '그래프 I (표현과 탐색)',
        tag: 'Graph Traversal',
        sections: [
          { num: '10.1', title: '그래프의 용어와 표현 (인접 행렬 · 인접 리스트)', simTopic: '무방향/방향 그래프 인접 행렬·리스트 변환기' },
          { num: '10.2', title: '그래프의 탐색: 깊이 우선 탐색(DFS)과 너비 우선 탐색(BFS)', simTopic: '스택(DFS) vs 큐(BFS) 방문 순서 추적기' },
        ],
      },
      {
        id: 'ds_ch11',
        num: 'Ch.11',
        title: '그래프 II (MST · 최단 경로 · 위상 정렬)',
        tag: 'MST, Shortest Path & DAG',
        sections: [
          { num: '11.1', title: '신장 트리와 최소 비용 신장 트리 (Kruskal · Prim)', simTopic: 'Union-Find Kruskal & 정점 확장 Prim 시뮬레이터' },
          { num: '11.2', title: '최단 경로 (Dijkstra · Floyd)와 위상 정렬(Topological Sort)', simTopic: 'Dijkstra 거리 배열 갱신 & 진입차수 위상 정렬' },
        ],
      },
      {
        id: 'ds_ch12',
        num: 'Ch.12',
        title: '정렬 (Sorting)',
        tag: 'Sorting Algorithms',
        sections: [
          { num: '12.1', title: '기본 정렬과 셸 정렬 (선택 · 삽입 · 버블 · 셸)', simTopic: '패스별 비교·교환 카운터 및 Gap 감소 시각화' },
          { num: '12.2', title: '고급 정렬과 선형 정렬 (합병 · 퀵 · 기수 정렬)', simTopic: '퀵 정렬 피벗 분할 & 기수 정렬 버킷 분배기' },
        ],
      },
      {
        id: 'ds_ch13',
        num: 'Ch.13',
        title: '탐색과 해싱 (Search & Hashing)',
        tag: 'Search Trees & Hashing',
        sections: [
          { num: '13.1', title: '순차 탐색 · 이진 탐색 · 보간 탐색', simTopic: '이진 탐색 vs 보간 탐색 탐색 위치 비교기' },
          { num: '13.2', title: '균형 이진 탐색 트리 (AVL 트리 · 2-3-4 트리)', simTopic: 'AVL LL/RR/LR/RL 균형 회전 시뮬레이터' },
          { num: '13.3', title: '해싱(Hashing)과 충돌 해결 (선형·이차·이중해싱·체이닝)', simTopic: '개방 주소법 군집화 vs 체이닝 해시 테이블' },
        ],
      },
    ],
  },
];