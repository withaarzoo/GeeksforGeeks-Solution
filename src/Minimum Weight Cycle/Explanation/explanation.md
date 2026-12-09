# Minimum Weight Cycle - GeeksforGeeks Solution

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

You are given an undirected weighted graph in the form of an adjacency list. Each entry `adj[u]` holds pairs `[v, w]` meaning there is an edge between vertex `u` and vertex `v` with weight `w`.

The task is to find the cycle with the smallest total weight and return that weight. The graph is guaranteed to contain at least one cycle, so an answer always exists.

This is a classic graph problem that appears frequently in competitive programming contests and on platforms such as GeeksforGeeks. The solution relies on finding the lightest cycle by combining edge examination with shortest-path searches.

## Constraints

- Number of vertices: `3 ≤ adj.size() ≤ 100`
- For every edge entry: `0 ≤ adj[i][j][0] < adj.size()`
- Edge weights: `0 ≤ adj[i][j][1] ≤ 10³`
- Each adjacency entry is exactly a pair: `adj[i][j].size() = 2`
- Expected time complexity: `O(E · (V + E) log V)`
- Expected auxiliary space: `O(V + E)`

## Intuition

The key observation is that any cycle can be broken into a single edge plus a path that connects the two endpoints of that edge without using the edge itself.  

If I take every edge `(u, v)` of weight `w` and compute the shortest path from `u` to `v` while completely ignoring that edge, then `shortest_path + w` is the weight of a valid cycle. The smallest value among all such cycles is the minimum weight cycle of the whole graph.

Because the graph is undirected and all weights are non-negative, Dijkstra’s algorithm is a natural fit for the shortest-path part. With only 100 vertices the approach stays comfortably inside the required time limits.

## Approach

1. Collect every unique undirected edge once (store an edge only when the smaller vertex index comes first).  
2. For each collected edge `(u, v, w)`:  
   - Run Dijkstra from `u` while forbidding the use of the edge `(u, v)` in either direction.  
   - If a finite distance `d` to `v` is obtained, a cycle of weight `d + w` exists.  
3. Keep the minimum cycle weight found across all edges.  
4. Return that minimum.

The method examines every possible “base edge” of a cycle and therefore never misses the lightest one.

## Data Structures Used

- Adjacency list (given): stores the graph as a list of neighbour-weight pairs.  
- Vector / ArrayList of triples: holds the unique undirected edges so each edge is processed only once.  
- Distance array: records the current shortest distance from the source during Dijkstra.  
- Binary min-heap (priority queue): selects the next closest vertex efficiently inside Dijkstra.

These structures keep both memory usage and constant factors low while matching the expected complexity.

## Operations & Behavior Summary

- Scan the adjacency list and build a list of undirected edges.  
- For every edge:  
  - Initialise distances to infinity, set the source distance to zero, and push the source into the priority queue.  
  - While the queue is not empty, extract the vertex with the smallest distance.  
  - For each neighbour, skip the forbidden edge; otherwise try the usual relaxation and push an improved distance.  
  - After the search finishes, combine the obtained distance with the edge weight and update the global minimum.  
- When all edges have been examined, the global minimum is the answer.

## Complexity

| Metric            | Value                  | Explanation |
|-------------------|------------------------|-------------|
| Time Complexity   | O(E · (V + E) log V)  | One Dijkstra per edge; each Dijkstra costs O((V + E) log V) with a binary heap. V = number of vertices, E = number of undirected edges. |
| Space Complexity  | O(V + E)              | Distance array, priority queue, and the list of edges together use linear space in the size of the graph. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int findMinCycle(vector<vector<vector<int>>>& adj) {
        int n = adj.size();
        int ans = INT_MAX;
        vector<tuple<int,int,int>> edges;
        for (int u = 0; u < n; u++) {
            for (auto &p : adj[u]) {
                int v = p[0], w = p[1];
                if (u < v) edges.emplace_back(u, v, w);
            }
        }
        for (auto [u, v, w] : edges) {
            vector<int> dist(n, INT_MAX);
            dist[u] = 0;
            priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
            pq.push({0, u});
            while (!pq.empty()) {
                auto [d, curr] = pq.top(); pq.pop();
                if (d > dist[curr]) continue;
                for (auto &p : adj[curr]) {
                    int next = p[0], wt = p[1];
                    if ((curr == u && next == v) || (curr == v && next == u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.push({dist[next], next});
                    }
                }
            }
            if (dist[v] != INT_MAX) ans = min(ans, dist[v] + w);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int findMinCycle(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int n = adj.size();
        int ans = Integer.MAX_VALUE;
        ArrayList<int[]> edges = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            for (ArrayList<Integer> p : adj.get(u)) {
                int v = p.get(0), w = p.get(1);
                if (u < v) edges.add(new int[]{u, v, w});
            }
        }
        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            int[] dist = new int[n];
            Arrays.fill(dist, Integer.MAX_VALUE);
            dist[u] = 0;
            PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
            pq.offer(new int[]{0, u});
            while (!pq.isEmpty()) {
                int[] cur = pq.poll();
                int d = cur[0], curr = cur[1];
                if (d > dist[curr]) continue;
                for (ArrayList<Integer> p : adj.get(curr)) {
                    int next = p.get(0), wt = p.get(1);
                    if ((curr == u && next == v) || (curr == v && next == u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.offer(new int[]{dist[next], next});
                    }
                }
            }
            if (dist[v] != Integer.MAX_VALUE) ans = Math.min(ans, dist[v] + w);
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][][]} adj
 * @return {number}
 */

class Solution {
    findMinCycle(adj) {
        const n = adj.length;
        let ans = Infinity;
        const edges = [];
        for (let u = 0; u < n; u++) {
            for (const p of adj[u]) {
                const v = p[0], w = p[1];
                if (u < v) edges.push([u, v, w]);
            }
        }
        for (const [u, v, w] of edges) {
            const dist = new Array(n).fill(Infinity);
            dist[u] = 0;
            const pq = new MinPriorityQueue({priority: x => x[0]});
            pq.enqueue([0, u]);
            while (!pq.isEmpty()) {
                const [d, curr] = pq.dequeue().element;
                if (d > dist[curr]) continue;
                for (const p of adj[curr]) {
                    const next = p[0], wt = p[1];
                    if ((curr === u && next === v) || (curr === v && next === u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.enqueue([dist[next], next]);
                    }
                }
            }
            if (dist[v] !== Infinity) ans = Math.min(ans, dist[v] + w);
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def findMinCycle(self, adj: list[list[list[int]]]) -> int:
        n = len(adj)
        ans = float('inf')
        edges = []
        for u in range(n):
            for p in adj[u]:
                v, w = p[0], p[1]
                if u < v:
                    edges.append((u, v, w))
        import heapq
        for u, v, w in edges:
            dist = [float('inf')] * n
            dist[u] = 0
            pq = [(0, u)]
            while pq:
                d, curr = heapq.heappop(pq)
                if d > dist[curr]:
                    continue
                for p in adj[curr]:
                    next, wt = p[0], p[1]
                    if (curr == u and next == v) or (curr == v and next == u):
                        continue
                    if dist[next] > dist[curr] + wt:
                        dist[next] = dist[curr] + wt
                        heapq.heappush(pq, (dist[next], next))
            if dist[v] != float('inf'):
                ans = min(ans, dist[v] + w)
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

All four implementations follow the same logic; only the concrete syntax for heaps and containers changes.

- First the number of vertices is read from the size of the adjacency list.  
- A list of unique edges is built by iterating every vertex and keeping only those neighbours that have a larger index. This prevents processing the same undirected edge twice.  
- For a fixed edge `(u, v, w)` a distance array is allocated and filled with a large sentinel value. The source `u` receives distance 0 and is inserted into a min-heap.  
- The classic Dijkstra loop extracts the closest remaining vertex. If its recorded distance is already better than the extracted value, the entry is discarded (lazy deletion).  
- When examining neighbours, the algorithm explicitly checks whether the neighbour is the other endpoint of the forbidden edge. If it is, that neighbour is skipped; otherwise the usual distance relaxation is performed.  
- After the heap becomes empty, the distance to `v` (if finite) is added to the original edge weight and the global answer is updated.  
- Because every possible base edge is examined, the lightest cycle is guaranteed to be discovered. The positive edge weights guarantee that Dijkstra produces correct shortest paths.

Edge cases such as multiple edges between the same pair or isolated vertices never arise under the given constraints, so the implementation stays simple.

## Examples

**Example 1**  
Input adjacency list:  
`[[1,2],[4,3]], [[0,2],[2,2],[3,1],[4,1]], [[1,2],[3,4]], [[1,1],[2,4]], [[1,1],[0,3]]`  

The algorithm considers the edge `0-4` of weight 3. The shortest path from 0 to 4 that avoids this edge is `0-1-4` with length 3. Adding the edge weight yields a cycle of weight 6. No lighter cycle exists, so the answer is 6.

**Example 2**  
Input adjacency list:  
`[[1,3],[4,1]], [[0,3],[2,2],[4,2],[3,1]], [[1,2],[3,3]], [[1,1],[4,2],[2,3]], [[0,1],[1,2],[3,2]]`  

When the edge `1-3` of weight 1 is examined, the shortest path from 1 to 3 that avoids it is `1-4-3` of length 4. Adding the edge weight produces a cycle of weight 5, which is the minimum.

**Example 3** (small complete graph)  
A triangle with edges of weights 2, 3 and 4 yields a minimum cycle of weight 9. The algorithm discovers it when any of the three edges is chosen as the base edge and the other two edges form the complementary path.

## How to Use / Run Locally

**C++**  
1. Copy the solution into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and supply the adjacency list according to the problem’s input format.

**Java**  
1. Place the class inside `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` (or integrate into a driver that builds the adjacency list).

**JavaScript**  
1. Save the code as `solution.js`.  
2. Run with Node.js: `node solution.js`.  
3. Provide the adjacency list as a nested JavaScript array.

**Python3**  
1. Save the code as `solution.py`.  
2. Execute with `python3 solution.py`.  
3. Construct the adjacency list as a list of lists of pairs and call the method.

In all languages the core function expects the adjacency list exactly as described in the problem statement and returns a single integer – the weight of the lightest cycle.

## Notes & Optimizations

- The algorithm works only for non-negative weights; negative weights would require Bellman-Ford and could introduce negative cycles.  
- Because the graph is undirected, each edge is stored only once, cutting the number of Dijkstra runs in half.  
- With V ≤ 100 the binary-heap Dijkstra is fast enough; a Fibonacci heap would not improve practical performance.  
- An alternative approach using a modified Floyd-Warshall can also find the minimum cycle, but its cubic complexity is slower for the given constraints.  
- If the graph contained multiple edges between the same pair, the edge-collection step would need a small adjustment to keep the lightest edge; the present constraints guarantee a simple graph.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
