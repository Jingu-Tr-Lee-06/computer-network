import { ChapterPackage } from '@/content/types';
import DsMstLab from '@/components/simulations/ds/DsMstLab';
import DsDijkstraLab from '@/components/simulations/ds/DsDijkstraLab';

export const dsCh11: ChapterPackage = {
  id: 'ds_ch11',
  part: 'Part IV',
  partTitle: '그래프 · 정렬 · 탐색 (10~13장)',
  num: 'Ch.11',
  title: '그래프 II (MST · 최단 경로 · 위상 정렬)',
  intro: '가중치 그래프에서 모든 정점을 최소 비용으로 연결하는 Kruskal 및 Prim 알고리즘(MST), 최단 경로를 구하는 Dijkstra와 Floyd(경유지 복원 포함) 알고리즘, 그리고 DAG의 위상 정렬 전체 C 코드를 학습합니다.',
  sections: [
    {
      id: '11.1',
      sectionNum: '11.1',
      title: '신장 트리와 최소 비용 신장 트리 (Kruskal · Prim)',
      lead: 'Union-Find 자료구조를 이용해 간선을 가중치 오름차순으로 선택하는 Kruskal(O(e log e))과 정점 집합을 확장하는 Prim(O(n²)) 전체 C 코드를 분석합니다.',
      subsections: [
        {
          subNum: '11.1.1',
          title: 'Union-Find 집합 연산 및 Kruskal 알고리즘 C 언어 전체 구현',
          paragraphs: [
            'Kruskal 알고리즘은 모든 간선을 가중치 오름차순으로 정렬한 뒤, 가장 가벼운 간선부터 사이클을 형성하지 않는 경우(set_find(u) != set_find(v))에만 선택하여 총 n - 1개의 간선이 모이면 종료합니다.',
          ],
          formula: `int parent[MAX_VERTICES];

void set_init(int n) {
    for (int i = 0; i < n; i++) parent[i] = -1;
}

int set_find(int curr) {
    if (parent[curr] == -1) return curr;
    while (parent[curr] != -1) curr = parent[curr];
    return curr;
}

void set_union(int a, int b) {
    int root1 = set_find(a);
    int root2 = set_find(b);
    if (root1 != root2) parent[root1] = root2;
}

void kruskal(GraphType *g) {
    int edge_accepted = 0;
    int uset, vset;
    struct Edge e;

    set_init(g->n);
    qsort(g->edges, g->n_edges, sizeof(struct Edge), compare);

    int i = 0;
    while (edge_accepted < (g->n - 1)) {
        e = g->edges[i++];
        uset = set_find(e.start);
        vset = set_find(e.end);
        if (uset != vset) {                 // 서로 다른 집합이면 사이클 없음!
            printf("간선 (%d, %d) %d 선택\\n", e.start, e.end, e.weight);
            edge_accepted++;
            set_union(uset, vset);
        }
    }
}`,
        },
        {
          subNum: '11.1.2',
          title: 'Prim 알고리즘 C 언어 전체 구현 (O(n²))',
          paragraphs: [
            'Prim 알고리즘은 시작 정점 s에서 출발하여 현재 트리 집합에 인접한 정점 중 간선 가중치(distance[v])가 가장 작은 정점을 하나씩 추가하며 인접 정점들의 distance[]를 갱신합니다.',
          ],
          formula: `int selected[MAX_VERTICES];
int distance[MAX_VERTICES];

int get_min_vertex(int n) {
    int v, i;
    for (i = 0; i < n; i++)
        if (!selected[i]) { v = i; break; }
    for (i = 0; i < n; i++)
        if (!selected[i] && (distance[i] < distance[v])) v = i;
    return v;
}

void prim(GraphType *g, int s) {
    for (int u = 0; u < g->n; u++) distance[u] = INF;
    distance[s] = 0;

    for (int i = 0; i < g->n; i++) {
        int u = get_min_vertex(g->n);
        selected[u] = TRUE;
        if (distance[u] == INF) return;
        printf("정점 %d 추가\\n", u);
        for (int v = 0; v < g->n; v++) {
            if (g->weight[u][v] != INF && !selected[v]) {
                if (g->weight[u][v] < distance[v])
                    distance[v] = g->weight[u][v];
            }
        }
    }
}`,
        },
      ],
      LabComponent: DsMstLab,
      labGuide: {
        summary: '정렬된 간선 목록에서 Kruskal 알고리즘이 Union-Find로 사이클 발생 여부를 판별하며 최소 신장 트리를 구축하는 과정을 추적합니다.',
        controls: [
          { name: '다음 간선 검사 / 이전 간선 버튼', desc: '간선 가중치 오름차순으로 채택(Union)과 기각(사이클) 판정을 진행합니다.' },
        ],
        howTo: [
          '간선을 5번째까지 진행한 뒤 6번째 간선 (3, 4)는 채택되지만, 이미 연결된 정점 간 간선은 사이클 판정으로 기각되는 과정을 확인하세요.',
        ],
        observation: [
          'Kruskal은 간선 정렬에 지배되므로 O(e log₂ e) 시간이 걸려 희소 그래프에 유리하고, Prim은 O(n²)이므로 밀집 그래프에 유리합니다.',
        ],
        takeaway: '최소 신장 트리(MST)는 간선 가중치가 모두 다르면 유일하지만, 동일한 가중치 간선이 존재하면 여러 개 존재할 수 있습니다.',
      },
      examples: [
        {
          title: '예제 11.1 // Kruskal vs Prim 알고리즘 선택 기준',
          problem: '정점이 100개이고 간선이 4,500개인 밀집 그래프(Dense Graph)에서 최소 비용 신장 트리를 구할 때 Kruskal과 Prim 중 더 효율적인 알고리즘과 시간복잡도를 쓰시오.',
          solutionSteps: [
            '간선 수 e ≈ n²/2 이므로 Kruskal은 O(e log e) = O(n² log n)이 소요된다.',
            '인접 행렬 기반 Prim은 O(n²)이므로 밀집 그래프에서 더 빠르다.',
          ],
          answer: 'Prim 알고리즘 (시간복잡도 O(n²))',
        },
      ],
      problems: [
        {
          code: 'DS-11.1',
          question: '정점이 9개인 연결 그래프에서 Kruskal 알고리즘이 최소 비용 신장 트리를 완성할 때까지 선택하는 총 간선의 개수를 쓰시오.',
          solution: 'n - 1 = 8개입니다.',
        },
      ],
    },
    {
      id: '11.2',
      sectionNum: '11.2',
      title: '최단 경로 (Dijkstra · Floyd)와 위상 정렬 (Topological Sort)',
      lead: '단일 출발점 최단 경로 Dijkstra(O(n²)), 모든 정점 쌍 최단 경로 Floyd(O(n³)) 및 경유지 복원 함수, 그리고 방향 비순환 그래프(DAG)의 위상 정렬 전체 C 코드를 학습합니다.',
      subsections: [
        {
          subNum: '11.2.1',
          title: 'Dijkstra 및 Floyd 최단 경로 (경유지 복원 print_path 포함) C 코드',
          paragraphs: [
            'Dijkstra 알고리즘은 방문하지 않은 정점 중 distance[u]가 최소인 정점 u를 선택해 distance[u] + weight[u][w] < distance[w] 이면 거리를 갱신합니다(음수 가중치 간선 불가). Floyd 알고리즘은 3중 반복문으로 모든 정점 쌍 (i, j)에 대해 정점 k를 경유하는 경로를 비교하며, 경유지 배열 path[i][j] = k 를 함께 기록하면 실제 최단 경로를 재귀적으로 출력할 수 있습니다.',
          ],
          formula: `// [1] Dijkstra 단일 출발점 최단 경로: O(n²)
void shortest_path(GraphType *g, int start) {
    for (int i = 0; i < g->n; i++) {
        distance[i] = g->weight[start][i];
        found[i] = FALSE;
    }
    found[start] = TRUE;
    distance[start] = 0;

    for (int i = 0; i < g->n - 1; i++) {
        int u = choose(distance, g->n, found);  // 미방문 최소 거리 정점 선택
        found[u] = TRUE;
        for (int w = 0; w < g->n; w++) {
            if (!found[w]) {
                if (distance[u] + g->weight[u][w] < distance[w])
                    distance[w] = distance[u] + g->weight[u][w];
            }
        }
    }
}

// [2] Floyd 모든 정점 쌍 최단 경로: O(n³) (반드시 k가 가장 바깥 루프!)
int A[MAX_VERTICES][MAX_VERTICES];
int path[MAX_VERTICES][MAX_VERTICES];

void floyd(GraphType *g) {
    for (int i = 0; i < g->n; i++) {
        for (int j = 0; j < g->n; j++) {
            A[i][j] = g->weight[i][j];
            path[i][j] = -1;
        }
    }
    for (int k = 0; k < g->n; k++) {
        for (int i = 0; i < g->n; i++) {
            for (int j = 0; j < g->n; j++) {
                if (A[i][k] + A[k][j] < A[i][j]) {
                    A[i][j] = A[i][k] + A[k][j];
                    path[i][j] = k;             // 경유 정점 기록
                }
            }
        }
    }
}

// [3] Floyd 최단 경로 경유지 재귀 출력
void print_path(int start, int end) {
    if (path[start][end] != -1) {
        print_path(start, path[start][end]);
        printf("정점 %d -> ", path[start][end]);
        print_path(path[start][end], end);
    }
}`,
        },
        {
          subNum: '11.2.2',
          title: '위상 정렬 (Topological Sort) 진입 차수(in_degree) C 언어 구현',
          paragraphs: [
            '방향 비순환 그래프(DAG: AOV 네트워크)에서 선행 정점이 후행 정점보다 먼저 나오도록 나열하는 위상 정렬은 진입 차수(in_degree)가 0인 정점을 스택(또는 큐)에 넣고 하나씩 꺼내며 진출 간선을 제거(인접 정점의 in_degree 감소)하는 방식으로 O(n + e)에 수행됩니다.',
          ],
          formula: `int topo_sort(GraphListType *g) {
    StackType s;
    GraphNode *node;
    int *in_degree = (int *)malloc(g->n * sizeof(int));
    for (int i = 0; i < g->n; i++) in_degree[i] = 0;

    // 모든 정점의 진입 차수 계산
    for (int i = 0; i < g->n; i++) {
        for (node = g->adj_list[i]; node != NULL; node = node->link)
            in_degree[node->vertex]++;
    }

    init_stack(&s);
    for (int i = 0; i < g->n; i++) {
        if (in_degree[i] == 0) push(&s, i);
    }

    int count = 0;
    while (!is_empty(&s)) {
        int w = pop(&s);
        printf("정점 %d -> ", w);
        count++;
        for (node = g->adj_list[w]; node != NULL; node = node->link) {
            int u = node->vertex;
            in_degree[u]--;
            if (in_degree[u] == 0) push(&s, u);
        }
    }
    free(in_degree);
    return (count == g->n);   // count < g->n 이면 사이클 존재!
}`,
        },
      ],
      LabComponent: DsDijkstraLab,
      labGuide: {
        summary: '시작 정점 0에서 출발한 Dijkstra 알고리즘이 매 단계 최소 거리 정점 u를 확정 집합 S에 편입하며 distance[] 배열을 완화하는 과정을 추적합니다.',
        controls: [
          { name: 'Step 0 ~ Step 4 버튼', desc: '라운드별 선택 정점과 distance[0..4] 갱신 내역을 비교합니다.' },
        ],
        howTo: [
          'Step 1에서 정점 1(거리 3)을 거쳐 정점 3의 거리가 7에서 5로 단축되고, Step 2에서 정점 3을 거쳐 정점 2의 거리가 7에서 6으로 다시 단축되는 과정을 확인하세요.',
        ],
        observation: [
          '이미 확정 집합 S에 포함된 정점의 최단 거리는 이후 라운드에서 절대 더 짧아지지 않습니다(음수 간선이 없는 한 탐욕 선택 정당성 보장).',
        ],
        takeaway: 'Floyd 알고리즘의 3중 for문에서는 경유 정점 k가 반드시 가장 바깥쪽 루프에 위치해야 올바른 최단 경로가 계산됩니다.',
      },
      examples: [
        {
          title: '예제 11.2 // 위상 정렬에서의 사이클(Cycle) 판별',
          problem: '정점이 6개인 방향 그래프에서 진입 차수 기반 위상 정렬을 수행했을 때, 스택이 비어 루프가 종료되었는데 출력된 정점이 4개뿐이었다. 이 그래프의 특징을 설명하시오.',
          solutionSteps: [
            '방문되지 않은 나머지 2개 정점은 진입 차수가 0이 되지 못했으므로 서로를 가리키는 방향 사이클(Directed Cycle)에 속해 있다.',
          ],
          answer: '그래프 내부에 방향 사이클이 존재하여 위상 정렬이 불가능한 그래프(DAG가 아님)이다.',
        },
      ],
      problems: [
        {
          code: 'DS-11.2',
          question: '음수 가중치 간선이 포함된 그래프에서 단일 출발점 최단 경로를 구하려 할 때 Dijkstra 알고리즘 대신 사용해야 하는 알고리즘 이름과 시간복잡도를 쓰시오.',
          solution: '벨만-포드(Bellman-Ford) 알고리즘이며, 시간복잡도는 O(V·E)입니다.',
        },
      ],
    },
  ],
};