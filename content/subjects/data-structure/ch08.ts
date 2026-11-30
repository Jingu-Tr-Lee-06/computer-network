import { ChapterPackage } from '@/content/types';
import DsBinaryTraversalLab from '@/components/simulations/ds/DsBinaryTraversalLab';
import DsThreadedTreeLab from '@/components/simulations/ds/DsThreadedTreeLab';
import DsBstLab from '@/components/simulations/ds/DsBstLab';

export const dsCh08: ChapterPackage = {
  id: 'ds_ch8',
  part: 'Part III',
  partTitle: '트리와 우선순위 큐 (8~9장)',
  num: 'Ch.08',
  title: '트리 (Tree)',
  intro: '계층적 비선형 자료구조인 이진 트리의 성질, 4가지 순회(전위·중위·후위·레벨), 반복적 중위 순회와 수식 트리·디렉토리 용량 계산, 스레드 이진 트리, 그리고 이진 탐색 트리(BST)의 전체 C 코드를 학습합니다.',
  sections: [
    {
      id: '8.1',
      sectionNum: '8.1',
      title: '트리의 개념과 이진 트리 순회 (전위 · 중위 · 후위 · 레벨)',
      lead: '이진 트리의 노드/높이/간선 수 공식과 순회 함수(preorder, inorder, postorder, level_order), 비순환 중위 순회(inorder_iter), 수식 트리 및 디렉토리 용량 계산 전체 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '8.1.1',
          title: '이진 트리 성질 및 4가지 순회 C 언어 전체 구현',
          paragraphs: [
            '높이가 h인 이진 트리는 최소 h개, 최대 2ʰ - 1개의 노드를 가집니다. 또한 모든 공집합이 아닌 이진 트리에서 단말 노드(차수 0)의 개수를 n₀, 차수가 2인 노드의 개수를 n₂라 하면 항상 n₀ = n₂ + 1 관계가 성립합니다. 레벨 순회에서는 노드 포인터(TreeNode *)를 원소로 가지는 큐를 사용합니다.',
          ],
          formula: `typedef struct TreeNode {
    int data;
    struct TreeNode *left, *right;
} TreeNode;

// [1] 전위 순회 (V -> L -> R)
void preorder(TreeNode *root) {
    if (root != NULL) {
        printf("[%d] ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

// [2] 중위 순회 (L -> V -> R)
void inorder(TreeNode *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("[%d] ", root->data);
        inorder(root->right);
    }
}

// [3] 후위 순회 (L -> R -> V)
void postorder(TreeNode *root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("[%d] ", root->data);
    }
}

// [4] 레벨 순회 (TreeNode* 원소 큐 이용)
void level_order(TreeNode *ptr) {
    QueueType q;
    init_queue(&q);
    if (ptr == NULL) return;
    enqueue(&q, ptr);
    while (!is_empty(&q)) {
        ptr = dequeue(&q);
        printf("[%d] ", ptr->data);
        if (ptr->left) enqueue(&q, ptr->left);
        if (ptr->right) enqueue(&q, ptr->right);
    }
}`,
        },
        {
          subNum: '8.1.2',
          title: '수식 트리 계산(evaluate) 및 노드 수·높이 계산 C 코드',
          paragraphs: [
            '수식 트리(Expression Tree)는 피연산자를 단말 노드에, 연산자를 비단말 노드에 저장하며 후위 순회(왼쪽 서브트리 계산 → 오른쪽 서브트리 계산 → 루트 연산자 적용)로 전체 수식을 계산합니다.',
          ],
          formula: `int evaluate(TreeNode *root) {
    if (root == NULL) return 0;
    if (root->left == NULL && root->right == NULL)
        return root->data;            // 단말 노드이면 피연산자 반환
    else {
        int op1 = evaluate(root->left);
        int op2 = evaluate(root->right);
        switch (root->data) {
            case '+': return op1 + op2;
            case '-': return op1 - op2;
            case '*': return op1 * op2;
            case '/': return op1 / op2;
        }
    }
    return 0;
}

int get_node_count(TreeNode *node) {
    if (node == NULL) return 0;
    return 1 + get_node_count(node->left) + get_node_count(node->right);
}

int get_height(TreeNode *node) {
    if (node == NULL) return 0;
    int h_left = get_height(node->left);
    int h_right = get_height(node->right);
    return 1 + (h_left > h_right ? h_left : h_right);
}`,
        },
        {
          subNum: '8.1.3',
          title: '스택을 이용한 반복적 중위 순회(inorder_iter) & 디렉토리 용량 계산 C 코드',
          paragraphs: [
            '순환 호출 대신 명시적 스택(TreeNode *stack[])을 사용하면 왼쪽 자식 방향으로 끝까지 Push한 뒤 Pop하여 방문하고 오른쪽 자식으로 이동하는 방식으로 비순환 중위 순회를 구현할 수 있습니다. 또한 후위 순회를 응용하면 하위 디렉토리 용량을 합산하는 calc_dir_size()를 간결하게 작성할 수 있습니다.',
          ],
          formula: `// [1] 스택을 이용한 비순환(반복) 중위 순회
#define SIZE 100
int top = -1;
TreeNode *stack[SIZE];

void push_node(TreeNode *p) { if (top < SIZE - 1) stack[++top] = p; }
TreeNode* pop_node(void)    { return (top >= 0) ? stack[top--] : NULL; }

void inorder_iter(TreeNode *root) {
    while (1) {
        for (; root != NULL; root = root->left)
            push_node(root);
        root = pop_node();
        if (!root) break;
        printf("[%d] ", root->data);
        root = root->right;
    }
}

// [2] 후위 순회 응용: 디렉토리 총 용량 계산
int calc_dir_size(TreeNode *root) {
    if (root == NULL) return 0;
    int left_size = calc_dir_size(root->left);
    int right_size = calc_dir_size(root->right);
    return (root->data + left_size + right_size);
}`,
        },
      ],
      LabComponent: DsBinaryTraversalLab,
      labGuide: {
        summary: '수식 트리 (3*2) + (8/4)에 대해 전위·중위·후위·레벨 순회 방문 순서를 단계별로 비교합니다.',
        controls: [
          { name: '전위 / 중위 / 후위 / 레벨 순회 버튼', desc: '순회 방식을 전환하고 상단 RUN 또는 STEP으로 노드 방문 순서를 재생합니다.' },
        ],
        howTo: [
          '후위(LRV) 순회를 선택해 피연산자가 먼저 방문되고 연산자가 나중에 방문되어 수식 계산이 수행되는 순서를 확인하세요.',
        ],
        observation: [
          '전위 순회는 전위 표기식(+ * 3 2 / 8 4), 후위 순회는 후위 표기식(3 2 * 8 4 / +)을 그대로 생성합니다.',
        ],
        takeaway: '순회 결과로부터 유일한 이진 트리를 복원하려면 반드시 중위(Inorder) 순회 결과와 전위 또는 후위 순회 결과가 함께 주어져야 합니다.',
      },
      examples: [
        {
          title: '예제 8.1 // 이진 트리 단말 노드 수(n₀)와 차수 2 노드 수(n₂) 관계',
          problem: '전체 노드 수가 15개이고 차수가 1인 노드가 4개인 이진 트리에서 단말 노드(리프 노드)의 개수를 구하시오.',
          solutionSteps: [
            '전체 노드 수 n = n₀ + n₁ + n₂ = 15 이고, n₁ = 4 이므로 n₀ + n₂ = 11.',
            '이진 트리 핵심 공식 n₀ = n₂ + 1 을 대입하면 (n₂ + 1) + n₂ = 11 ⇒ 2n₂ = 10 ⇒ n₂ = 5.',
            '따라서 단말 노드 수 n₀ = 5 + 1 = 6개.',
          ],
          answer: '6개',
        },
      ],
      problems: [
        {
          code: 'DS-8.1',
          question: '어떤 이진 트리의 전위 순회 결과가 A B D E C F 이고, 중위 순회 결과가 D B E A F C 일 때, 이 트리의 후위 순회 결과를 구하시오.',
          solution: '전위 순회 첫 원소 A가 루트이므로 중위 순회에서 A 왼쪽(D B E)이 왼쪽 서브트리, 오른쪽(F C)이 오른쪽 서브트리입니다. 이를 재귀적으로 복원하면 후위 순회는 D E B F C A 입니다.',
        },
      ],
    },
    {
      id: '8.2',
      sectionNum: '8.2',
      title: '스레드 이진 트리 (Threaded Binary Tree)',
      lead: 'N개 노드를 가진 이진 트리의 N+1개 NULL 링크 중 오른쪽 NULL 링크에 중위 후속자(Inorder Successor) 주소를 저장해 순환 없이 중위 순회를 수행하는 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '8.2.1',
          title: '스레드 이진 트리 구조체와 중위 순회(thread_inorder) C 코드',
          paragraphs: [
            '스레드 이진 트리는 right 포인터가 자식 노드를 가리키는지 중위 후속자(스레드)를 가리키는지 구별하기 위해 int is_thread 플래그 필드를 추가합니다.',
          ],
          formula: `typedef struct ThreadNode {
    int data;
    struct ThreadNode *left, *right;
    int is_thread;          // right가 스레드(중위 후속자)이면 TRUE(1)
} ThreadNode;

ThreadNode* find_successor(ThreadNode *p) {
    ThreadNode *q = p->right;
    // 오른쪽 포인터가 NULL이거나 스레드이면 바로 오른쪽 포인터 반환
    if (q == NULL || p->is_thread == TRUE)
        return q;
    // 오른쪽 자식이면 오른쪽 서브트리의 가장 왼쪽 노드로 이동
    while (q->left != NULL)
        q = q->left;
    return q;
}

void thread_inorder(ThreadNode *t) {
    ThreadNode *q = t;
    while (q->left != NULL) q = q->left;   // 가장 왼쪽 노드로 이동
    do {
        printf("%c -> ", q->data);
        q = find_successor(q);             // 중위 후속자 호출
    } while (q != NULL);
}`,
        },
      ],
      LabComponent: DsThreadedTreeLab,
      labGuide: {
        summary: '스레드 이진 트리에서 find_successor 함수가 is_thread 플래그에 따라 다음 방문 노드를 찾는 과정을 확인합니다.',
        controls: [
          { name: '노드 A ~ E 버튼', desc: '각 노드에서 is_thread 값에 따른 중위 후속자 이동 경로를 확인합니다.' },
        ],
        howTo: [
          '노드 B(is_thread=FALSE)와 노드 C(is_thread=TRUE)의 다음 노드 탐색 분기 차이를 비교하세요.',
        ],
        observation: [
          '시스템 스택이나 별도 스택 자료구조를 전혀 사용하지 않고 반복문만으로 O(N) 중위 순회가 가능합니다.',
        ],
        takeaway: '노드 N개인 이진 트리의 전체 링크 필드 2N개 중 실제 자식 포인터는 N-1개이며 나머지 N+1개가 NULL 링크입니다.',
      },
      examples: [
        {
          title: '예제 8.2 // 이진 트리의 NULL 링크 개수 계산',
          problem: '노드가 20개인 이진 트리를 연결 리스트로 표현할 때 전체 링크 필드 중 NULL 포인터의 개수를 구하시오.',
          solutionSteps: [
            '전체 링크 필드 수 = 2 × 20 = 40개.',
            '루트를 제외한 19개 노드가 각각 1개의 부모 링크로 연결되므로 사용 중인 링크 = 19개.',
            'NULL 링크 수 = 40 - 19 = 21개 (항상 N + 1개).',
          ],
          answer: '21개',
        },
      ],
      problems: [
        {
          code: 'DS-8.2',
          question: '스레드 이진 트리에서 p->is_thread == FALSE 이고 p->right != NULL 일 때, p의 중위 후속자(Inorder Successor)가 위치하는 노드를 설명하시오.',
          solution: 'p의 오른쪽 자식(p->right)을 루트로 하는 오른쪽 서브트리에서 가장 왼쪽(left == NULL)에 위치한 노드입니다.',
        },
      ],
    },
    {
      id: '8.3',
      sectionNum: '8.3',
      title: '이진 탐색 트리 (Binary Search Tree)',
      lead: '모든 노드의 왼쪽 서브트리 키 < 루트 키 < 오른쪽 서브트리 키 조건을 만족하는 BST의 탐색(search), 삽입(insert_node), 삭제(delete_node) 전체 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '8.3.1',
          title: 'BST 탐색 · 삽입 · 차수별 삭제(delete_node) C 언어 전체 구현',
          paragraphs: [
            '이진 탐색 트리의 삭제는 ① 단말 노드 삭제, ② 자식이 하나인 노드 삭제, ③ 자식이 두 개인 노드 삭제의 3가지 경우로 나뉘며, ③번의 경우 오른쪽 서브트리에서 가장 작은 키(min_value_node) 또는 왼쪽 서브트리에서 가장 큰 키로 대체합니다.',
          ],
          formula: `// [1] 순환 탐색: 평균 O(log n), 최악 O(n)
TreeNode* search(TreeNode *node, int key) {
    if (node == NULL) return NULL;
    if (key == node->key) return node;
    else if (key < node->key) return search(node->left, key);
    else return search(node->right, key);
}

// [2] 노드 삽입
TreeNode* insert_node(TreeNode *node, int key) {
    if (node == NULL) return new_node(key);
    if (key < node->key)
        node->left = insert_node(node->left, key);
    else if (key > node->key)
        node->right = insert_node(node->right, key);
    return node;
}

TreeNode* min_value_node(TreeNode *node) {
    TreeNode *current = node;
    while (current->left != NULL)
        current = current->left;
    return current;
}

// [3] 노드 삭제 (3가지 케이스 처리)
TreeNode* delete_node(TreeNode *root, int key) {
    if (root == NULL) return root;
    if (key < root->key)
        root->left = delete_node(root->left, key);
    else if (key > root->key)
        root->right = delete_node(root->right, key);
    else {
        // Case 1 & 2: 단말 노드 또는 자식이 1개인 경우
        if (root->left == NULL) {
            TreeNode *temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            TreeNode *temp = root->left;
            free(root);
            return temp;
        }
        // Case 3: 자식이 2개인 경우 -> 오른쪽 서브트리 최소값(중위 후계자)으로 대체
        TreeNode *temp = min_value_node(root->right);
        root->key = temp->key;
        root->right = delete_node(root->right, temp->key);
    }
    return root;
}`,
        },
      ],
      LabComponent: DsBstLab,
      labGuide: {
        summary: '이진 탐색 트리에 새로운 키를 삽입하거나 자식 2개를 가진 노드(18)를 삭제하여 중위 후계자(22)로 대체되는 과정을 실습합니다.',
        controls: [
          { name: 'insert_node / delete_node(18)', desc: 'BST 삽입과 차수 2 노드 삭제의 후계자 승격 과정을 확인합니다.' },
        ],
        howTo: [
          'delete_node(18) 버튼을 눌러 노드 18의 오른쪽 서브트리(26, 22, 30) 중 최소값 22가 18 자리를 대체하는 과정을 확인하세요.',
        ],
        observation: [
          '어떤 삽입·삭제 연산을 수행하더라도 중위 순회(Inorder) 결과는 항상 오름차순으로 유지됩니다.',
        ],
        takeaway: 'BST에 정렬된 순서(10, 20, 30, 40...)로 데이터를 삽입하면 한쪽으로 치우친 편향 트리가 되어 탐색 복잡도가 O(n)으로 저하됩니다.',
      },
      examples: [
        {
          title: '예제 8.3 // BST 차수 2 노드 삭제 시 대체 후보 2가지',
          problem: '이진 탐색 트리에서 자식 노드를 2개 가진 루트 노드 50을 삭제할 때, 50의 자리를 대신할 수 있는 두 후보 노드의 위치 정의를 쓰시오.',
          solutionSteps: [
            '후보 1 (중위 선행자): 50의 왼쪽 서브트리에서 가장 큰 키를 가진 노드 (가장 오른쪽 노드).',
            '후보 2 (중위 후계자): 50의 오른쪽 서브트리에서 가장 작은 키를 가진 노드 (가장 왼쪽 노드).',
          ],
          answer: '왼쪽 서브트리의 최댓값 노드 또는 오른쪽 서브트리의 최솟값 노드',
        },
      ],
      problems: [
        {
          code: 'DS-8.3',
          question: '공백 이진 탐색 트리에 키 40, 20, 60, 10, 30, 50, 70을 순서대로 삽입할 때 생성되는 트리의 높이를 구하시오. (단, 루트 노드 1개만 있는 트리의 높이는 1)',
          solution: '루트 40, 레벨 2에 20과 60, 레벨 3에 10, 30, 50, 70이 배치되는 포화 이진 트리가 되므로 높이는 3입니다.',
        },
      ],
    },
  ],
};