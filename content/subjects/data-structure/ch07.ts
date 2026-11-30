import { ChapterPackage } from '@/content/types';
import DsDoublyListLab from '@/components/simulations/ds/DsDoublyListLab';

export const dsCh07: ChapterPackage = {
  id: 'ds_ch7',
  part: 'Part II',
  partTitle: '선형 자료구조 (4~7장)',
  num: 'Ch.07',
  title: '연결 리스트 II (원형 · 이중 · 연결 스택/큐)',
  intro: '마지막 노드가 첫 번째 노드를 가리키는 원형 연결 리스트, 양방향 링크를 가진 이중 연결 리스트, 그리고 연결 리스트로 구현한 스택(LinkedStack)과 큐(LinkedQueue) 전체 C 코드를 학습합니다.',
  sections: [
    {
      id: '7.1',
      sectionNum: '7.1',
      title: '원형 연결 리스트 (Circular Linked List)',
      lead: '헤드 포인터(head)가 리스트의 마지막 노드를 가리키도록 설계하여 맨 앞 삽입(insert_first)과 맨 뒤 삽입(insert_last)을 모두 O(1)에 처리하는 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '7.1.1',
          title: '원형 연결 리스트 맨 앞/맨 뒤 삽입 C 언어 구현 (head = 마지막 노드 기준)',
          paragraphs: [
            '원형 연결 리스트에서 head가 첫 번째 노드가 아니라 마지막 노드를 가리키게 하면, 첫 번째 노드는 head->link로 즉시 접근할 수 있으므로 앞뒤 삽입 모두 O(1) 시간에 수행됩니다.',
          ],
          formula: `ListNode* insert_first(ListNode *head, element data) {
    ListNode *node = (ListNode *)malloc(sizeof(ListNode));
    node->data = data;
    if (head == NULL) {
        head = node;
        node->link = head;
    } else {
        node->link = head->link;    // 새 노드가 기존 첫 노드를 가리킴
        head->link = node;          // 마지막 노드(head)가 새 노드를 가리킴
    }
    return head;
}

ListNode* insert_last(ListNode *head, element data) {
    ListNode *node = (ListNode *)malloc(sizeof(ListNode));
    node->data = data;
    if (head == NULL) {
        head = node;
        node->link = head;
    } else {
        node->link = head->link;
        head->link = node;
        head = node;                // head 포인터를 새 마지막 노드로 이동!
    }
    return head;
}`,
        },
      ],
      examples: [
        {
          title: '예제 7.1 // 원형 연결 리스트 순회 종료 조건',
          problem: '단순 연결 리스트는 while (p != NULL)로 순회하지만 원형 연결 리스트는 NULL이 없다. 원형 연결 리스트의 모든 노드를 1회 출력하는 do-while 루프 조건을 쓰시오.',
          solutionSteps: [
            '공백 검사: if (head == NULL) return;',
            '시작 위치: p = head->link; (첫 번째 노드부터 시작)',
            '반복 조건: do { printf("%d->", p->data); p = p->link; } while (p != head->link);',
          ],
          answer: 'p != head->link (또는 p != head 까지 출력 후 마지막 head 출력)',
        },
      ],
      problems: [
        {
          code: 'DS-7.1',
          question: '원형 연결 리스트에서 head 포인터가 마지막 노드를 가리킬 때, insert_first()와 insert_last()의 코드 차이는 단 한 줄이다. insert_last()에만 추가되는 그 한 줄의 코드를 쓰시오.',
          solution: 'head = node; 입니다. (새 노드를 기존 첫 노드 앞에 끼워 넣은 뒤, 마지막 노드를 가리키는 head 포인터만 새 노드로 옮기면 맨 뒤 삽입이 됩니다.)',
        },
      ],
    },
    {
      id: '7.2',
      sectionNum: '7.2',
      title: '이중 연결 리스트와 연결된 스택 · 연결된 큐',
      lead: '헤드 노드(더미 노드)를 둔 이중 연결 리스트의 삽입(dinsert)·삭제(ddelete)와 포인터 기반 연결 스택(push/pop), 연결 큐(enqueue/dequeue) 전체 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '7.2.1',
          title: '이중 연결 리스트(DListNode) 삽입·삭제 C 언어 전체 구현',
          paragraphs: [
            '이중 연결 리스트는 데이터를 갖지 않는 헤드 노드(phead)를 두고 phead->llink = phead->rlink = phead로 초기화하면 공백 상태에서도 삽입·삭제 시 NULL 체크 분기 없이 동일한 4줄/2줄 포인터 코드로 동작합니다.',
          ],
          formula: `typedef struct DListNode {
    element data;
    struct DListNode *llink;
    struct DListNode *rlink;
} DListNode;

void init(DListNode *phead) {
    phead->llink = phead;
    phead->rlink = phead;
}

// 노드 before의 오른쪽에 새 노드 삽입 (4단계 포인터 갱신)
void dinsert(DListNode *before, element data) {
    DListNode *newnode = (DListNode *)malloc(sizeof(DListNode));
    newnode->data = data;
    newnode->llink = before;
    newnode->rlink = before->rlink;
    before->rlink->llink = newnode;
    before->rlink = newnode;
}

// 노드 removed 삭제 (2단계 포인터 갱신)
void ddelete(DListNode *head, DListNode *removed) {
    if (removed == head) return;
    removed->llink->rlink = removed->rlink;
    removed->rlink->llink = removed->llink;
    free(removed);
}`,
        },
        {
          subNum: '7.2.2',
          title: '연결된 스택(LinkedStackType)과 연결된 큐(LinkedQueueType) C 코드',
          paragraphs: [
            '연결된 스택은 top 포인터 하나만 사용하며 push는 단순 연결 리스트의 insert_first, pop은 delete_first와 동일합니다. 연결된 큐는 삭제용 front 포인터와 삽입용 rear 포인터 두 개를 유지합니다.',
          ],
          formula: `// [1] 연결된 스택 (top 포인터 1개)
typedef struct StackNode {
    element data;
    struct StackNode *link;
} StackNode;

typedef struct { StackNode *top; } LinkedStackType;

void push(LinkedStackType *s, element item) {
    StackNode *temp = (StackNode *)malloc(sizeof(StackNode));
    temp->data = item;
    temp->link = s->top;
    s->top = temp;
}

element pop(LinkedStackType *s) {
    if (s->top == NULL) { fprintf(stderr, "스택 공백\\n"); exit(1); }
    StackNode *temp = s->top;
    element data = temp->data;
    s->top = s->top->link;
    free(temp);
    return data;
}

// [2] 연결된 큐 (front, rear 포인터 2개)
typedef struct QueueNode {
    element data;
    struct QueueNode *link;
} QueueNode;

typedef struct { QueueNode *front, *rear; } LinkedQueueType;

void enqueue(LinkedQueueType *q, element data) {
    QueueNode *temp = (QueueNode *)malloc(sizeof(QueueNode));
    temp->data = data;
    temp->link = NULL;
    if (q->front == NULL) {         // 큐가 공백일 때
        q->front = temp;
        q->rear = temp;
    } else {
        q->rear->link = temp;
        q->rear = temp;
    }
}

element dequeue(LinkedQueueType *q) {
    if (q->front == NULL) { fprintf(stderr, "큐 공백\\n"); exit(1); }
    QueueNode *temp = q->front;
    element data = temp->data;
    q->front = q->front->link;
    if (q->front == NULL)           // 마지막 노드 삭제 시 rear도 NULL!
        q->rear = NULL;
    free(temp);
    return data;
}`,
        },
      ],
      LabComponent: DsDoublyListLab,
      labGuide: {
        summary: '헤드 노드(phead) 기반 이중 연결 리스트에서 dinsert와 ddelete 연산을 수행하며 llink/rlink 양방향 포인터 갱신을 관찰합니다.',
        controls: [
          { name: 'dinsert / ddelete 버튼', desc: '4단계 양방향 포인터 삽입과 2단계 양방향 포인터 삭제를 실행합니다.' },
        ],
        howTo: [
          'dinsert 버튼을 눌러 새 노드의 llink, rlink를 먼저 연결한 뒤 기존 양옆 노드의 포인터를 갱신하는 순서를 확인하세요.',
        ],
        observation: [
          '헤드 노드가 존재하면 빈 리스트에서도 before->rlink가 phead 자기 자신을 가리키므로 NULL 역참조 오류가 발생하지 않습니다.',
        ],
        takeaway: '연결된 큐의 dequeue()에서는 마지막 원소를 꺼내 q->front == NULL이 될 때 반드시 q->rear = NULL도 함께 초기화해야 합니다.',
      },
      examples: [
        {
          title: '예제 7.2 // 연결된 큐 dequeue()의 공백 전이 예외 처리',
          problem: '연결된 큐에 원소가 단 1개 들어 있을 때 dequeue()를 호출하면 front와 rear 포인터는 각각 어떤 값으로 갱신되어야 하는가?',
          solutionSteps: [
            'q->front = q->front->link; 실행 후 q->front는 NULL이 된다.',
            '이때 q->rear는 여전히 방금 free(temp)로 해제된 노드를 가리키고 있으므로, if (q->front == NULL) q->rear = NULL; 을 반드시 실행해야 한다.',
          ],
          answer: 'front = NULL, rear = NULL',
        },
      ],
      problems: [
        {
          code: 'DS-7.2',
          question: '연결된 스택(LinkedStack)과 연결된 큐(LinkedQueue)에서 배열 구현과 달리 포화 상태(is_full) 검사가 사실상 필요 없는 이유를 쓰시오.',
          solution: '노드 삽입 시마다 malloc()을 통해 힙(Heap) 영역에서 동적으로 메모리를 할당받으므로 고정된 배열 크기에 의한 오버플로 제한이 없기 때문입니다.',
        },
      ],
    },
  ],
};