import { ChapterPackage } from '@/content/types';
import DsHeapLab from '@/components/simulations/ds/DsHeapLab';
import DsHeapSortLab from '@/components/simulations/ds/DsHeapSortLab';

export const dsCh09: ChapterPackage = {
  id: 'ds_ch9',
  part: 'Part III',
  partTitle: '트리와 우선순위 큐 (8~9장)',
  num: 'Ch.09',
  title: '우선순위 큐 (Priority Queue)',
  intro: '가장 우선순위가 높은 데이터를 먼저 삭제하는 우선순위 큐를 완전 이진 트리 기반의 힙(Heap)으로 구현하는 C 언어 전체 코드와 힙 정렬, 허프만 코딩 알고리즘을 학습합니다.',
  sections: [
    {
      id: '9.1',
      sectionNum: '9.1',
      title: '우선순위 큐와 힙(Heap)의 삽입 · 삭제 연산',
      lead: '1차원 배열(1-based 인덱스)로 표현된 최대 힙의 insert_max_heap(Up-Heap)과 delete_max_heap(Down-Heap) 전체 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '9.1.1',
          title: '배열 기반 최대 힙(HeapType) 삽입·삭제 C 언어 전체 구현',
          paragraphs: [
            '힙은 완전 이진 트리이므로 1차원 배열의 인덱스 1번부터 빈틈없이 저장할 수 있습니다. 인덱스 i인 노드의 부모는 i / 2, 왼쪽 자식은 2 * i, 오른쪽 자식은 2 * i + 1 로 O(1)에 계산됩니다.',
          ],
          formula: `#define MAX_ELEMENT 200
typedef struct {
    int key;
} element;

typedef struct {
    element heap[MAX_ELEMENT];
    int heap_size;
} HeapType;

// [1] 최대 힙 삽입 (Up-Heap): O(log₂ n)
void insert_max_heap(HeapType *h, element item) {
    int i = ++(h->heap_size);
    // 트리를 거슬러 올라가면서 부모 노드와 비교
    while ((i != 1) && (item.key > h->heap[i / 2].key)) {
        h->heap[i] = h->heap[i / 2];
        i /= 2;
    }
    h->heap[i] = item;              // 새로운 노드를 최종 위치에 삽입
}

// [2] 최대 힙 삭제 (Down-Heap): O(log₂ n)
element delete_max_heap(HeapType *h) {
    int parent = 1, child = 2;
    element item = h->heap[1];      // 반환할 루트(최댓값) 저장
    element temp = h->heap[(h->heap_size)--];

    while (child <= h->heap_size) {
        // 현재 노드의 자식 중 더 큰 자식 노드를 선택
        if ((child < h->heap_size) &&
            (h->heap[child].key < h->heap[child + 1].key))
            child++;
        if (temp.key >= h->heap[child].key) break;
        h->heap[parent] = h->heap[child];
        parent = child;
        child *= 2;
    }
    h->heap[parent] = temp;
    return item;
}`,
        },
      ],
      LabComponent: DsHeapLab,
      labGuide: {
        summary: '최대 힙 배열에 새 키를 삽입(Up-Heap)하거나 루트 최댓값을 삭제(Down-Heap)하며 1차원 배열 인덱스의 변화를 추적합니다.',
        controls: [
          { name: 'insert_max_heap / delete_max_heap', desc: '부모(i/2) 및 자식(2i, 2i+1) 인덱스 비교를 통한 힙 재구성 과정을 실행합니다.' },
        ],
        howTo: [
          '값 8을 입력하고 insert_max_heap을 눌러 말단 노드에서 부모와 값을 교환하며 올라가는 과정을 확인하세요.',
          'delete_max_heap을 눌러 루트(9)가 반환되고 말단 원소가 루트로 올라온 뒤 더 큰 자식과 교환하며 내려가는 과정을 확인하세요.',
        ],
        observation: [
          '힙의 높이는 ⌊log₂ n⌋ + 1 이므로 삽입과 삭제 모두 최악의 경우에도 O(log₂ n) 시간이 보장됩니다.',
        ],
        takeaway: 'delete_max_heap에서는 반드시 왼쪽 자식(child)과 오른쪽 자식(child+1) 중 더 큰 자식을 먼저 고른 뒤 temp와 비교해야 합니다.',
      },
      examples: [
        {
          title: '예제 9.1 // 완전 이진 트리 힙 배열 인덱스 계산',
          problem: '1번 인덱스부터 저장된 최대 힙 배열에서 인덱스 6번 노드의 부모 노드 인덱스, 왼쪽 자식 인덱스, 오른쪽 자식 인덱스를 각각 구하시오.',
          solutionSteps: [
            '부모 노드 인덱스 = ⌊6 / 2⌋ = 3',
            '왼쪽 자식 인덱스 = 2 × 6 = 12',
            '오른쪽 자식 인덱스 = 2 × 6 + 1 = 13',
          ],
          answer: '부모: 3, 왼쪽 자식: 12, 오른쪽 자식: 13',
        },
      ],
      problems: [
        {
          code: 'DS-9.1',
          question: '우선순위 큐를 ① 정렬되지 않은 배열, ② 정렬된 배열, ③ 힙(Heap)으로 각각 구현했을 때 삽입과 삭제의 시간복잡도를 비교하시오.',
          solution: '① 정렬 안 된 배열: 삽입 O(1), 삭제 O(n) / ② 정렬된 배열: 삽입 O(n), 삭제 O(1) / ③ 힙(Heap): 삽입 O(log n), 삭제 O(log n)으로 둘 다 효율적입니다.',
        },
      ],
    },
    {
      id: '9.2',
      sectionNum: '9.2',
      title: '힙 정렬 (Heap Sort)과 허프만 코드 (Huffman Codes)',
      lead: '최대 힙을 이용한 O(n log₂ n) 힙 정렬(heap_sort) C 코드와 최소 힙을 이용해 가변 길이 접두어 코드를 생성하는 허프만 트리 알고리즘 전체 코드를 학습합니다.',
      subsections: [
        {
          subNum: '9.2.1',
          title: '힙 정렬(heap_sort) & 허프만 코드 트리 생성 C 언어 전체 구현',
          paragraphs: [
            '정렬해야 할 n개의 요소들을 최대 힙에 모두 삽입한 뒤, 하나씩 delete_max_heap()으로 꺼내 배열의 뒤쪽(n-1 → 0)부터 채우면 오름차순 정렬이 완성됩니다. 허프만 코드는 최소 힙에서 빈도수가 가장 작은 두 트리를 꺼내 합친 뒤 다시 최소 힙에 넣는 과정을 n - 1번 반복합니다.',
          ],
          formula: `// [1] 힙 정렬 (Heap Sort): O(n log₂ n)
void heap_sort(element a[], int n) {
    HeapType *h = create();
    init(h);
    for (int i = 0; i < n; i++) {
        insert_max_heap(h, a[i]);
    }
    for (int i = (n - 1); i >= 0; i--) {
        a[i] = delete_max_heap(h);
    }
    free(h);
}

// [2] 허프만 트리 생성 핵심 루프 (최소 힙 이용)
void huffman_tree(int freq[], char ch_list[], int n) {
    TreeNode *node, *x;
    HeapType *heap = create();
    element e, e1, e2;
    init(heap);

    for (int i = 0; i < n; i++) {
        node = make_tree(NULL, NULL);
        e.ch = node->ch = ch_list[i];
        e.key = node->weight = freq[i];
        e.ptree = node;
        insert_min_heap(heap, e);
    }
    for (int i = 1; i < n; i++) {
        e1 = delete_min_heap(heap);         // 최소값 2개 추출
        e2 = delete_min_heap(heap);
        x = make_tree(e1.ptree, e2.ptree);  // 두 트리 병합
        e.key = x->weight = e1.key + e2.key;
        e.ptree = x;
        insert_min_heap(heap, e);           // 병합된 트리 재삽입
    }
    e = delete_min_heap(heap);              // 최종 허프만 트리 루트
    print_codes(e.ptree, codes, 0);
}`,
        },
      ],
      LabComponent: DsHeapSortLab,
      labGuide: {
        summary: '힙 정렬의 단계별 최대 힙 삭제 배치 과정과 허프만 트리 생성 및 비트 절약 효과를 전환하며 실습합니다.',
        controls: [
          { name: '힙 정렬 / 허프만 코드 탭', desc: '두 가지 대표 힙 응용 시뮬레이터를 전환합니다.' },
        ],
        howTo: [
          '힙 정렬 탭에서 Step 0~5를 차례로 눌러 최대 힙 루트가 배열 맨 뒤(a[5] → a[0])부터 채워지며 오름차순 정렬되는 과정을 확인하세요.',
          '허프만 코드 탭에서 빈도가 낮은 문자가 트리의 깊은 곳(4비트)에 배치되어 전체 비트 수가 줄어드는 결과를 확인하세요.',
        ],
        observation: [
          '허프만 코드는 모든 문자가 단말 노드에만 위치하므로 어떤 문자 코드도 다른 문자 코드의 앞부분(접두어, Prefix)이 되지 않습니다.',
        ],
        takeaway: '허프만 코딩 트리 생성 시 문자 종류가 n개이면 최소 힙에서 2개를 꺼내 1개를 넣는 병합 연산을 정확히 n - 1번 수행합니다.',
      },
      examples: [
        {
          title: '예제 9.2 // 허프만 코드 압축 비트 수 계산',
          problem: '문자 A(빈도 40), B(빈도 30), C(빈도 20), D(빈도 10)에 대해 허프만 코드를 생성할 때, 전체 텍스트(100글자)를 인코딩하는 데 필요한 총 비트 수를 구하시오.',
          solutionSteps: [
            '1단계: D(10) + C(20) = 내부노드(30)',
            '2단계: B(30) + 내부노드(30) = 내부노드(60)',
            '3단계: A(40) + 내부노드(60) = 루트(100)',
            '코드 길이: A(1비트), B(2비트), C(3비트), D(3비트) → 총 비트 수 = 40×1 + 30×2 + 20×3 + 10×3 = 40 + 60 + 60 + 30 = 190비트.',
          ],
          answer: '190비트 (고정 길이 2비트 사용 시 200비트 대비 10비트 절약)',
        },
      ],
      problems: [
        {
          code: 'DS-9.2',
          question: '허프만 트리에서 리프 노드(문자)의 개수가 8개일 때, 생성된 허프만 이진 트리의 전체 노드(내부 노드 + 리프 노드) 개수를 구하시오.',
          solution: '리프 노드가 n개이면 n - 1번의 병합이 일어나므로 내부 노드는 7개 생성됩니다. 따라서 전체 노드 수는 8 + 7 = 15개(2n - 1개)입니다.',
        },
      ],
    },
  ],
};