import { ChapterPackage } from '@/content/types';
import DsBasicSortLab from '@/components/simulations/ds/DsBasicSortLab';
import DsQuickRadixLab from '@/components/simulations/ds/DsQuickRadixLab';

export const dsCh12: ChapterPackage = {
  id: 'ds_ch12',
  part: 'Part IV',
  partTitle: '그래프 · 정렬 · 탐색 (10~13장)',
  num: 'Ch.12',
  title: '정렬 (Sorting)',
  intro: '선택·삽입·버블·셸 정렬부터 분할 정복 기반의 합병 정렬(Merge Sort)·퀵 정렬(Quick Sort), 그리고 비교 연산 없이 선형 시간에 정렬하는 기수 정렬(Radix Sort)의 전체 C 언어 구현과 안정성(Stability)을 학습합니다.',
  sections: [
    {
      id: '12.1',
      sectionNum: '12.1',
      title: '기본 정렬과 셸 정렬 (선택 · 삽입 · 버블 · 셸)',
      lead: 'O(n²) 시간복잡도를 갖는 3가지 단순 정렬의 비교·이동 횟수 특성과 삽입 정렬을 개선한 셸 정렬(Shell Sort)의 전체 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '12.1.1',
          title: '선택 · 삽입 · 버블 · 셸 정렬 C 언어 전체 구현',
          paragraphs: [
            '선택 정렬은 입력 배열의 초기 상태와 무관하게 항상 n(n-1)/2번 비교하지만 이동 횟수는 O(n)으로 작습니다. 반면 삽입 정렬은 이미 정렬되어 있는 배열이 입력될 경우 비교 n-1번, 이동 0번으로 O(n)의 최고 성능을 보입니다. 셸 정렬은 간격(gap)만큼 떨어진 요소들을 먼저 부분 삽입 정렬하여 전체 이동 횟수를 줄입니다.',
          ],
          formula: `// [1] 선택 정렬 (Selection Sort): O(n²), 불안정 정렬
void selection_sort(int list[], int n) {
    int least, temp;
    for (int i = 0; i < n - 1; i++) {
        least = i;
        for (int j = i + 1; j < n; j++)
            if (list[j] < list[least]) least = j;
        SWAP(list[i], list[least], temp);
    }
}

// [2] 삽입 정렬 (Insertion Sort): 최선 O(n), 최악 O(n²), 안정 정렬
void insertion_sort(int list[], int n) {
    int i, j, key;
    for (i = 1; i < n; i++) {
        key = list[i];
        for (j = i - 1; j >= 0 && list[j] > key; j--)
            list[j + 1] = list[j];
        list[j + 1] = key;
    }
}

// [3] 버블 정렬 (Bubble Sort): O(n²), 안정 정렬
void bubble_sort(int list[], int n) {
    int temp;
    for (int i = n - 1; i > 0; i--) {
        for (int j = 0; j < i; j++)
            if (list[j] > list[j + 1])
                SWAP(list[j], list[j + 1], temp);
    }
}

// [4] 셸 정렬 (Shell Sort): 평균 O(n^1.5), 불안정 정렬
void inc_insertion_sort(int list[], int first, int last, int gap) {
    int i, j, key;
    for (i = first + gap; i <= last; i = i + gap) {
        key = list[i];
        for (j = i - gap; j >= first && key < list[j]; j = j - gap)
            list[j + gap] = list[j];
        list[j + gap] = key;
    }
}
void shell_sort(int list[], int n) {
    for (int gap = n / 2; gap > 0; gap = gap / 2) {
        if ((gap % 2) == 0) gap++;      // gap은 홀수가 효율적
        for (int i = 0; i < gap; i++)
            inc_insertion_sort(list, i, n - 1, gap);
    }
}`,
        },
      ],
      LabComponent: DsBasicSortLab,
      labGuide: {
        summary: '동일한 9개 원소 배열에 대해 선택·삽입·버블·셸 정렬의 패스별 정렬 과정을 막대 그래프로 비교합니다.',
        controls: [
          { name: '정렬 알고리즘 탭 & 다음 패스 버튼', desc: '패스가 진행될 때마다 확정되는 원소 위치와 이동 패턴을 관찰합니다.' },
        ],
        howTo: [
          '선택 정렬은 Pass 1부터 맨 앞([0])이 확정되고, 버블 정렬은 Pass 1부터 맨 뒤([8])가 확정되는 차이를 확인하세요.',
        ],
        observation: [
          '동일한 키 값을 가진 레코드들의 상대적 순서가 정렬 후에도 유지되는 안정 정렬(Stable Sort)은 삽입 정렬과 버블 정렬입니다.',
        ],
        takeaway: '셸 정렬에서 gap을 반씩 줄여갈 때 짝수가 되면 +1을 더해 홀수로 만드는 것이 부분 리스트 간 혼합 효과를 높여 훨씬 효율적입니다.',
      },
      examples: [
        {
          title: '예제 12.1 // 기본 정렬 알고리즘 비교 횟수 계산',
          problem: '크기가 n = 6인 배열을 선택 정렬과 버블 정렬로 정렬할 때 수행되는 총 원소 비교 횟수를 구하시오.',
          solutionSteps: [
            '비교 횟수 공식 = n(n - 1) / 2',
            '6 × 5 / 2 = 15회 (초기 배열 상태와 무관하게 항상 동일)',
          ],
          answer: '15회',
        },
      ],
      problems: [
        {
          code: 'DS-12.1',
          question: '거의 정렬되어 있는(Nearly Sorted) 입력 데이터에 대해 O(n)에 가까운 가장 빠른 수행 시간을 보이는 기본 정렬 알고리즘을 쓰시오.',
          solution: '삽입 정렬(Insertion Sort)입니다. 안쪽 while/for 루프 조건(list[j] > key)이 즉시 거짓이 되어 각 원소당 1번의 비교만으로 통과하기 때문입니다.',
        },
      ],
    },
    {
      id: '12.2',
      sectionNum: '12.2',
      title: '고급 정렬과 선형 정렬 (합병 · 퀵 · 기수 정렬)',
      lead: 'O(n log₂ n)의 합병 정렬(merge_sort)·퀵 정렬(quick_sort)과 O(d·n)의 기수 정렬(radix_sort) C 언어 전체 구현 및 알고리즘별 종합 비교표를 학습합니다.',
      subsections: [
        {
          subNum: '12.2.1',
          title: '합병 정렬(merge_sort) · 퀵 정렬(quick_sort) · 기수 정렬(radix_sort) C 코드',
          paragraphs: [
            '합병 정렬은 최악의 경우에도 O(n log₂ n)을 보장하는 안정 정렬이지만 입력 배열 크기만큼의 임시 배열(sorted[])이 추가로 필요합니다. 퀵 정렬은 추가 메모리 없이 제자리(In-place)에서 수행되며 평균적으로 가장 빠르지만, 이미 정렬된 배열에서 첫 원소를 피벗으로 잡으면 불균등 분할로 인해 최악 O(n²)이 됩니다.',
          ],
          table: {
            headers: ['알고리즘', '최선', '평균', '최악', '추가 공간', '안정성(Stability)'],
            rows: [
              ['선택 정렬', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', '불안정 (Unstable)'],
              ['삽입 정렬', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', '안정 (Stable)'],
              ['버블 정렬', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', '안정 (Stable)'],
              ['셸 정렬', 'O(n)', 'O(n^1.5)', 'O(n²)', 'O(1)', '불안정 (Unstable)'],
              ['합병 정렬', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', '안정 (Stable)'],
              ['퀵 정렬', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', '불안정 (Unstable)'],
              ['힙 정렬', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', '불안정 (Unstable)'],
              ['기수 정렬', 'O(d·n)', 'O(d·n)', 'O(d·n)', 'O(n + r)', '안정 (Stable)'],
            ],
          },
          formula: `// [1] 퀵 정렬 분할 함수 (partition) & quick_sort
int partition(int list[], int left, int right) {
    int pivot = list[left], temp;
    int low = left, high = right + 1;
    do {
        do { low++; } while (low <= right && list[low] < pivot);
        do { high--; } while (high >= left && list[high] > pivot);
        if (low < high) SWAP(list[low], list[high], temp);
    } while (low < high);
    SWAP(list[left], list[high], temp);
    return high;
}

void quick_sort(int list[], int left, int right) {
    if (left < right) {
        int q = partition(list, left, right);
        quick_sort(list, left, q - 1);
        quick_sort(list, q + 1, right);
    }
}

// [2] 합병 정렬 병합 함수 (merge)
void merge(int list[], int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (list[i] <= list[j]) sorted[k++] = list[i++];
        else sorted[k++] = list[j++];
    }
    while (i <= mid) sorted[k++] = list[i++];
    while (j <= right) sorted[k++] = list[j++];
    for (int l = left; l <= right; l++) list[l] = sorted[l];
}

// [3] 기수 정렬 (Radix Sort): O(d * n)
void radix_sort(int list[], int n) {
    QueueType queues[10];
    int factor = 1;
    for (int b = 0; b < 10; b++) init_queue(&queues[b]);
    for (int d = 0; d < DIGITS; d++) {
        for (int i = 0; i < n; i++)
            enqueue(&queues[(list[i] / factor) % 10], list[i]);
        int idx = 0;
        for (int b = 0; b < 10; b++)
            while (!is_empty(&queues[b])) list[idx++] = dequeue(&queues[b]);
        factor *= 10;
    }
}`,
        },
      ],
      LabComponent: DsQuickRadixLab,
      labGuide: {
        summary: '퀵 정렬의 피벗 분할(partition) 결과와 기수 정렬의 자릿수별 큐 버킷 분배·수거 과정을 비교합니다.',
        controls: [
          { name: '퀵 정렬 / 기수 정렬 전환 버튼', desc: '비교 기반 분할 정복과 버킷 기반 선형 시간 정렬의 동작을 확인합니다.' },
        ],
        howTo: [
          '기수 정렬에서 1차(1의 자리) 수거 후 2차(10의 자리) 버킷에 넣을 때 같은 십의 자리(26, 28)의 앞뒤 순서가 유지되는 이유(FIFO 큐)를 확인하세요.',
        ],
        observation: [
          '기수 정렬은 반드시 낮은 자릿수(LSD)부터 높은 자릿수(MSD) 순으로 큐(안정 정렬)를 사용해 분배해야 올바르게 정렬됩니다.',
        ],
        takeaway: '퀵 정렬의 최악 시간복잡도 O(n²)을 방지하려면 양 끝과 중간값 중 중앙값을 피벗으로 고르는 Median-of-Three 기법을 사용합니다.',
      },
      examples: [
        {
          title: '예제 12.2 // 퀵 정렬 최악의 경우 발생 조건',
          problem: '배열의 맨 왼쪽 원소(list[left])를 피벗으로 선택하는 퀵 정렬에서 최악의 시간복잡도 O(n²)이 발생하는 입력 상태를 설명하시오.',
          solutionSteps: [
            '입력 배열이 이미 오름차순 또는 내림차순으로 정렬되어 있으면 매 분할마다 피벗이 가장 작은(또는 가장 큰) 원소가 된다.',
            '부분 배열이 0개와 n-1개로 극단적 불균등 분할되어 트리 깊이가 n이 되므로 총 비교 횟수가 O(n²)이 된다.',
          ],
          answer: '이미 오름차순 또는 내림차순으로 정렬된 배열이 입력될 때',
        },
      ],
      problems: [
        {
          code: 'DS-12.2',
          question: '비교 기반 정렬 알고리즘(선택, 삽입, 버블, 퀵, 합병, 힙 정렬)이 가질 수 있는 최악 시간복잡도의 이론적 하한(Lower Bound)을 빅오메가(Ω) 표기법으로 쓰시오.',
          solution: '결정 트리(Decision Tree) 모델에 의해 Ω(n log₂ n)입니다. (계수 정렬·기수 정렬은 비교 기반이 아니므로 이 하한의 제약을 받지 않습니다.)',
        },
      ],
    },
  ],
};