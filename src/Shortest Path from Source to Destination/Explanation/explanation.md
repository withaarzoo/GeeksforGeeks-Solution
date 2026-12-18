# Shortest Path from Source to Destination - GeeksforGeeks Solution

## Table of Contents
- [Problem Summary](#problem-summary)
- [Constraints](#constraints)
- [Intuition](#intuition)
- [Approach](#approach)
- [Data Structures Used](#data-structures-used)
- [Operations & Behavior Summary](#operations--behavior-summary)
- [Complexity](#complexity)
- [Multi-language Solutions](#multi-language-solutions)
  - [C++](#c)
  - [Java](#java)
  - [JavaScript](#javascript)
  - [Python3](#python3)
- [Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)](#step-by-step-detailed-explanation-c-java-javascript-python3)
- [Examples](#examples)
- [How to Use / Run Locally](#how-to-use--run-locally)
- [Notes & Optimizations](#notes--optimizations)
- [Author](#author)

## Problem Summary

You are given an undirected weighted graph with positive edge weights. The graph has V vertices numbered from 1 to V and is provided as an adjacency list. Each entry adj[u] contains pairs [v, w] meaning there is an undirected edge between u and v with weight w.

You are also given a source vertex src and a destination vertex dest. The task is to find the shortest path from src to dest.

If multiple paths have the same minimum total weight, return the one whose sequence of vertices is lexicographically smallest. If no path exists between src and dest, return [-1].

This is a classic shortest path problem that appears frequently in competitive programming and DSA interviews, especially on platforms like GeeksforGeeks.

## Constraints

- 2 ≤ adj.size() ≤ 5 × 10^4
- 1 ≤ adj[i][j][0], src, dest ≤ adj.size()
- 1 ≤ adj[i][j][1] ≤ 10^4
- src ≠ dest
- The graph contains only positive-weighted edges

## Intuition

When I first looked at this problem, the positive edge weights immediately pointed me toward Dijkstra’s algorithm. A simple BFS would not work because the edges are weighted.

The extra requirement of choosing the lexicographically smallest path among all minimum-weight paths made me pause. Keeping only parent pointers during Dijkstra can become messy when distances are equal, because comparing full paths repeatedly is expensive.

So I decided to separate the work into two clear stages. First find the true shortest distances with Dijkstra. Then restrict myself only to the edges that achieve those distances and greedily pick the smallest possible next vertex that can still reach the destination. This keeps the solution both correct and efficient.

## Approach

1. Run Dijkstra’s algorithm from the source to compute the minimum distance to every vertex.
2. If the distance to the destination remains infinity, return [-1].
3. Build a reverse graph that contains only the edges that lie on some shortest path (i.e., edges where dist[u] + weight equals dist[v]).
4. From the destination, mark every node that can still reach it while staying on those shortest-path edges.
5. Reconstruct the path starting from the source. At every step, among all legal next vertices that keep the shortest-path property and can reach the destination, choose the one with the smallest vertex number.
6. Continue until the destination is reached. The sequence obtained is the required lexicographically smallest shortest path.

This approach guarantees both minimum total weight and lexicographical order without expensive path comparisons during Dijkstra.

## Data Structures Used

- Distance array: stores the shortest distance from the source to every vertex.
- Min-heap (priority queue): used by Dijkstra to always process the node with the current smallest distance.
- Reverse adjacency list: stores only the edges that belong to shortest paths, used to mark reachable nodes from the destination.
- Boolean array: marks nodes that can still reach the destination on a shortest path.
- Result vector / list: builds the final path from source to destination.

## Operations & Behavior Summary

- Initialize distances to infinity and set the source distance to zero.
- Extract nodes from the priority queue in increasing order of distance and relax all their outgoing edges.
- After Dijkstra finishes, scan every edge and keep only those that satisfy the shortest-path equality; store them in reverse form.
- Perform a BFS (or DFS) from the destination on the reverse shortest-path graph and mark all reachable nodes.
- Start at the source and repeatedly select the smallest-numbered legal neighbor until the destination is reached.
- Return the collected path, or [-1] if no path exists.

## Complexity

| Aspect            | Complexity          | Explanation |
|-------------------|---------------------|-------------|
| Time Complexity   | O((V + E) log V)    | Dijkstra with a binary heap dominates. The later BFS and path reconstruction are linear in the size of the graph. |
| Space Complexity  | O(V + E)            | Space array, priority queue, reverse adjacency list, and the boolean reachability array. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> shortestPath(vector<vector<vector<int>>> &adj, int src, int dest) {
        int V = adj.size();
        const long long INF = 1e18;
        vector<long long> dist(V + 1, INF);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
        dist[src] = 0;
        pq.push({0, src});
        while (!pq.empty()) {
            auto [d, u] = pq.top();
            pq.pop();
            if (d > dist[u]) continue;
            for (auto &e : adj[u - 1]) {
                int v = e[0], w = e[1];
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.push({dist[v], v});
                }
            }
        }
        if (dist[dest] == INF) return {-1};
        vector<vector<int>> rev(V + 1);
        for (int u = 1; u <= V; u++) {
            for (auto &e : adj[u - 1]) {
                int v = e[0], w = e[1];
                if (dist[u] + w == dist[v]) rev[v].push_back(u);
            }
        }
        vector<bool> can(V + 1, false);
        queue<int> q;
        can[dest] = true;
        q.push(dest);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : rev[u]) {
                if (!can[v]) {
                    can[v] = true;
                    q.push(v);
                }
            }
        }
        vector<int> path;
        int cur = src;
        path.push_back(src);
        while (cur != dest) {
            int nxt = -1;
            for (auto &e : adj[cur - 1]) {
                int v = e[0], w = e[1];
                if (dist[cur] + w == dist[v] && can[v]) {
                    if (nxt == -1 || v < nxt) nxt = v;
                }
            }
            if (nxt == -1) return {-1};
            path.push_back(nxt);
            cur = nxt;
        }
        return path;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> shortestPath(ArrayList<ArrayList<ArrayList<Integer>>> adj,
                                           int src, int dest) {
        int V = adj.size();
        long INF = (long) 1e18;
        long[] dist = new long[V + 1];
        Arrays.fill(dist, INF);
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        dist[src] = 0;
        pq.offer(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (ArrayList<Integer> e : adj.get(u - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.offer(new long[]{dist[v], v});
                }
            }
        }
        if (dist[dest] == INF) {
            ArrayList<Integer> res = new ArrayList<>();
            res.add(-1);
            return res;
        }
        ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
        for (int i = 0; i <= V; i++) rev.add(new ArrayList<>());
        for (int u = 1; u <= V; u++) {
            for (ArrayList<Integer> e : adj.get(u - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[u] + w == dist[v]) rev.get(v).add(u);
            }
        }
        boolean[] can = new boolean[V + 1];
        Queue<Integer> q = new LinkedList<>();
        can[dest] = true;
        q.offer(dest);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : rev.get(u)) {
                if (!can[v]) {
                    can[v] = true;
                    q.offer(v);
                }
            }
        }
        ArrayList<Integer> path = new ArrayList<>();
        int cur = src;
        path.add(src);
        while (cur != dest) {
            int nxt = -1;
            for (ArrayList<Integer> e : adj.get(cur - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[cur] + w == dist[v] && can[v]) {
                    if (nxt == -1 || v < nxt) nxt = v;
                }
            }
            if (nxt == -1) {
                ArrayList<Integer> res = new ArrayList<>();
                res.add(-1);
                return res;
            }
            path.add(nxt);
            cur = nxt;
        }
        return path;
    }
}
```

### JavaScript
```javascript
class Solution {
    shortestPath(adj, src, dest) {
        const V = adj.length;
        const INF = 1e18;
        const dist = new Array(V + 1).fill(INF);
        const pq = new MinPriorityQueue({ priority: x => x[0] });
        dist[src] = 0;
        pq.enqueue([0, src]);
        while (!pq.isEmpty()) {
            const [d, u] = pq.dequeue().element;
            if (d > dist[u]) continue;
            for (const e of adj[u - 1]) {
                const v = e[0], w = e[1];
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.enqueue([dist[v], v]);
                }
            }
        }
        if (dist[dest] === INF) return [-1];
        const rev = Array.from({ length: V + 1 }, () => []);
        for (let u = 1; u <= V; u++) {
            for (const e of adj[u - 1]) {
                const v = e[0], w = e[1];
                if (dist[u] + w === dist[v]) rev[v].push(u);
            }
        }
        const can = new Array(V + 1).fill(false);
        const q = [];
        can[dest] = true;
        q.push(dest);
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            for (const v of rev[u]) {
                if (!can[v]) {
                    can[v] = true;
                    q.push(v);
                }
            }
        }
        const path = [];
        let cur = src;
        path.push(src);
        while (cur !== dest) {
            let nxt = -1;
            for (const e of adj[cur - 1]) {
                const v = e[0], w = e[1];
                if (dist[cur] + w === dist[v] && can[v]) {
                    if (nxt === -1 || v < nxt) nxt = v;
                }
            }
            if (nxt === -1) return [-1];
            path.push(nxt);
            cur = nxt;
        }
        return path;
    }
}
```

### Python3
```python
class Solution:
    def shortestPath(self, adj: list[list[list[int]]], src: int, dest: int) -> list[int]:
        import heapq
        V = len(adj)
        INF = 10**18
        dist = [INF] * (V + 1)
        dist[src] = 0
        pq = [(0, src)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]:
                continue
            for e in adj[u - 1]:
                v, w = e[0], e[1]
                if dist[v] > dist[u] + w:
                    dist[v] = dist[u] + w
                    heapq.heappush(pq, (dist[v], v))
        if dist[dest] == INF:
            return [-1]
        rev = [[] for _ in range(V + 1)]
        for u in range(1, V + 1):
            for e in adj[u - 1]:
                v, w = e[0], e[1]
                if dist[u] + w == dist[v]:
                    rev[v].append(u)
        can = [False] * (V + 1)
        from collections import deque
        q = deque([dest])
        can[dest] = True
        while q:
            u = q.popleft()
            for v in rev[u]:
                if not can[v]:
                    can[v] = True
                    q.append(v)
        path = []
        cur = src
        path.append(src)
        while cur != dest:
            nxt = -1
            for e in adj[cur - 1]:
                v, w = e[0], e[1]
                if dist[cur] + w == dist[v] and can[v]:
                    if nxt == -1 or v < nxt:
                        nxt = v
            if nxt == -1:
                return [-1]
            path.append(nxt)
            cur = nxt
        return path
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is identical across all four languages; only the syntax and standard library containers change.

First the distance array is created and filled with a large value representing infinity. The source is given distance zero and pushed into a min-heap.

While the heap is not empty, the node with the smallest distance is extracted. If its recorded distance is already better than the value just extracted, the entry is stale and skipped. Otherwise every neighboring edge is examined. Whenever a cheaper route is found, the distance is updated and the neighbor is pushed into the heap.

After Dijkstra finishes, the code checks whether the destination is still unreachable. If it is, [-1] is returned immediately.

Next a reverse graph is built. For every original edge the algorithm tests whether it achieves the shortest-path distance. Only those edges are stored, but in the opposite direction. A BFS then starts from the destination on this reverse graph and marks every node that can still reach the destination while staying on shortest paths.

Finally the path is reconstructed. Starting from the source, the algorithm looks at all neighbors of the current node. A neighbor is considered legal only when the edge is a shortest-path edge and the neighbor has been marked as able to reach the destination. Among all legal neighbors the one with the smallest vertex number is chosen. That vertex is appended to the answer and becomes the new current node. The process repeats until the destination is reached.

Because the smallest possible legal vertex is always selected, the resulting sequence is guaranteed to be the lexicographically smallest among all minimum-weight paths.

Edge cases such as disconnected components are already handled by the infinity check after Dijkstra. The constraint that source and destination are different removes the trivial single-node case.

## Examples

**Example 1**

Input:  
adj = [[[2, 2], [4, 1]], [[1, 2], [5, 5], [3, 4]], [[2, 4], [4, 3], [5, 1]], [[1, 1], [3, 3]], [[2, 5], [3, 1]]], src = 1, dest = 5

Output: [1, 4, 3, 5]

The algorithm first computes shortest distances. The path 1 → 4 → 3 → 5 has total weight 5, which is optimal. No other path of weight 5 exists that is lexicographically smaller, so this sequence is returned.

**Example 2**

Input:  
adj = [[[2, 1], [3, 1]], [[1, 1], [4, 1], [5, 2]], [[1, 1], [4, 1]], [[2, 1], [3, 1], [6, 1]], [[2, 2], [6, 1]], [[4, 1], [5, 1]]], src = 1, dest = 6

Output: [1, 2, 4, 6]

Two paths have the same minimum weight 3: 1-2-4-6 and 1-3-4-6. At the first differing position the algorithm prefers vertex 2 over vertex 3, producing the lexicographically smaller sequence.

**Example 3**

Input:  
adj = [[[2, 4]], [[1, 4], [3, 2]], [[2, 2]], [[5, 1]], [[4, 1]]], src = 1, dest = 5

Output: [-1]

Dijkstra reports that the destination remains at infinity, so the algorithm correctly returns [-1].

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with: `g++ -std=c++17 main.cpp -o main`  
3. Run with: `./main`  
   (You will need to add a small driver that reads the adjacency list, source, and destination.)

**Java**  
1. Copy the Java solution into a file named `Solution.java`.  
2. Compile with: `javac Solution.java`  
3. Run with: `java Solution`  
   (Add a main method that builds the adjacency list and calls the function.)

**JavaScript**  
1. Copy the JavaScript solution into a file named `solution.js`.  
2. Run with Node.js: `node solution.js`  
   (Add a small test harness that constructs the adjacency list and prints the result.)

**Python3**  
1. Copy the Python solution into a file named `solution.py`.  
2. Run with: `python3 solution.py`  
   (Add a few lines at the bottom to create the adjacency list and call the method.)

In all cases you can replace the sample input with any valid test case that follows the problem constraints.

## Notes & Optimizations

- The solution assumes all edge weights are positive, which is guaranteed by the problem statement. Negative weights would require Bellman-Ford or another algorithm.
- Using a binary heap keeps the implementation simple and fast enough for the given constraints (V ≤ 5 × 10^4). A Fibonacci heap would improve the theoretical bound but is rarely worth the complexity in practice.
- The reverse-graph + greedy reconstruction step is the key that avoids expensive path comparisons during Dijkstra.
- If the graph is very sparse the constant factors remain low. For denser graphs the O((V + E) log V) bound is still acceptable under typical time limits.
- An alternative approach is to keep the full path inside the Dijkstra state, but that quickly becomes memory-heavy and slower for large V.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
