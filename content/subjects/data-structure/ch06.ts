import { ChapterPackage } from '@/content/types';
import DsLinkedListLab from '@/components/simulations/ds/DsLinkedListLab';

export const dsCh06: ChapterPackage = {
  id: 'ds_ch6',
  part: 'Part II',
  partTitle: '선형 자료구조 (4~7장)',
  num: 'Ch.06',
  title: '연결 리스트 I (단순 연결 리스트)',
  intro: '동적 메모리 할당을 이용해 노드들을 포인터(link)로 연결하는 단순 연결 리스트의 삽입·삭제 C 언어 전체 코드와 연결 리스트 역순, 다항식 덧셈 응용을 학습합니다.',
  sections: [
    {
      id: '6.1',
      sectionNum: '6.1',
      title: '리스트 ADT와 배열 리스트 vs 단순 연결 리스트',
      lead: '자기 참조 구조체(ListNode) 정의와 맨 앞 삽입(insert_first), 중간 삽입(insert), 삭제(delete_first, delete) C 언어 전체 코드를 분석합니다.',
      subsections: [
        {
          subNum: '6.1.1',
          title: '단순 연결 리스트 노드 구조체 및 삽입·삭제 C 언어 전체 구현',
          paragraphs: [
            '단순 연결 리스트의 각 노드는 데이터 필드(data)와 다음 노드의 주소를 가리키는 링크 필드(link)로 구성됩니다. 중간 위치(선행 노드 pre 다음)에 새 노드를 삽입할 때는 반드시 p->link = pre->link를 먼저 실행한 뒤 pre->link = p를 대입해야 뒤쪽 노드 체인이 유실되지 않습니다.',
          ],
          formula: `typedef int element;
typedef struct ListNode {
    element data;
    struct ListNode *link;
} ListNode;

// 맨 앞에 삽입: O(1)
ListNode* insert_first(ListNode *head, element value) {
    ListNode *p = (ListNode *)malloc(sizeof(ListNode));
    p->data = value;
    p->link = head;
    head = p;
    return head;
}

// 선행 노드 pre 뒤에 삽입: O(1)
ListNode* insert(ListNode *head, ListNode *pre, element value) {
    ListNode *p = (ListNode *)malloc(sizeof(ListNode));
    p->data = value;
    p->link = pre->link;
    pre->link = p;
    return head;
}

// 맨 앞 노드 삭제: O(1)
ListNode* delete_first(ListNode *head) {
    ListNode *removed;
    if (head == NULL) return NULL;
    removed = head;
    head = removed->link;
    free(removed);
    return head;
}

// 선행 노드 pre 다음 노드 삭제: O(1)
ListNode* delete_node(ListNode *head, ListNode *pre) {
    ListNode *removed;
    removed = pre->link;
    pre->link = removed->link;
    free(removed);
    return head;
}`,
        },
      ],
      LabComponent: DsLinkedListLab,
      labGuide: {
        summary: '단순 연결 리스트에서 특정 위치(pos)에 노드를 삽입·삭제하고 전체 연결 방향을 역순(reverse)으로 변환해 봅니다.',
        controls: [
          { name: 'insert() / 휴지통(delete) / reverse()', desc: '포인터 연결 순서에 따른 리스트 구조 변화를 실시간으로 확인합니다.' },
        ],
        howTo: [
          'data=25, pos=2를 입력하고 insert()를 눌러 기존 노드 사이에 새 노드가 연결되는 과정을 관찰하세요.',
        ],
        observation: [
          '단순 연결 리스트는 임의의 위치 k번째 노드를 찾기 위해 head부터 k번 포인터를 따라가야 하므로 탐색에는 O(N) 시간이 걸립니다.',
        ],
        takeaway: '중간 삽입 시 포인터 대입 순서(p->link = pre->link; pre->link = p;)가 바뀌면 자기 자신을 가리키는 무한 루프가 발생합니다.',
      },
      examples: [
        {
          title: '예제 6.1 // 특정 값을 탐색하는 search_list 함수 작성',
          problem: '단순 연결 리스트에서 정수 x를 찾아 해당 노드 포인터를 반환(없으면 NULL)하는 C 함수를 작성하시오.',
          solutionSteps: [
            'ListNode *p = head; 로 초기화한다.',
            'while (p != NULL) 루프를 돌며 if (p->data == x) return p; 로 비교한다.',
            '일치하지 않으면 p = p->link; 로 다음 노드로 이동하고, 루프 종료 시 return NULL; 한다.',
          ],
          answer: '시간복잡도 O(N)의 순차 탐색으로 구현된다.',
        },
      ],
      problems: [
        {
          code: 'DS-6.1',
          question: '단순 연결 리스트에서 insert(head, pre, value) 함수의 두 포인터 연결 문장 순서가 바뀌어 pre->link = p; 를 먼저 실행하고 p->link = pre->link; 를 실행하면 어떤 현상이 발생하는가?',
          solution: 'p->link가 자기 자신(p)을 가리키게 되어 순환 무한 루프에 빠지며, 원래 pre->link가 가리키던 뒤쪽 모든 노드들의 주소를 잃어버리는 메모리 누수가 발생합니다.',
        },
      ],
    },
    {
      id: '6.2',
      sectionNum: '6.2',
      title: '연결 리스트의 응용: 리스트 역순(reverse)과 다항식 덧셈',
      lead: '3개의 포인터(p, q, r)를 사용해 추가 메모리 없이 리스트를 역순으로 뒤집는 reverse() 함수와 연결 리스트 다항식 덧셈(poly_add) C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '6.2.1',
          title: '단순 연결 리스트 역순 변환(reverse) & 다항식 덧셈 C 코드',
          paragraphs: [
            'reverse() 함수는 순회 포인터 p, 역순으로 만들어질 리스트의 헤드 q, 이미 역순으로 변환된 이전 노드를 가리키는 r 세 개의 포인터를 한 칸씩 전진시키며 링크 방향을 반대로 바꿉니다.',
          ],
          formula: `// [1] 단순 연결 리스트 역순 변환: O(N) 시간, O(1) 공간
ListNode* reverse(ListNode *head) {
    ListNode *p, *q, *r;
    p = head;           // 역순으로 만들 리스트
    q = NULL;           // 역순으로 만들어질 노드
    while (p != NULL) {
        r = q;          // r은 역순으로 된 리스트를 따라감
        q = p;          // q는 현재 역순으로 만들 노드
        p = p->link;    // p는 다음 노드로 전진
        q->link = r;    // q의 링크 방향을 이전 노드 r로 역전
    }
    return q;
}

// [2] 연결 리스트 기반 다항식 노드 구조체
typedef struct PolyNode {
    int coef;
    int expon;
    struct PolyNode *link;
} PolyNode;`,
        },
      ],
      examples: [
        {
          title: '예제 6.2 // 연결 리스트 다항식 덧셈(poly_add) 경우의 수 3가지',
          problem: '두 다항식 A(포인터 a)와 B(포인터 b)를 더할 때 지수(a->expon vs b->expon) 비교에 따른 3가지 처리 로직을 쓰시오.',
          solutionSteps: [
            '1) a->expon == b->expon: 두 계수의 합(sum = a->coef + b->coef)이 0이 아니면 새 항을 결과 리스트에 추가하고 a, b 모두 다음 노드로 전진.',
            '2) a->expon > b->expon: 지수가 큰 a의 항을 결과 리스트에 복사하고 a만 다음 노드로 전진.',
            '3) a->expon < b->expon: 지수가 큰 b의 항을 결과 리스트에 복사하고 b만 다음 노드로 전진.',
          ],
          answer: '한쪽 리스트가 NULL이 되면 나머지 리스트의 잔여 항들을 모두 결과 리스트 뒤에 연결한다.',
        },
      ],
      problems: [
        {
          code: 'DS-6.2',
          question: '노드 개수가 N개인 단순 연결 리스트를 reverse() 함수로 역순 변환할 때의 시간복잡도와 추가 공간복잡도를 각각 쓰시오.',
          solution: '시간복잡도는 O(N), 추가 공간복잡도는 포인터 변수 3개만 사용하므로 O(1)입니다.',
        },
      ],
    },
  ],
};