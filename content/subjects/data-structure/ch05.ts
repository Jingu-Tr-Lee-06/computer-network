import { ChapterPackage } from '@/content/types';
import DsQueueLab from '@/components/simulations/ds/DsQueueLab';
import DsDequeLab from '@/components/simulations/ds/DsDequeLab';

export const dsCh05: ChapterPackage = {
  id: 'ds_ch5',
  part: 'Part II',
  partTitle: '선형 자료구조 (4~7장)',
  num: 'Ch.05',
  title: '큐 (Queue)',
  intro: '선입선출(FIFO) 자료구조인 선형 큐의 한계, 이를 해결한 원형 큐(Circular Queue)의 모듈러 연산, 양방향 입출력이 가능한 덱(Deque), 그리고 은행 서비스 큐 시뮬레이션 전체 C 코드를 학습합니다.',
  sections: [
    {
      id: '5.1',
      sectionNum: '5.1',
      title: '선형 큐와 원형 큐 (Circular Queue)',
      lead: '1차원 배열을 원형으로 간주하여 front와 rear 인덱스를 (index + 1) % MAX_QUEUE_SIZE 공식으로 순환시키는 원형 큐 전체 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '5.1.1',
          title: '원형 큐의 공백/포화 조건과 전체 C 언어 구현',
          paragraphs: [
            '원형 큐에서는 공백 상태(front == rear)와 포화 상태를 구별하기 위해 front가 가리키는 첫 번째 자리는 항상 비워 둡니다. 따라서 크기가 MAX_QUEUE_SIZE인 배열에서 최대 저장 가능 원소 개수는 MAX_QUEUE_SIZE - 1개입니다.',
          ],
          formula: `#define MAX_QUEUE_SIZE 5
typedef int element;
typedef struct {
    element data[MAX_QUEUE_SIZE];
    int front, rear;
} QueueType;

void init_queue(QueueType *q) {
    q->front = q->rear = 0;
}

int is_empty(QueueType *q) {
    return (q->front == q->rear);
}

int is_full(QueueType *q) {
    return ((q->rear + 1) % MAX_QUEUE_SIZE == q->front);
}

void enqueue(QueueType *q, element item) {
    if (is_full(q)) { fprintf(stderr, "큐가 포화상태입니다\\n"); exit(1); }
    q->rear = (q->rear + 1) % MAX_QUEUE_SIZE;
    q->data[q->rear] = item;
}

element dequeue(QueueType *q) {
    if (is_empty(q)) { fprintf(stderr, "큐가 공백상태입니다\\n"); exit(1); }
    q->front = (q->front + 1) % MAX_QUEUE_SIZE;
    return q->data[q->front];
}`,
        },
      ],
      LabComponent: DsQueueLab,
      labGuide: {
        summary: '원형 큐 배열에서 ENQUEUE와 DEQUEUE를 반복 실행하며 front와 rear 포인터의 모듈러 순환과 포화·공백 판별을 실습합니다.',
        controls: [
          { name: 'ENQUEUE / DEQUEUE 버튼', desc: 'rear와 front 인덱스를 (index + 1) % 6 공식으로 전진시킵니다.' },
        ],
        howTo: [
          'ENQUEUE를 연속으로 눌러 5개 원소가 채워질 때 (rear + 1) % 6 == front 조건으로 OVERFLOW가 검출되는 것을 확인하세요.',
        ],
        observation: [
          '원형 큐에 현재 들어 있는 원소 개수는 항상 (rear - front + MAX_QUEUE_SIZE) % MAX_QUEUE_SIZE 로 계산됩니다.',
        ],
        takeaway: '선형 큐는 rear가 배열 끝에 도달하면 앞쪽이 비어 있어도 더 이상 삽입할 수 없는 가짜 포화 문제가 발생하지만 원형 큐가 이를 완전히 해결합니다.',
      },
      examples: [
        {
          title: '예제 5.1 // 원형 큐 인덱스 및 원소 개수 계산',
          problem: 'MAX_QUEUE_SIZE = 8인 원형 큐에서 front = 6, rear = 2일 때 현재 저장된 원소 개수와 다음 enqueue 시 데이터가 저장될 인덱스를 구하시오.',
          solutionSteps: [
            '현재 원소 개수 = (rear - front + N) % N = (2 - 6 + 8) % 8 = 4개.',
            '다음 enqueue 저장 위치 = (rear + 1) % 8 = (2 + 1) % 8 = 3번 인덱스.',
          ],
          answer: '원소 개수: 4개, 다음 저장 인덱스: 3',
        },
      ],
      problems: [
        {
          code: 'DS-5.1',
          question: '크기가 N인 원형 큐에서 공백 상태와 포화 상태를 구별하기 위해 한 자리를 비워둘 때, 최대로 저장할 수 있는 데이터 개수를 쓰시오.',
          solution: 'N - 1개입니다.',
        },
      ],
    },
    {
      id: '5.2',
      sectionNum: '5.2',
      title: '덱 (Deque)과 큐의 응용 (버퍼 · 시뮬레이션)',
      lead: '전단(front)과 후단(rear) 모두에서 삽입·삭제가 가능한 덱(Double-Ended Queue)의 원형 배열 C 언어 구현과 은행 서비스 큐 시뮬레이션 전체 코드를 학습합니다.',
      subsections: [
        {
          subNum: '5.2.1',
          title: '원형 덱(DequeType) C 언어 전체 구현 (add_front, delete_rear 포함)',
          paragraphs: [
            '덱에서 add_rear와 delete_front는 원형 큐의 enqueue, dequeue와 완전히 동일합니다. 반면 반시계 방향으로 이동해야 하는 add_front와 delete_rear는 음수 나머지 연산을 방지하기 위해 (index - 1 + MAX_QUEUE_SIZE) % MAX_QUEUE_SIZE 공식을 사용합니다.',
          ],
          formula: `typedef QueueType DequeType;

void add_rear(DequeType *q, element item) { enqueue(q, item); }
element delete_front(DequeType *q) { return dequeue(q); }

void add_front(DequeType *q, element val) {
    if (is_full(q)) { fprintf(stderr, "덱 포화 에러\\n"); exit(1); }
    q->data[q->front] = val;
    q->front = (q->front - 1 + MAX_QUEUE_SIZE) % MAX_QUEUE_SIZE;
}

element delete_rear(DequeType *q) {
    int prev = q->rear;
    if (is_empty(q)) { fprintf(stderr, "덱 공백 에러\\n"); exit(1); }
    q->rear = (q->rear - 1 + MAX_QUEUE_SIZE) % MAX_QUEUE_SIZE;
    return q->data[prev];
}`,
        },
        {
          subNum: '5.2.2',
          title: '큐의 응용: 은행 서비스 시뮬레이션(waiting_time) C 언어 구현',
          paragraphs: [
            '고객의 도착 시각(arrival_time)과 서비스 소요 시간(service_time)을 구조체로 큐에 삽입(enqueue)하고, 창구가 비면 고객을 꺼내(dequeue) 현재 시각(clock)에서 도착 시각을 뺀 대기 시간을 누적합니다.',
          ],
          formula: `typedef struct {
    int id;
    int arrival_time;
    int service_time;
} element;

int main(void) {
    int minutes = 60;
    int total_wait = 0, total_customers = 0;
    int service_time = 0, service_customer;
    QueueType queue;
    init_queue(&queue);

    for (int clock = 0; clock < minutes; clock++) {
        if ((rand() % 10) < 3) {                    // 새 고객 도착 (확률 30%)
            element customer = { ++total_customers, clock, rand() % 3 + 1 };
            enqueue(&queue, customer);
        }
        if (service_time > 0) {
            service_time--;                         // 현재 고객 서비스 진행 중
        } else if (!is_empty(&queue)) {
            element customer = dequeue(&queue);
            service_customer = customer.id;
            service_time = customer.service_time - 1;
            total_wait += (clock - customer.arrival_time);
        }
    }
    printf("전체 대기 시간 = %d분\\n", total_wait);
    return 0;
}`,
        },
      ],
      LabComponent: DsDequeLab,
      labGuide: {
        summary: '원형 덱에서 add_front, delete_front, add_rear, delete_rear 4가지 연산을 직접 실행하며 양쪽 포인터 이동 방향을 비교합니다.',
        controls: [
          { name: 'add_front / delete_front / add_rear / delete_rear', desc: '전단과 후단 양방향 삽입·삭제의 인덱스 계산식을 실시간 출력합니다.' },
        ],
        howTo: [
          '초기 상태(front=0)에서 add_front를 눌러 data[0]에 값을 저장한 뒤 front가 5번 인덱스로 역순환하는 과정을 확인하세요.',
        ],
        observation: [
          'add_front는 현재 front 자리에 먼저 값을 쓴 뒤 front를 감소시키지만, add_rear는 rear를 먼저 증가시킨 뒤 값을 씁니다.',
        ],
        takeaway: 'C 언어에서 (-1) % N은 -1이 되므로, 역방향 순환 시 반드시 (index - 1 + N) % N 형태로 N을 더해 주어야 합니다.',
      },
      examples: [
        {
          title: '예제 5.2 // 덱을 이용한 회문(Palindrome) 판별 원리',
          problem: '문자열 "radar"가 회문인지 덱(Deque)으로 판별하는 알고리즘의 핵심 비교 과정을 설명하시오.',
          solutionSteps: [
            '문자열의 모든 문자를 순서대로 add_rear()로 덱에 삽입한다.',
            '덱의 원소가 2개 이상 남아 있는 동안 delete_front()와 delete_rear()로 양 끝 문자를 하나씩 꺼내 같은지 비교한다.',
          ],
          answer: '양 끝에서 꺼낸 문자가 모두 일치하면 회문(Palindrome)이다.',
        },
      ],
      problems: [
        {
          code: 'DS-5.2',
          question: '크기 N = 6인 원형 덱에서 front = 0, rear = 4일 때 add_front(99)를 호출하면 99가 저장되는 인덱스와 변경된 front 값을 각각 구하시오.',
          solution: '99는 현재 front 위치인 0번 인덱스에 저장되고, 변경된 front는 (0 - 1 + 6) % 6 = 5가 됩니다.',
        },
      ],
    },
  ],
};