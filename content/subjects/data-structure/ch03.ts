import { ChapterPackage } from '@/content/types';
import DsPolySparseLab from '@/components/simulations/ds/DsPolySparseLab';
import DsPointerMemoryLab from '@/components/simulations/ds/DsPointerMemoryLab';

export const dsCh03: ChapterPackage = {
  id: 'ds_ch3',
  part: 'Part I',
  partTitle: '기초 개념과 순환 · 배열 (1~3장)',
  num: 'Ch.03',
  title: '배열, 구조체, 포인터',
  intro: '배열을 이용한 다항식 덧셈(2가지 표현법 전체 구현)과 희소 행렬 전치(matrix_transpose) C 언어 구현, 그리고 구조체 포인터와 동적 메모리 할당(malloc/free)을 학습합니다.',
  sections: [
    {
      id: '3.1',
      sectionNum: '3.1',
      title: '배열의 응용: 다항식(Polynomial)과 희소 행렬(Sparse Matrix)',
      lead: '천인국 교재의 다항식 덧셈 2가지 표현법(poly_add1, poly_add2)과 희소 행렬 전치 알고리즘(matrix_transpose2)의 C 코드를 비교합니다.',
      subsections: [
        {
          subNum: '3.1.1',
          title: '다항식 표현 1 (poly_add1) & 표현 2 (poly_add2) C 언어 전체 구현',
          paragraphs: [
            '방법 1은 최고차항(degree)과 계수 배열 coef[MAX_DEGREE]를 사용하며, 방법 2는 전역 배열 terms[]에 (coef, expon) 쌍만 저장하고 시작·끝 인덱스(As, Ae, Bs, Be)를 투 포인터로 비교하며 덧셈합니다.',
          ],
          table: {
            headers: ['구분', '방법 1: 모든 차수 계수 저장', '방법 2: 0이 아닌 항만 (계수, 지수) 저장'],
            rows: [
              ['필요 메모리', '최고차항 차수(degree) + 1', '0이 아닌 항의 개수(terms) × 2'],
              ['유리한 경우', '대부분의 계수가 0이 아닌 밀집 다항식', '10x¹⁰⁰⁰ + 1 같은 희소 다항식'],
              ['덧셈 연산', '같은 인덱스끼리 바로 덧셈 (구현 간단)', '지수를 비교하며 병합(Merge) 과정 필요'],
            ],
          },
          formula: `// [방법 1] 모든 차수 계수 저장 및 다항식 덧셈 poly_add1
#define MAX_DEGREE 101
typedef struct {
    int degree;
    float coef[MAX_DEGREE];
} polynomial;

polynomial poly_add1(polynomial A, polynomial B) {
    polynomial C;
    int Apos = 0, Bpos = 0, Cpos = 0;
    int degree_a = A.degree, degree_b = B.degree;
    C.degree = (A.degree > B.degree) ? A.degree : B.degree;

    while (Apos <= A.degree && Bpos <= B.degree) {
        if (degree_a > degree_b) {
            C.coef[Cpos++] = A.coef[Apos++];
            degree_a--;
        } else if (degree_a == degree_b) {
            C.coef[Cpos++] = A.coef[Apos++] + B.coef[Bpos++];
            degree_a--; degree_b--;
        } else {
            C.coef[Cpos++] = B.coef[Bpos++];
            degree_b--;
        }
    }
    return C;
}

// [방법 2] 0이 아닌 항 (coef, expon)만 저장 및 투 포인터 덧셈 poly_add2
#define MAX_TERMS 101
typedef struct { float coef; int expon; } term;
term terms[MAX_TERMS];
int avail = 0;

void attach(float coef, int expon) {
    if (avail >= MAX_TERMS) { fprintf(stderr, "항의 개수가 너무 많음\\n"); exit(1); }
    terms[avail].coef = coef;
    terms[avail++].expon = expon;
}

void poly_add2(int As, int Ae, int Bs, int Be, int *Cs, int *Ce) {
    float tempcoef;
    *Cs = avail;
    while (As <= Ae && Bs <= Be) {
        if (terms[As].expon > terms[Bs].expon) {
            attach(terms[As].coef, terms[As].expon); As++;
        } else if (terms[As].expon == terms[Bs].expon) {
            tempcoef = terms[As].coef + terms[Bs].coef;
            if (tempcoef != 0) attach(tempcoef, terms[As].expon);
            As++; Bs++;
        } else {
            attach(terms[Bs].coef, terms[Bs].expon); Bs++;
        }
    }
    for (; As <= Ae; As++) attach(terms[As].coef, terms[As].expon);
    for (; Bs <= Be; Bs++) attach(terms[Bs].coef, terms[Bs].expon);
    *Ce = avail - 1;
}`,
        },
        {
          subNum: '3.1.2',
          title: '희소 행렬(Sparse Matrix) 3원소 배열 전치 C 코드',
          paragraphs: [
            '0이 아닌 원소만 <row, col, value> 구조체로 저장한 희소 행렬을 전치(Transpose)할 때는 전치 행렬의 열(원본의 행) 순서가 유지되도록 바깥 루프에서 열 c = 0 .. cols-1 순으로 스캔하며 행과 열을 맞바꿉니다.',
          ],
          formula: `typedef struct {
    int row;
    int col;
    int value;
} element;

typedef struct SparseMatrix {
    element data[MAX_TERMS];
    int rows;       // 행의 개수
    int cols;       // 열의 개수
    int terms;      // 0이 아닌 항의 개수
} SparseMatrix;

SparseMatrix matrix_transpose2(SparseMatrix a) {
    SparseMatrix b;
    int bindex = 0;
    b.rows = a.cols;
    b.cols = a.rows;
    b.terms = a.terms;
    if (a.terms > 0) {
        for (int c = 0; c < a.cols; c++) {
            for (int i = 0; i < a.terms; i++) {
                if (a.data[i].col == c) {
                    b.data[bindex].row = a.data[i].col;
                    b.data[bindex].col = a.data[i].row;
                    b.data[bindex].value = a.data[i].value;
                    bindex++;
                }
            }
        }
    }
    return b;
}`,
        },
      ],
      LabComponent: DsPolySparseLab,
      labGuide: {
        summary: '희소 행렬 전치(A → Aᵀ) 시 3원소(row, col, val) 배열의 행·열 인덱스 교환 및 정렬 과정을 비교하고, 다항식 2가지 표현 방식을 대조합니다.',
        controls: [
          { name: '희소 행렬 / 다항식 표현 전환 버튼', desc: '두 가지 대표 배열 응용 모델의 메모리 구조를 전환합니다.' },
          { name: '전치 행렬(Aᵀ) 실행 버튼', desc: 'matrix_transpose2 실행 후 행 우선 순서로 재정렬된 3원소 배열을 확인합니다.' },
        ],
        howTo: [
          '전치 행렬(Aᵀ) 실행 버튼을 눌러 (2, 0, 5) 항이 (0, 2, 5)로 바뀌면서 3원소 배열의 0번 인덱스로 이동하는 과정을 확인하세요.',
        ],
        observation: [
          'matrix_transpose2는 바깥 루프가 열(c) 기준이므로 시간복잡도가 O(cols × terms)가 됩니다.',
        ],
        takeaway: '희소 행렬 전치는 row와 col을 교환한 뒤 행 번호 오름차순이 유지되도록 재배치해야 합니다.',
      },
      examples: [
        {
          title: '예제 3.1 // 다항식 표현 방법별 메모리 효율 비교',
          problem: '다항식 A(x) = 7x⁵⁰ + 2x¹⁰ + 5 를 저장할 때, 방법 1(계수 배열, float=4B)과 방법 2((coef, expon) 구조체 배열, 항당 8B)의 소요 바이트를 비교하시오.',
          solutionSteps: [
            '방법 1: 최고차항이 50차이므로 0차~50차까지 51개의 계수 필요 → 51 × 4 = 204 바이트.',
            '방법 2: 0이 아닌 항이 3개이므로 3개의 구조체 필요 → 3 × 8 = 24 바이트.',
          ],
          answer: '방법 1은 204B, 방법 2는 24B로 방법 2가 180바이트 절약된다.',
        },
      ],
      problems: [
        {
          code: 'DS-3.1',
          question: 'int arr[4][6] 배열의 시작 주소가 1000번지이고 sizeof(int) = 4일 때, 행 우선(Row-Major) 방식에서 arr[2][3]의 주소를 구하시오.',
          solution: '1000 + (2 × 6 + 3) × 4 = 1000 + 15 × 4 = 1060번지입니다.',
        },
      ],
    },
    {
      id: '3.2',
      sectionNum: '3.2',
      title: '구조체와 포인터 · 동적 메모리 할당 (malloc / free)',
      lead: 'C 언어 구조체 정의, 포인터 연산자(&, *, ->), 그리고 실행 시간에 힙(Heap) 영역을 할당·해제하는 동적 메모리 관리 표준 코드를 학습합니다.',
      subsections: [
        {
          subNum: '3.2.1',
          title: '동적 메모리 할당(malloc)과 구조체 포인터 표준 C 패턴',
          paragraphs: [
            'malloc() 함수는 바이트 단위로 힙 메모리를 할당하고 시작 주소를 void*로 반환하므로 적절한 포인터 형으로 캐스팅해 사용합니다. 할당 실패 시 NULL을 반환하므로 반드시 예외 처리를 포함합니다.',
          ],
          formula: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct studentTag {
    char name[10];
    int age;
    double gpa;
} student;

int main(void) {
    student *s;
    s = (student *)malloc(sizeof(student));
    if (s == NULL) {
        fprintf(stderr, "메모리가 부족해서 할당할 수 없습니다.\\n");
        exit(1);
    }
    strcpy(s->name, "Park");    // (*s).name 과 동일
    s->age = 20;
    s->gpa = 4.3;

    free(s);                    // 동적 메모리 반납
    s = NULL;                   // 댕글링 포인터 방지
    return 0;
}`,
        },
      ],
      LabComponent: DsPointerMemoryLab,
      labGuide: {
        summary: '스택 영역의 변수(a, b)를 가리키는 포인터 p의 역참조(*p) 수정과 힙 영역의 동적 할당(malloc/free) 상태를 실시간으로 관찰합니다.',
        controls: [
          { name: 'p = &a / p = &b / *p += 5', desc: '포인터가 가리키는 대상을 전환하고 간접 참조로 원본 변수 값을 변경합니다.' },
          { name: 'malloc / free 토글 버튼', desc: '힙 메모리의 동적 할당과 해제 후 NULL 초기화 원칙을 실습합니다.' },
        ],
        howTo: [
          'p = &b를 선택한 뒤 *p += 5를 눌러 변수 b의 값이 직접 25로 변경되는 과정을 확인하세요.',
          'free(hp) 버튼을 눌러 힙 영역이 해제된 후 포인터를 NULL로 설정해 댕글링 포인터를 방지하는 구조를 확인하세요.',
        ],
        observation: [
          '포인터 변수 p 자체의 크기는 가리키는 자료형과 무관하게 주소 버스 크기(32비트: 4B, 64비트: 8B)로 일정합니다.',
        ],
        takeaway: '구조체 포인터 멤버 접근은 s->age 표기를 사용하며, free(s) 후에는 반드시 s = NULL로 초기화합니다.',
      },
      examples: [
        {
          title: '예제 3.2 // C 포인터와 이중 포인터 출력 추적',
          problem: 'int x = 5, *p = &x, **pp = &p; 일 때 **pp += 10; 실행 후 x의 값을 구하시오.',
          solutionSteps: [
            'p는 x의 주소를 저장하므로 *p는 x와 같다.',
            'pp는 p의 주소를 저장하므로 *pp는 p이고, **pp는 *p 즉 x와 같다.',
            '**pp += 10은 x += 10과 동일하므로 x는 15가 된다.',
          ],
          answer: '15',
        },
      ],
      problems: [
        {
          code: 'DS-3.2',
          question: '동적 할당된 메모리 공간을 free(p)로 해제한 뒤에도 포인터 p가 여전히 해제된 옛 주소를 가리키고 있어 발생할 수 있는 버그 명칭과 해결 방법을 쓰시오.',
          solution: '허상 포인터(Dangling Pointer) 문제입니다. free(p) 호출 직후 반드시 p = NULL; 을 대입하여 잘못된 메모리 역참조를 방지해야 합니다.',
        },
      ],
    },
  ],
};