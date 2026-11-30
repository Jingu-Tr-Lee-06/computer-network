import { ChapterPackage } from '@/content/types';
import DsBracketStackLab from '@/components/simulations/ds/DsBracketStackLab';
import DsStackAndMazeLab from '@/components/simulations/ds/DsStackAndMazeLab';

export const dsCh04: ChapterPackage = {
  id: 'ds_ch4',
  part: 'Part II',
  partTitle: '선형 자료구조 (4~7장)',
  num: 'Ch.04',
  title: '스택 (Stack)',
  intro: '후입선출(LIFO) 방식으로 동작하는 스택의 동적 배열 C 언어 구현(init_stack, push, pop)과 괄호 검사, 후위 표기식 변환·계산, 미로 탐색 전체 코드를 학습합니다.',
  sections: [
    {
      id: '4.1',
      sectionNum: '4.1',
      title: '스택의 개념과 배열/동적 배열 스택 구현 · 괄호 검사',
      lead: '천인국 교재의 동적 배열 스택(StackType) 구현 코드와 괄호 검사 함수(check_matching) 전체 소스를 분석합니다.',
      subsections: [
        {
          subNum: '4.1.1',
          title: '동적 배열 스택(StackType) C 언어 전체 구현',
          paragraphs: [
            '동적 배열 스택은 포화 상태(top == capacity - 1)가 될 때마다 capacity를 2배로 늘리고 realloc()으로 메모리를 재할당하여 오버플로 없이 확장됩니다.',
          ],
          formula: `typedef int element;
typedef struct {
    element *data;      // 동적 배열 포인터
    int capacity;       // 현재 최대 용량
    int top;            // 스택 최상단 인덱스 (공백 시 -1)
} StackType;

void init_stack(StackType *s) {
    s->top = -1;
    s->capacity = 1;
    s->data = (element *)malloc(s->capacity * sizeof(element));
}

int is_empty(StackType *s) { return (s->top == -1); }
int is_full(StackType *s)  { return (s->top == (s->capacity - 1)); }

void push(StackType *s, element item) {
    if (is_full(s)) {
        s->capacity *= 2;
        s->data = (element *)realloc(s->data, s->capacity * sizeof(element));
    }
    s->data[++(s->top)] = item;
}

element pop(StackType *s) {
    if (is_empty(s)) { fprintf(stderr, "스택 공백 에러\\n"); exit(1); }
    return s->data[(s->top)--];
}`,
        },
        {
          subNum: '4.1.2',
          title: '괄호 검사 함수(check_matching) C 언어 구현',
          paragraphs: [
            '수식을 왼쪽에서 오른쪽으로 1회 스캔하면서 여는 괄호((, [, {)는 스택에 Push하고, 닫는 괄호(), ], })를 만날 때마다 스택의 top 원소를 Pop하여 아래 3가지 조건을 모두 만족하는지 검사합니다.',
          ],
          bullets: [
            { label: '조건 1', text: '왼쪽 괄호와 오른쪽 괄호의 개수가 같아야 한다. (루프 종료 후 is_empty(&s) == 참)' },
            { label: '조건 2', text: '같은 종류의 괄호에서 왼쪽 괄호가 먼저 나와야 한다. (닫는 괄호 시 is_empty(&s)면 실패)' },
            { label: '조건 3', text: '서로 다른 괄호 쌍이 교차하면 안 된다. (pop한 open_ch와 ch의 짝이 일치해야 함)' },
          ],
          formula: `int check_matching(const char *in) {
    StackType s;
    char ch, open_ch;
    int n = strlen(in);
    init_stack(&s);

    for (int i = 0; i < n; i++) {
        ch = in[i];
        switch (ch) {
        case '(': case '[': case '{':
            push(&s, ch);
            break;
        case ')': case ']': case '}':
            if (is_empty(&s)) return 0;             // 조건 2 위반
            open_ch = pop(&s);
            if ((open_ch == '(' && ch != ')') ||
                (open_ch == '[' && ch != ']') ||
                (open_ch == '{' && ch != '}')) {
                return 0;                           // 조건 3 위반
            }
            break;
        }
    }
    if (!is_empty(&s)) return 0;                    // 조건 1 위반
    return 1;
}`,
        },
      ],
      LabComponent: DsBracketStackLab,
      labGuide: {
        summary: '수식을 입력하거나 오류 프리셋을 선택해 check_matching 함수가 조건 1, 2, 3 중 어느 위반 사항을 검출하는지 실습합니다.',
        controls: [
          { name: '수식 입력창 및 5종 프리셋 버튼', desc: '정상 수식과 4가지 오류 유형 수식을 즉시 테스트합니다.' },
        ],
        howTo: [
          '"{ (a + b] }" 버튼을 눌러 조건 3(괄호 타입 불일치) 오류가 검출되는 과정을 확인하세요.',
          '"a + b) * c" 버튼을 눌러 조건 2(스택 언더플로) 오류를 확인하세요.',
        ],
        observation: [
          '여는 괄호만 Push하고 닫는 괄호를 만날 때마다 Top과 비교해 Pop하므로 문자열 길이 N에 대해 O(N) 시간에 검사가 완료됩니다.',
        ],
        takeaway: '괄호 검사는 종료 시점에 반드시 !is_empty(&s) 검사까지 통과해야 여는 괄호가 남는 경우를 걸러낼 수 있습니다.',
      },
      examples: [
        {
          title: '예제 4.1 // 스택 Push/Pop 출력 순열 판별',
          problem: '정수 1, 2, 3, 4가 순서대로 스택에 입력될 때 생성할 수 없는 출력 순열을 고르시오: (1) 1, 2, 3, 4  (2) 4, 3, 2, 1  (3) 3, 1, 4, 2',
          solutionSteps: [
            '(1) Push(1)-Pop, Push(2)-Pop, Push(3)-Pop, Push(4)-Pop → 가능',
            '(2) Push(1,2,3,4) 후 Pop 4회 → 가능',
            '(3) 3이 먼저 출력되려면 1, 2가 스택에 1(아래)-2(위) 순으로 쌓여 있으므로 1이 2보다 먼저 나올 수 없다 → 불가능',
          ],
          answer: '(3) 3, 1, 4, 2',
        },
      ],
      problems: [
        {
          code: 'DS-4.1',
          question: '크기가 5인 배열 스택에서 초기 top = -1 일 때, push 3회, pop 1회, push 2회를 순서대로 수행한 직후의 top 인덱스 값을 구하시오.',
          solution: '-1 + 3 - 1 + 2 = 3 입니다.',
        },
      ],
    },
    {
      id: '4.2',
      sectionNum: '4.2',
      title: '스택의 응용: 후위 표기식 변환·계산 및 미로 탐색',
      lead: '중위 표기식을 후위 표기식으로 변환하는 infix_to_postfix, 후위 표기식을 계산하는 eval, 그리고 스택 기반 미로 탐색(maze_search) C 언어 전체 코드를 학습합니다.',
      subsections: [
        {
          subNum: '4.2.1',
          title: '중위 → 후위 변환(infix_to_postfix) & 후위식 계산(eval) C 코드',
          paragraphs: [
            '후위 표기식 계산 함수 eval()에서는 연산자를 만났을 때 첫 번째 pop()한 값을 두 번째 피연산자(op2)에, 두 번째 pop()한 값을 첫 번째 피연산자(op1)에 대입해야 나눗셈(/)과 뺄셈(-)의 피연산자 순서가 뒤바뀌지 않습니다.',
          ],
          formula: `int prec(char op) {
    switch (op) {
        case '(': case ')': return 0;
        case '+': case '-': return 1;
        case '*': case '/': return 2;
    }
    return -1;
}

void infix_to_postfix(char exp[]) {
    char ch, top_op;
    int len = strlen(exp);
    StackType s;
    init_stack(&s);

    for (int i = 0; i < len; i++) {
        ch = exp[i];
        switch (ch) {
        case '+': case '-': case '*': case '/':
            while (!is_empty(&s) && (prec(ch) <= prec(peek(&s))))
                printf("%c", pop(&s));
            push(&s, ch);
            break;
        case '(':
            push(&s, ch);
            break;
        case ')':
            top_op = pop(&s);
            while (top_op != '(') {
                printf("%c", top_op);
                top_op = pop(&s);
            }
            break;
        default:
            printf("%c", ch);
            break;
        }
    }
    while (!is_empty(&s)) printf("%c", pop(&s));
}

int eval(char exp[]) {
    int op1, op2, value, len = strlen(exp);
    char ch;
    StackType s;
    init_stack(&s);

    for (int i = 0; i < len; i++) {
        ch = exp[i];
        if (ch != '+' && ch != '-' && ch != '*' && ch != '/') {
            value = ch - '0';
            push(&s, value);
        } else {
            op2 = pop(&s);          // 주의: 먼저 꺼낸 값이 op2!
            op1 = pop(&s);          // 나중에 꺼낸 값이 op1!
            switch (ch) {
                case '+': push(&s, op1 + op2); break;
                case '-': push(&s, op1 - op2); break;
                case '*': push(&s, op1 * op2); break;
                case '/': push(&s, op1 / op2); break;
            }
        }
    }
    return pop(&s);
}`,
        },
        {
          subNum: '4.2.2',
          title: '스택 기반 미로 탐색 (Maze Search) C 언어 전체 구현',
          paragraphs: [
            '현재 위치(here)에서 상·하·좌·우 4방향을 검사하여 벽(1)도 아니고 이미 방문한 위치(.)도 아닌 갈 수 있는 좌표를 모두 스택에 push_loc()한 뒤, 스택에서 좌표를 pop()하여 다음 위치로 이동합니다.',
          ],
          formula: `#define MAZE_SIZE 6
typedef struct { short r; short c; } element;

char maze[MAZE_SIZE][MAZE_SIZE] = {
    {'1','1','1','1','1','1'},
    {'e','0','1','0','0','1'},
    {'1','0','0','0','1','1'},
    {'1','0','1','0','1','1'},
    {'1','0','1','0','0','x'},
    {'1','1','1','1','1','1'},
};

void push_loc(StackType *s, int r, int c) {
    if (r < 0 || c < 0 || r >= MAZE_SIZE || c >= MAZE_SIZE) return;
    if (maze[r][c] != '1' && maze[r][c] != '.') {
        element tmp = { r, c };
        push(s, tmp);
    }
}

void maze_search(void) {
    StackType s;
    element here = { 1, 0 };
    init_stack(&s);
    while (maze[here.r][here.c] != 'x') {
        int r = here.r, c = here.c;
        maze[r][c] = '.';               // 방문 표시
        push_loc(&s, r - 1, c);         // 상
        push_loc(&s, r + 1, c);         // 하
        push_loc(&s, r, c - 1);         // 좌
        push_loc(&s, r, c + 1);         // 우
        if (is_empty(&s)) { printf("실패\\n"); return; }
        here = pop(&s);
    }
    printf("성공\\n");
}`,
        },
      ],
      LabComponent: DsStackAndMazeLab,
      labGuide: {
        summary: '중위 표기식 변환기와 스택 기반 미로 탐색(Maze Search) 시뮬레이터를 전환하며 스택의 두 가지 대표 응용을 실습합니다.',
        controls: [
          { name: '후위 표기식 / 미로 탐색 탭', desc: '두 가지 스택 응용 시뮬레이터를 전환합니다.' },
        ],
        howTo: [
          '미로 탐색 탭에서 다음 이동(STEP) 버튼을 반복 클릭해 막다른 길에서 스택에 저장된 갈림길 좌표로 백트래킹하는 과정을 확인하세요.',
        ],
        observation: [
          '스택을 이용한 미로 탐색은 깊이 우선 탐색(DFS)과 동일한 원리로 동작하며, 출구 x를 만나거나 스택이 공백이 될 때까지 반복합니다.',
        ],
        takeaway: 'eval() 함수에서는 op2 = pop(&s)를 먼저 받고, 미로 탐색에서는 방문한 칸을 "."으로 표시해 무한 루프를 방지합니다.',
      },
      examples: [
        {
          title: '예제 4.2 // 후위 표기식 계산 트레이스',
          problem: '후위 표기식 8 2 / 3 - 3 2 * + 의 계산 결과를 구하시오.',
          solutionSteps: [
            '8, 2 Push → "/" 연산: op2=2, op1=8 ⇒ 8 / 2 = 4 Push (스택: [4])',
            '3 Push → "-" 연산: op2=3, op1=4 ⇒ 4 - 3 = 1 Push (스택: [1])',
            '3, 2 Push → "*" 연산: op2=2, op1=3 ⇒ 3 * 2 = 6 Push (스택: [1, 6])',
            '"+" 연산: op2=6, op1=1 ⇒ 1 + 6 = 7 Push (최종 결과: 7)',
          ],
          answer: '7',
        },
      ],
      problems: [
        {
          code: 'DS-4.2',
          question: '중위 표기식 (A + B) * (C - D) / E 를 후위 표기식으로 변환하시오.',
          solution: 'AB+CD-*E/ 입니다.',
        },
      ],
    },
  ],
};