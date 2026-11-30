import { ChapterPackage } from '@/content/types';
import DsSearchLab from '@/components/simulations/ds/DsSearchLab';
import DsAvlLab from '@/components/simulations/ds/DsAvlLab';
import DsHashLab from '@/components/simulations/ds/DsHashLab';

export const dsCh13: ChapterPackage = {
  id: 'ds_ch13',
  part: 'Part IV',
  partTitle: '그래프 · 정렬 · 탐색 (10~13장)',
  num: 'Ch.13',
  title: '탐색과 해싱 (Search & Hashing)',
  intro: '정렬된 배열에서의 이진 탐색과 보간 탐색, 스스로 균형을 유지하는 AVL 트리의 4가지 회전 구현, 그리고 O(1) 탐색을 지향하는 해싱과 충돌 해결 기법 전체 C 코드를 학습합니다.',
  sections: [
    {
      id: '13.1',
      sectionNum: '13.1',
      title: '순차 탐색 · 이진 탐색 · 보간 탐색',
      lead: '이진 탐색(Binary Search: O(log₂ n))과 키 값의 분포 비례를 이용해 탐색 위치를 예측하는 보간 탐색(Interpolation Search: 평균 O(log₂(log₂ n))) C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '13.1.1',
          title: '이진 탐색(search_binary)과 보간 탐색(interpol_search) C 언어 구현',
          paragraphs: [
            '보간 탐색은 전화번호부에서 "홍길동"을 찾을 때 뒤쪽을 펼치는 것처럼 탐색 키의 상대적 위치 비율을 계산하여 탐색 인덱스 j를 결정합니다. 데이터가 균등하게 분포되어 있으면 O(log₂(log₂ n))으로 매우 빠르지만, 치우친 분포에서는 최악 O(n)이 됩니다.',
          ],
          formula: `// [1] 반복 이진 탐색: O(log₂ n)
int search_binary(int key, int low, int high) {
    int middle;
    while (low <= high) {
        middle = (low + high) / 2;
        if (key == list[middle]) return middle;
        else if (key > list[middle]) low = middle + 1;
        else high = middle - 1;
    }
    return -1;
}

// [2] 보간 탐색: 평균 O(log₂(log₂ n)), 최악 O(n)
int interpol_search(int key, int n) {
    int low = 0, high = n - 1, j;
    while ((list[high] >= key) && (key > list[low])) {
        j = ((float)(key - list[low]) / (list[high] - list[low]) * (high - low)) + low;
        if (key > list[j]) low = j + 1;
        else if (key < list[j]) high = j - 1;
        else low = j;
    }
    if (list[low] == key) return low;
    else return -1;
}`,
        },
      ],
      LabComponent: DsSearchLab,
      labGuide: {
        summary: '정렬된 배열에서 동일한 탐색 키에 대해 이진 탐색의 첫 중앙 위치와 보간 탐색의 비례 예측 위치를 비교합니다.',
        controls: [
          { name: '탐색 키(key) 선택 버튼 (9, 31, 55, 88)', desc: '값의 크기에 따라 보간 탐색 인덱스가 앞쪽 또는 뒤쪽으로 이동하는 모습을 관찰합니다.' },
        ],
        howTo: [
          'key=88을 선택해 이진 탐색은 항상 중앙 [4]부터 시작하지만 보간 탐색은 즉시 [7] 위치로 점프하는 것을 확인하세요.',
        ],
        observation: [
          '보간 탐색 공식에서 분모 (list[high] - list[low])가 0이 되는 0 나누기 오류를 막기 위해 while 조건에 list[high] >= key && key > list[low]를 검사합니다.',
        ],
        takeaway: '이진 탐색은 반드시 데이터가 미리 정렬되어 있어야 하며, 연결 리스트에서는 임의 접근이 불가능하므로 비효율적입니다.',
      },
      examples: [
        {
          title: '예제 13.1 // 이진 탐색 최대 비교 횟수 계산',
          problem: '1,000개의 정렬된 정수 배열에서 이진 탐색(Binary Search)으로 특정 키를 찾을 때 최악의 경우 비교 횟수를 구하시오.',
          solutionSteps: [
            '2⁹ = 512 < 1000 ≤ 1024 = 2¹⁰',
            '최악 비교 횟수 = ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10회',
          ],
          answer: '최대 10회',
        },
      ],
      problems: [
        {
          code: 'DS-13.1',
          question: '보간 탐색(Interpolation Search)이 이진 탐색보다 오히려 성능이 나빠지는(O(n)) 최악의 데이터 분포 형태를 설명하시오.',
          solution: '데이터 값이 지수적으로 증가하는 등(예: 1, 2, 4, 8, ..., 2ⁿ) 한쪽으로 극단적으로 치우친 불균등 분포일 때 탐색 위치가 한 칸씩만 이동하여 O(n)이 됩니다.',
        },
      ],
    },
    {
      id: '13.2',
      sectionNum: '13.2',
      title: '균형 이진 탐색 트리 (AVL 트리 · 2-3-4 트리)',
      lead: '모든 노드의 왼쪽 서브트리 높이와 오른쪽 서브트리 높이의 차이(균형 인수 BF = h_L - h_R)가 -1, 0, +1 이하로 유지되는 AVL 트리의 회전 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '13.2.1',
          title: 'AVL 트리 우회전(rotate_right) · 좌회전(rotate_left) · 삽입(insert) C 코드',
          paragraphs: [
            'AVL 트리에서 불균형(|BF| ≥ 2)이 발생하면 조상 노드 기준으로 LL(우회전), RR(좌회전), LR(자식 좌회전 후 부모 우회전), RL(자식 우회전 후 부모 좌회전) 4가지 회전으로 트리의 높이를 O(log₂ n)으로 복구합니다.',
          ],
          formula: `// 우회전 (LL 불균형 해결)
AVLNode* rotate_right(AVLNode *parent) {
    AVLNode *child = parent->left;
    parent->left = child->right;
    child->right = parent;
    return child;
}

// 좌회전 (RR 불균형 해결)
AVLNode* rotate_left(AVLNode *parent) {
    AVLNode *child = parent->right;
    parent->right = child->left;
    child->left = parent;
    return child;
}

// AVL 삽입 및 균형 복구
AVLNode* insert(AVLNode *node, int key) {
    if (node == NULL) return create_node(key);
    if (key < node->key) node->left = insert(node->left, key);
    else if (key > node->key) node->right = insert(node->right, key);
    else return node;

    int balance = get_balance(node);
    if (balance > 1 && key < node->left->key)          // LL
        return rotate_right(node);
    if (balance < -1 && key > node->right->key)        // RR
        return rotate_left(node);
    if (balance > 1 && key > node->left->key) {        // LR
        node->left = rotate_left(node->left);
        return rotate_right(node);
    }
    if (balance < -1 && key < node->right->key) {      // RL
        node->right = rotate_right(node->right);
        return rotate_left(node);
    }
    return node;
}`,
        },
      ],
      LabComponent: DsAvlLab,
      labGuide: {
        summary: 'LL, RR, LR, RL 4가지 불균형 시나리오를 직접 실행하고 회전 후 모든 노드의 균형 인수(BF)가 -1, 0, +1 이내로 복구되는 과정을 확인합니다.',
        controls: [
          { name: 'LL / RR / LR / RL 프리셋 및 키 삽입', desc: '단일 회전과 이중 회전의 서브트리 구조 변화를 시각화합니다.' },
        ],
        howTo: [
          'LR(30→10→20)과 RL(10→30→20) 버튼을 눌러 손자 노드(20)가 최종 루트로 올라오는 이중 회전 결과를 확인하세요.',
        ],
        observation: [
          '2-3-4 트리는 하나의 노드가 최대 3개의 키와 4개의 자식을 가질 수 있으며 모든 단말 노드가 동일한 레벨에 위치하는 완전 균형 다원 탐색 트리입니다.',
        ],
        takeaway: '높이가 h인 AVL 트리가 가질 수 있는 최소 노드 수 점화식은 N(h) = N(h-1) + N(h-2) + 1 (N(0)=0, N(1)=1)입니다.',
      },
      examples: [
        {
          title: '예제 13.2 // 높이 h인 AVL 트리의 최소 노드 수 계산',
          problem: '높이가 4인 AVL 트리가 가질 수 있는 최소 노드 개수를 구하시오. (단, 노드 1개 트리의 높이는 1)',
          solutionSteps: [
            'N(1) = 1, N(2) = 2',
            'N(3) = N(2) + N(1) + 1 = 2 + 1 + 1 = 4',
            'N(4) = N(3) + N(2) + 1 = 4 + 2 + 1 = 7',
          ],
          answer: '7개',
        },
      ],
      problems: [
        {
          code: 'DS-13.2',
          question: '2-3-4 트리에서 삽입 도중 키가 이미 3개 가득 찬 4-노드를 만났을 때 수행하는 분할(Split) 연산의 핵심 동작을 설명하시오.',
          solution: '3개의 키 중 가운데 키(중간값)를 부모 노드로 승격(올림)시키고, 나머지 왼쪽 키와 오른쪽 키를 각각 독립된 2개의 2-노드로 분할합니다.',
        },
      ],
    },
    {
      id: '13.3',
      sectionNum: '13.3',
      title: '해싱(Hashing)과 충돌 해결 (선형·이차·이중해싱·체이닝)',
      lead: '탐색 키에 해시 함수 h(k)를 적용해 버킷 주소를 직접 계산하는 해싱과 충돌(Collision) 및 오버플로(Overflow)를 해결하는 개방 주소법·체이닝 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '13.3.1',
          title: '개방 주소법(선형·이차·이중 해싱)과 체이닝(Chaining) C 언어 구현',
          paragraphs: [
            '선형 조사법(Linear Probing)은 충돌 발생 시 바로 다음 버킷을 순차 조사하므로 1차 군집화(Primary Clustering)가 발생합니다. 이를 완화하기 위해 조사 보폭을 i²로 늘리는 이차 조사법(Quadratic Probing)이나 두 번째 해시 함수 h₂(k) = C - (k mod C)를 더하는 이중 해싱(Double Hashing)을 사용합니다.',
          ],
          formula: `// [1] 선형 조사법 (Linear Probing) 삽입 C 코드
void hash_lp_add(element item, element ht[]) {
    int i, hash_value;
    hash_value = i = hash_function(item.key);
    while (!empty(ht[i])) {
        if (equal(item, ht[i])) { fprintf(stderr, "탐색키 중복\\n"); exit(1); }
        i = (i + 1) % TABLE_SIZE;
        if (i == hash_value) { fprintf(stderr, "테이블 가득 참\\n"); exit(1); }
    }
    ht[i] = item;
}

// [2] 체이닝 (Chaining) 삽입 C 코드
struct list {
    element item;
    struct list *link;
};
struct list *hash_table[TABLE_SIZE];

void hash_chain_add(element item, struct list *ht[]) {
    int hash_value = hash_function(item.key);
    struct list *ptr = (struct list *)malloc(sizeof(struct list));
    ptr->item = item;
    ptr->link = ht[hash_value];     // 버킷 연결 리스트 맨 앞에 O(1) 삽입
    ht[hash_value] = ptr;
}`,
        },
      ],
      LabComponent: DsHashLab,
      labGuide: {
        summary: '테이블 크기 M=7인 해시 테이블에서 동일한 키 집합(8, 1, 9, 6, 13)을 선형 조사, 이차 조사, 이중 해싱, 체이닝 방식으로 각각 삽입하며 충돌 해결 차이를 비교합니다.',
        controls: [
          { name: '선형 / 이차 / 이중 해싱 / 체이닝 탭 & hash_add', desc: '충돌 시 조사 위치 변화와 연결 리스트 버킷 구조를 실시간 비교합니다.' },
        ],
        howTo: [
          '8 % 7 = 1, 1 % 7 = 1, 15 % 7 = 1 로 동일 버킷 충돌이 발생할 때 선형 조사(1→2→3)와 이차 조사(1→2→5)의 저장 인덱스 차이를 비교하세요.',
        ],
        observation: [
          '개방 주소법에서는 중간에 원소를 삭제할 때 단순히 NULL로 비우면 뒤쪽 충돌 원소 탐색이 끊어지므로 반드시 삭제 표시(Deleted 마커)를 남겨야 합니다.',
        ],
        takeaway: '제산 함수 h(k) = k mod M 에서 테이블 크기 M은 특정 패턴 편향을 막기 위해 반드시 2의 거듭제곱과 거리가 먼 소수(Prime Number)를 선택합니다.',
      },
      examples: [
        {
          title: '예제 13.3 // 선형 조사법 적재율(Load Factor α) 계산',
          problem: '버킷 수가 13이고 각 버킷당 슬롯이 1개인 해시 테이블에 10개의 키가 저장되어 있을 때 적재율 α를 구하시오.',
          solutionSteps: [
            '적재율 α = (저장된 항목 수 n) / (해시 테이블 전체 슬롯 수 M)',
            'α = 10 / 13 ≈ 0.77',
          ],
          answer: '10 / 13 (약 0.77)',
        },
      ],
      problems: [
        {
          code: 'DS-13.3',
          question: '개방 주소법(Open Addressing)의 선형 조사법에서 중간 버킷의 원소를 삭제할 때 버킷 상태를 단순히 EMPTY(공백)로 초기화하면 발생하는 문제점을 설명하시오.',
          solution: '과거 충돌로 인해 그 다음 버킷에 저장된 키를 탐색할 때, 중간의 EMPTY 버킷을 만나면 해당 키가 테이블에 없는 것으로 잘못 판단하여 탐색이 조기 종료되는 문제가 발생합니다.',
        },
      ],
    },
  ],
};