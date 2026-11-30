import { ChapterPackage } from '@/content/types';
import DsAdtLab from '@/components/simulations/ds/DsAdtLab';
import DsBigOLab from '@/components/simulations/ds/DsBigOLab';

export const dsCh01: ChapterPackage = {
  id: 'ds_ch1',
  part: 'Part I',
  partTitle: '기초 개념과 순환 · 배열 (1~3장)',
  num: 'Ch.01',
  title: '자료구조와 알고리즘',
  intro: '프로그램을 구성하는 두 핵심 요소인 자료구조와 알고리즘의 관계를 이해하고, 추상 데이터 타입(ADT) 명세 방법과 빅오(Big-O) 시간복잡도 분석법을 학습합니다.',
  sections: [
    {
      id: '1.1',
      sectionNum: '1.1',
      title: '자료구조와 알고리즘 · 추상 데이터 타입(ADT)',
      lead: '니클라우스 비르트(Niklaus Wirth)가 제시한 "프로그램 = 자료구조 + 알고리즘"의 개념과 구현 세부 사항을 감추는 추상 데이터 타입(ADT)을 다룹니다.',
      subsections: [
        {
          subNum: '1.1.1',
          title: '자료구조의 분류와 알고리즘의 5가지 조건',
          paragraphs: [
            '자료구조(Data Structure)는 데이터를 효율적으로 저장하고 조직화하는 방식이며, 알고리즘(Algorithm)은 주어진 문제를 해결하기 위한 유한한 명령어들의 단계적 절차입니다.',
          ],
          bullets: [
            { label: '입력 (Input)', text: '외부에서 제공되는 데이터가 0개 이상 존재해야 한다.' },
            { label: '출력 (Output)', text: '적어도 1개 이상의 결과를 생성해야 한다.' },
            { label: '명확성 (Definiteness)', text: '각 명령어는 모호하지 않고 명확해야 한다.' },
            { label: '유한성 (Finiteness)', text: '한정된 수의 단계를 거친 후 반드시 종료해야 한다.' },
            { label: '유효성 (Effectiveness)', text: '모든 명령어는 종이와 연필로 실행 가능할 만큼 기본적이고 실행 가능해야 한다.' },
          ],
          table: {
            headers: ['대분류', '세부 유형', '대표 자료구조'],
            rows: [
              ['단순 구조 (Primitive)', '기본 자료형', '정수(int), 실수(float), 문자(char), 포인터'],
              ['선형 구조 (Linear)', '1:1 순서 관계', '배열(Array), 연결 리스트(Linked List), 스택(Stack), 큐(Queue), 덱(Deque)'],
              ['비선형 구조 (Non-Linear)', '1:N 또는 N:M 관계', '트리(Tree: 이진트리·BST·힙), 그래프(Graph)'],
            ],
          },
        },
        {
          subNum: '1.1.2',
          title: '추상 데이터 타입 (ADT: Abstract Data Type)',
          paragraphs: [
            '추상 데이터 타입(ADT)은 데이터 타입을 추상적(수학적)으로 정의한 것으로, 데이터 객체(Objects)의 집합과 그 데이터에 가해지는 연산(Operations)들의 명세만으로 구성됩니다.',
            '구현 방법(배열 vs 포인터 등)을 외부로부터 숨기는 정보 은닉(Information Hiding)을 달성하여 C++이나 Java의 클래스(Class) 개념의 이론적 토대가 됩니다.',
          ],
        },
      ],
      LabComponent: DsAdtLab,
      labGuide: {
        summary: '천인국 교재의 대표 ADT(Nat_Number, List, Stack) 명세서를 전환하며 객체(Objects)와 연산(Operations) 분리 구조를 확인합니다.',
        controls: [
          { name: 'Nat_Number / List / Stack 탭', desc: '각 추상 데이터 타입의 수학적 연산 정의와 예외 조건을 비교합니다.' },
        ],
        howTo: [
          'Nat_Number를 선택해 sub(x, y) 연산이 x < y일 때 음수 대신 0을 반환하도록 명세된 이유를 확인하세요.',
          'List와 Stack의 명세서에서 배열 인덱스나 포인터 변수가 전혀 등장하지 않음을 확인하세요.',
        ],
        observation: [
          'ADT 명세에는 오직 "무엇을 수행하는가(What)"만 기술되며, 구체적인 자료구조 구현("How")은 분리됩니다.',
        ],
        takeaway: '알고리즘은 입력(0개 이상)과 출력(1개 이상)을 가지며, 특히 유한성과 명확성 조건을 반드시 만족해야 합니다.',
      },
      examples: [
        {
          title: '예제 1.1 // 프로그램의 정의와 자료구조 선택 기준',
          problem: '다음 중 추상 데이터 타입(ADT)에 대한 설명으로 옳지 않은 것을 고르고 이유를 설명하시오.\n(1) 객체와 연산의 명세로 정의된다.\n(2) 구체적인 메모리 표현 방식과 구현 코드를 반드시 포함해야 한다.\n(3) 정보 은닉의 기본 개념을 제공한다.',
          solutionSteps: [
            '(1) ADT는 데이터 객체(Objects)와 연산(Operations)의 집합으로 정의된다. (옳음)',
            '(2) ADT는 구현 세부 사항을 제외하고 인터페이스만 명세하므로 구체적 구현 코드는 포함하지 않는다. (틀림)',
            '(3) 사용자에게 내부 구현을 감추고 연산 인터페이스만 공개하므로 정보 은닉을 실현한다. (옳음)',
          ],
          answer: '(2)가 옳지 않다. ADT는 구현 방법(How)을 배제하고 추상적 기능(What)만 정의한다.',
        },
      ],
      problems: [
        {
          code: 'DS-1.1',
          question: '알고리즘이 갖추어야 할 5가지 필수 조건(입력, 출력, 명확성, 유한성, 유효성) 중 "출력" 조건의 최소 개수를 쓰시오.',
          solution: '출력은 반드시 1개 이상 존재해야 합니다. (입력은 0개 이상이어도 무방하지만 출력이 없으면 알고리즘의 결과를 확인할 수 없으므로 최소 1개 이상 필요합니다.)',
        },
      ],
    },
    {
      id: '1.2',
      sectionNum: '1.2',
      title: '알고리즘의 성능 분석 (시간복잡도와 빅오 표기법)',
      lead: '알고리즘의 수행 시간을 연산 횟수 함수 T(n)으로 표현하고, 최고차항만을 남기는 빅오(Big-O) 표기법으로 효율성을 비교합니다.',
      subsections: [
        {
          subNum: '1.2.1',
          title: '시간복잡도 함수와 빅오(Big-O) 표기법',
          paragraphs: [
            '실행 시간 측정(clock 함수)은 하드웨어와 컴파일러에 의존하므로, 입력 개수 n에 대한 기본 연산의 실행 횟수를 함수 T(n)으로 도출하는 복잡도 분석(Complexity Analysis)을 사용합니다.',
            '빅오 표기법 O(g(n))은 두 개의 양의 상수 c와 n₀가 존재하여 모든 n ≥ n₀에 대해 |f(n)| ≤ c·|g(n)|을 만족할 때 f(n) = O(g(n))으로 표기하며, 알고리즘의 최악의 경우(Worst-case) 상한을 보장합니다.',
          ],
          table: {
            headers: ['빅오 표기', '명칭', '대표 알고리즘', '성능 순위'],
            rows: [
              ['O(1)', '상수형', '배열 원소 접근, 스택 push/pop', '1위 (가장 빠름)'],
              ['O(log n)', '로그형', '이진 탐색(Binary Search)', '2위'],
              ['O(n)', '선형', '순차 탐색(Sequential Search)', '3위'],
              ['O(n log n)', '선형로그형', '퀵 정렬(평균), 합병 정렬, 힙 정렬', '4위'],
              ['O(n²)', '이차형', '선택·삽입·버블 정렬, 이중 반복문', '5위'],
              ['O(2ⁿ)', '지수형', '하노이 탑, 순환 피보나치 수열', '6위'],
              ['O(n!)', '팩토리얼형', '외판원 문제(TSP) 완전 탐색', '7위 (가장 느림)'],
            ],
          },
        },
      ],
      LabComponent: DsBigOLab,
      labGuide: {
        summary: '입력 크기 N의 변화에 따른 O(1)부터 O(2ⁿ)까지의 실제 연산 횟수 증가 추이를 시각적으로 비교합니다.',
        controls: [
          { name: '입력 크기 N 슬라이더', desc: 'N을 2에서 20까지 조절해 연산 횟수 격차를 확인합니다.' },
        ],
        howTo: [
          '슬라이더를 움직여 N=10과 N=20일 때 O(N²)과 O(2ⁿ)의 연산 횟수 차이를 비교하세요.',
        ],
        observation: [
          '최고차항 차수가 1만 커져도 n이 커질수록 연산 횟수 격차가 기하급수적으로 벌어집니다.',
        ],
        takeaway: '빅오 표기법 도출 규칙: ① 최고차항만 남긴다 → ② 최고차항의 상수 계수를 제거한다.',
      },
      examples: [
        {
          title: '예제 1.2 // C 코드 이중/로그 반복문의 시간복잡도 도출',
          problem: '다음 C 코드 조각의 시간복잡도를 빅오 표기법으로 구하시오.\nfor (int i = 1; i < n; i *= 2)\n    for (int j = 0; j < n; j++)\n        sum++;',
          solutionSteps: [
            '바깥쪽 루프는 i가 1, 2, 4, 8, ..., 2^k < n 으로 2배씩 증가하므로 약 log₂ n 번 반복된다.',
            '안쪽 루프는 j가 0부터 n-1까지 매번 n번 반복된다.',
            '전체 기본 연산(sum++) 횟수는 n × log₂ n 이다.',
          ],
          answer: 'O(n log n)',
        },
      ],
      problems: [
        {
          code: 'DS-1.2',
          question: '시간복잡도 함수 T(n) = 5n³ + 100n² + 500n + 9999 를 빅오(Big-O) 표기법으로 간단히 나타내시오.',
          solution: '최고차항인 5n³만 남기고 상수 계수 5를 제거하면 O(n³)입니다.',
        },
      ],
    },
  ],
};