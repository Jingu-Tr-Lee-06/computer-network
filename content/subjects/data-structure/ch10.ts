import { ChapterPackage } from '@/content/types';
import DsGraphReprLab from '@/components/simulations/ds/DsGraphReprLab';
import DsGraphTraversalLab from '@/components/simulations/ds/DsGraphTraversalLab';

export const dsCh10: ChapterPackage = {
  id: 'ds_ch10',
  part: 'Part IV',
  partTitle: '그래프 · 정렬 · 탐색 (10~13장)',
  num: 'Ch.10',
  title: '그래프 I (표현과 탐색)',
  intro: '정점(Vertex)과 간선(Edge)으로 구성된 그래프의 두 가지 대표 표현법(인접 행렬, 인접 리스트)과 깊이 우선 탐색(DFS), 너비 우선 탐색(BFS)의 전체 C 언어 구현을 학습합니다.',
  sections: [
    {
      id: '10.1',
      sectionNum: '10.1',
      title: '그래프의 용어와 표현 (인접 행렬 · 인접 리스트)',
      lead: '정점 수 n, 간선 수 e인 그래프에서 인접 행렬(O(n²))과 인접 리스트(O(n+e))의 공간·시간 복잡도 차이와 C 언어 구현 코드를 분석합니다.',
      subsections: [
        {
          subNum: '10.1.1',
          title: '인접 행렬(GraphType)과 인접 리스트(GraphNode) C 언어 전체 구현',
          paragraphs: [
            '무방향 그래프의 인접 행렬은 주대각선을 기준으로 대칭이며, 정점 i의 차수(Degree)는 i번째 행의 값을 모두 더한 값과 같습니다. 간선 수가 적은 희소 그래프(Sparse Graph)에는 인접 리스트가 훨씬 유리합니다.',
          ],
          table: {
            headers: ['비교 항목', '인접 행렬 (Adjacency Matrix)', '인접 리스트 (Adjacency List)'],
            rows: [
              ['필요 메모리 공간', 'O(n²) (간선 수와 무관)', 'O(n + e) (무방향은 2e개 노드)'],
              ['간선 (u, v) 존재 여부 확인', 'O(1) (adj_mat[u][v] 즉시 조회)', 'O(degree(u)) (연결 리스트 순차 탐색)'],
              ['정점 u의 모든 인접 정점 탐색', 'O(n) (행 전체 스캔 필요)', 'O(degree(u)) (연결된 간선만 방문)'],
              ['전체 그래프 탐색(DFS/BFS) 시간', 'O(n²)', 'O(n + e)'],
            ],
          },
          formula: `// [1] 인접 행렬 기반 그래프 C 구현
#define MAX_VERTICES 50
typedef struct GraphType {
    int n;                                  // 정점의 개수
    int adj_mat[MAX_VERTICES][MAX_VERTICES];
} GraphType;

void insert_edge(GraphType *g, int start, int end) {
    g->adj_mat[start][end] = 1;
    g->adj_mat[end][start] = 1;             // 무방향 그래프 대칭 설정
}

// [2] 인접 리스트 기반 그래프 C 구현
typedef struct GraphNode {
    int vertex;
    struct GraphNode *link;
} GraphNode;

typedef struct GraphListType {
    int n;
    GraphNode *adj_list[MAX_VERTICES];
} GraphListType;

void insert_edge_list(GraphListType *g, int u, int v) {
    GraphNode *node = (GraphNode *)malloc(sizeof(GraphNode));
    node->vertex = v;
    node->link = g->adj_list[u];            // 맨 앞에 O(1) 삽입
    g->adj_list[u] = node;
}`,
        },
      ],
      LabComponent: DsGraphReprLab,
      labGuide: {
        summary: '무방향/방향 그래프 전환과 인접 행렬 셀 클릭을 통해 인접 행렬과 인접 리스트의 구조적 대응 관계를 실시간 비교합니다.',
        controls: [
          { name: '무방향 / 방향 그래프 전환 & 행렬 셀 클릭', desc: '간선 추가·삭제 시 두 자료구조가 동시에 갱신됩니다.' },
        ],
        howTo: [
          '무방향 그래프에서 (0, 1) 셀을 클릭하면 대칭 위치인 (1, 0) 셀도 함께 토글되고, 인접 리스트 [0]과 [1] 양쪽에 노드가 추가되는 것을 확인하세요.',
        ],
        observation: [
          '무방향 그래프에서 인접 리스트의 총 연결 노드 개수는 항상 간선 개수 e의 정확히 2배(2e)가 됩니다.',
        ],
        takeaway: '정점 수에 비해 간선이 적은 희소 그래프는 O(n+e) 공간과 시간을 갖는 인접 리스트로 구현해야 효율적입니다.',
      },
      examples: [
        {
          title: '예제 10.1 // 무방향 그래프와 방향 그래프의 최대 간선 수',
          problem: '정점이 n개인 단순 그래프(자기 루프와 다중 간선이 없는 그래프)에서 가질 수 있는 최대 간선 수를 무방향 그래프와 방향 그래프 각각 구하시오.',
          solutionSteps: [
            '무방향 그래프: n개 정점 중 2개를 고르는 조합 ₙC₂ = n(n - 1) / 2 개.',
            '방향 그래프: 순서가 있으므로 n(n - 1) 개.',
          ],
          answer: '무방향: n(n-1)/2, 방향: n(n-1)',
        },
      ],
      problems: [
        {
          code: 'DS-10.1',
          question: '정점이 10개, 간선이 15개인 무방향 그래프를 인접 리스트로 표현할 때, 생성되는 연결 리스트 노드(GraphNode)의 총 개수를 구하시오.',
          solution: '무방향 그래프의 각 간선 (u, v)는 u의 리스트와 v의 리스트 양쪽에 각각 1개씩 노드를 생성하므로 총 2 × 15 = 30개입니다.',
        },
      ],
    },
    {
      id: '10.2',
      sectionNum: '10.2',
      title: '그래프의 탐색: 깊이 우선 탐색(DFS)과 너비 우선 탐색(BFS)',
      lead: '순환 호출(또는 명시적 스택)을 사용하는 DFS와 큐(Queue)를 사용하는 BFS의 전체 C 언어 구현 코드를 비교합니다.',
      subsections: [
        {
          subNum: '10.2.1',
          title: 'DFS(인접 행렬 & 인접 리스트) 및 BFS(큐 기반) C 언어 전체 구현',
          paragraphs: [
            'BFS에서는 동일한 정점이 큐에 중복 삽입되는 것을 막기 위해 큐에 enqueue()하는 시점에 즉시 visited[w] = TRUE로 방문 표시를 해야 합니다.',
          ],
          formula: `int visited[MAX_VERTICES];

// [1] DFS - 인접 행렬 버전: O(n²)
void dfs_mat(GraphType *g, int v) {
    visited[v] = TRUE;
    printf("정점 %d -> ", v);
    for (int w = 0; w < g->n; w++) {
        if (g->adj_mat[v][w] && !visited[w])
            dfs_mat(g, w);
    }
}

// [2] DFS - 인접 리스트 버전: O(n + e)
void dfs_list(GraphListType *g, int v) {
    GraphNode *w;
    visited[v] = TRUE;
    printf("정점 %d -> ", v);
    for (w = g->adj_list[v]; w != NULL; w = w->link) {
        if (!visited[w->vertex])
            dfs_list(g, w->vertex);
    }
}

// [3] BFS - 인접 행렬 + 큐 버전: O(n²)
void bfs_mat(GraphType *g, int v) {
    QueueType q;
    init_queue(&q);
    visited[v] = TRUE;
    printf("%d 방문 -> ", v);
    enqueue(&q, v);

    while (!is_empty(&q)) {
        v = dequeue(&q);
        for (int w = 0; w < g->n; w++) {
            if (g->adj_mat[v][w] && !visited[w]) {
                visited[w] = TRUE;       // 큐 삽입 시점에 방문 체크!
                printf("%d 방문 -> ", w);
                enqueue(&q, w);
            }
        }
    }
}`,
        },
      ],
      LabComponent: DsGraphTraversalLab,
      labGuide: {
        summary: '동일한 그래프(정점 0~5)에 대해 DFS(스택)와 BFS(큐)의 정점 방문 순서 차이를 애니메이션으로 비교합니다.',
        controls: [
          { name: 'DFS / BFS 모드 전환 & 상단 RUN/STEP', desc: '탐색 방식을 전환하고 한 단계씩 방문 순서를 추적합니다.' },
        ],
        howTo: [
          'DFS를 실행하면 0→1→2→3→5→4 순으로 한 경로 끝까지 파고들고, BFS를 실행하면 0→1→2→4→3→5 순으로 거리 레벨 순으로 방문함을 확인하세요.',
        ],
        observation: [
          '간선 가중치가 모두 1(무가중치 그래프)일 때 시작 정점으로부터의 최단 경로(최소 간선 수)는 항상 BFS가 보장합니다.',
        ],
        takeaway: 'DFS는 스택(순환 호출)을, BFS는 큐(Queue)를 사용하며 시간복잡도는 인접 행렬 O(n²), 인접 리스트 O(n+e)로 동일합니다.',
      },
      examples: [
        {
          title: '예제 10.2 // 연결 성분(Connected Component) 개수 판별',
          problem: '비연결 그래프에서 연결 성분의 개수를 구하는 find_connected_component(GraphType *g) 알고리즘의 핵심 루프 구조를 설명하시오.',
          solutionSteps: [
            '모든 정점 i = 0 .. g->n - 1 에 대해 visited[i] == FALSE 일 때마다 count++ 하고 dfs_mat(g, i) (또는 bfs_mat)를 호출한다.',
            '한 번의 DFS/BFS 호출이 종료될 때마다 하나의 연결 성분에 속한 모든 정점이 방문 처리된다.',
          ],
          answer: '전체 정점 순회 중 DFS/BFS가 새로 시작된 횟수(count)가 곧 연결 성분의 개수이다.',
        },
      ],
      problems: [
        {
          code: 'DS-10.2',
          question: '무방향 연결 그래프의 정점 개수가 n개일 때, DFS 또는 BFS 탐색 과정에서 간선을 따라 이동하여 생성되는 신장 트리(Spanning Tree)의 간선 개수를 쓰시오.',
          solution: 'n - 1개입니다.',
        },
      ],
    },
  ],
};