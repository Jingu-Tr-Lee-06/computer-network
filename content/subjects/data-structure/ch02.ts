import { ChapterPackage } from '@/content/types';
import DsRecursionCallLab from '@/components/simulations/ds/DsRecursionCallLab';
import DsHanoiLab from '@/components/simulations/ds/DsHanoiLab';

export const dsCh02: ChapterPackage = {
  id: 'ds_ch2',
  part: 'Part I',
  partTitle: '기초 개념과 순환 · 배열 (1~3장)',
  num: 'Ch.02',
  title: '순환 (Recursion)',
  intro: '알고리즘이나 함수가 수행 도중 자기 자신을 다시 호출하여 문제를 해결하는 순환(Recursion)의 C 언어 구현과 활성 레코드, 거듭제곱 분할 정복, 하노이 탑 문제를 학습합니다.',
  sections: [
    {
      id: '2.1',
      sectionNum: '2.1',
      title: '순환의 원리 (팩토리얼 · 거듭제곱 · 피보나치)',
      lead: '순환 호출이 무한 루프에 빠지지 않기 위한 기저 조건(Base Case)과 순환 vs 반복 C 언어 구현의 시간·공간 복잡도를 비교합니다.',
      subsections: [
        {
          subNum: '2.1.1',
          title: '팩토리얼(Factorial)과 거듭제곱(Power) C 구현',
          paragraphs: [
            '순환 함수는 ① 순환을 멈추는 기저 조건(Base Case)과 ② 문제 크기를 줄여 자기 자신을 호출하는 순환 단계(Recursive Step)로 구성됩니다. 거듭제곱 xⁿ은 단순 반복 시 O(n)이지만, 지수를 절반씩 나누는 순환 분할 정복을 사용하면 O(log₂ n)으로 단축됩니다.',
          ],
          formula: `// [1] 순환 팩토리얼: O(n)
int factorial(int n) {
    if (n <= 1) return 1;              // 기저 조건 (Base Case)
    return n * factorial(n - 1);       // 순환 호출 (Recursive Step)
}

// [2] 순환 거듭제곱: O(log₂ n)
double power(double x, int n) {
    if (n == 0) return 1;
    else if ((n % 2) == 0)
        return power(x * x, n / 2);
    else
        return x * power(x * x, (n - 1) / 2);
}`,
        },
        {
          subNum: '2.1.2',
          title: '피보나치 수열: 순환 O(2ⁿ) vs 반복 O(n) C 구현 비교',
          paragraphs: [
            '피보나치 수열을 순환으로 구현하면 동일한 항(fib(2), fib(3) 등)이 중복 호출되어 시간복잡도가 O(2ⁿ)으로 폭발합니다. 반면 반복문(Iteration)으로 직전 두 항만 저장하면 O(n) 시간에 계산됩니다.',
          ],
          formula: `// [3] 순환 피보나치: O(2ⁿ) - 중복 계산 발생
int fib(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

// [4] 반복 피보나치: O(n) - 효율적 구현
int fib_iter(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    int pp = 0, p = 1, result = 0;
    for (int i = 2; i <= n; i++) {
        result = p + pp;
        pp = p;
        p = result;
    }
    return result;
}`,
        },
      ],
      LabComponent: DsRecursionCallLab,
      labGuide: {
        summary: '피보나치 수열에서 순환 호출 횟수(O(2ⁿ))와 반복문 횟수(O(n))의 차이, 그리고 factorial(n) 호출 시 스택 프레임 깊이를 확인합니다.',
        controls: [
          { name: 'fib(n) 버튼 (n = 3 ~ 8)', desc: 'n을 늘려가며 동일한 하위 부분 문제가 중복 호출되는 횟수를 비교합니다.' },
        ],
        howTo: [
          'n=3에서 n=8로 버튼값을 올리면서 순환 함수 호출 수가 5회에서 67회로 급증하는 것을 확인하세요.',
        ],
        observation: [
          'fib(6) 계산 시 fib(2)는 5번, fib(1)은 8번 중복 호출됩니다.',
        ],
        takeaway: '거듭제곱(xⁿ)은 순환 분할이 빠르지만(O(log n)), 피보나치 수열은 반복문(O(n))이 압도적으로 유리합니다.',
      },
      examples: [
        {
          title: '예제 2.1 // 분할 정복 거듭제곱 함수 power(2, 10) 호출 추적',
          problem: '위 C 코드의 power(2, 10)을 호출할 때 기저 조건에 도달할 때까지 함수가 총 몇 번 호출되는지 구하시오.',
          solutionSteps: [
            '1회: power(2, 10) → power(4, 5)',
            '2회: power(4, 5) → 4 * power(16, 2)',
            '3회: power(16, 2) → power(256, 1)',
            '4회: power(256, 1) → 256 * power(65536, 0)',
            '5회: power(65536, 0) → 1 반환',
          ],
          answer: '총 5회 호출 (결과값 1024)',
        },
      ],
      problems: [
        {
          code: 'DS-2.1',
          question: '순환 피보나치 함수 fib(n)에서 n = 5일 때 함수 fib가 총 몇 번 호출되는지 구하시오.',
          solution: 'C(0)=1, C(1)=1, C(2)=3, C(3)=5, C(4)=9, C(5)=15번 호출됩니다.',
        },
      ],
    },
    {
      id: '2.2',
      sectionNum: '2.2',
      title: '하노이 탑 문제 (Tower of Hanoi)',
      lead: '순환의 가장 대표적인 문제인 하노이 탑의 C 언어 전체 소스 코드와 최소 이동 횟수 공식 2ⁿ - 1을 분석합니다.',
      subsections: [
        {
          subNum: '2.2.1',
          title: '하노이 탑 C 언어 전체 구현',
          paragraphs: [
            '막대 from에 쌓여 있는 n개의 원반을 막대 tmp를 사용하여 막대 to로 옮기는 hanoi_tower 함수는 총 2ⁿ - 1번의 이동을 출력합니다.',
          ],
          formula: `#include <stdio.h>

void hanoi_tower(int n, char from, char tmp, char to) {
    if (n == 1) {
        printf("원판 1을 %c에서 %c으로 옮긴다.\\n", from, to);
    } else {
        hanoi_tower(n - 1, from, to, tmp);
        printf("원판 %d을 %c에서 %c으로 옮긴다.\\n", n, from, to);
        hanoi_tower(n - 1, tmp, from, to);
    }
}

int main(void) {
    hanoi_tower(4, 'A', 'B', 'C');
    return 0;
}`,
        },
      ],
      LabComponent: DsHanoiLab,
      labGuide: {
        summary: '원반 개수(2~4개)에 따른 하노이 탑 이동 과정을 단계별로 실행하고 2ⁿ - 1 공식을 확인합니다.',
        controls: [
          { name: 'DISKS (N) 선택 & RUN/STEP', desc: '원반 개수를 선택하고 상단 RUN/STEP 버튼으로 한 단계씩 원반 이동을 관찰합니다.' },
        ],
        howTo: [
          'N=3을 선택하고 STEP 버튼을 4번 눌러 가장 큰 원반 D3이 기둥 A에서 C로 이동하는 순간을 확인하세요.',
        ],
        observation: [
          '전체 7회 이동 중 정확히 정중앙인 4번째 이동에서 가장 큰 원반 D3이 움직입니다.',
        ],
        takeaway: '하노이 탑 점화식 T(n) = 2T(n-1) + 1 의 해는 T(n) = 2ⁿ - 1 = O(2ⁿ) 입니다.',
      },
      examples: [
        {
          title: '예제 2.2 // 하노이 탑 4개 원반 이동 순서 추적',
          problem: 'hanoi_tower(4, \'A\', \'B\', \'C\') 실행 시 총 출력 줄 수와 8번째 출력 문장을 구하시오.',
          solutionSteps: [
            '총 이동 횟수 = 2⁴ - 1 = 15줄 출력.',
            '상위 3개 원판을 B로 옮기는 데 7회(2³-1)가 걸리므로, 8번째 출력에서 원판 4가 A에서 C로 이동한다.',
          ],
          answer: '총 15줄 출력, 8번째: "원판 4을 A에서 C으로 옮긴다."',
        },
      ],
      problems: [
        {
          code: 'DS-2.2',
          question: '원반이 6개인 하노이 탑 문제를 해결하기 위해 필요한 최소 원반 이동 횟수를 구하시오.',
          solution: '2⁶ - 1 = 63회입니다.',
        },
      ],
    },
  ],
};