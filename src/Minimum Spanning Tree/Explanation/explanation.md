# Minimum Spanning Tree - GeeksforGeeks Solution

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

You are given an undirected, weighted, and connected graph. The graph comes as an adjacency list called `adj`. For every node `u`, `adj[u]` holds a list of pairs `[v, w]`. Each pair means there is an edge between `u` and `v` that costs weight `w`.

A Minimum Spanning Tree (MST) is a set of edges that connects every node without creating any cycles and keeps the total weight as small as possible.

Your task is to return the total weight of that MST. The solution must use Prim’s Algorithm.

## Constraints

- `2 ≤ adj.size() ≤ 10³`
- `0 ≤ adj[i][j][0] < adj.size()`
- `1 ≤ adj[i][j][1] ≤ 10³`
- Every entry in the adjacency list has exactly two values: the neighbor and the weight.

## Intuition

When I first looked at the problem I realized I needed a way to grow a tree by always choosing the cheapest edge that reaches a new node. Prim’s Algorithm does exactly that. It starts from one node and keeps expanding by picking the lightest available edge that connects the current tree to a node still outside it. Because the graph is connected and undirected, this process will eventually include every node and the sum of the chosen edges will be the MST weight.

## Approach

I begin at node 0 and treat it as already part of the tree.  
I keep a min-heap that always gives me the edge with the smallest weight.  
At the start I push every edge leaving node 0 into the heap.  
Then I repeatedly pull the lightest edge from the heap.  
If the node it points to is already inside the tree I ignore it.  
Otherwise I add its weight to the answer, mark the node as included, and push all of its unused edges into the heap.  
I continue until every node has been included.  
The accumulated weight is the answer.

## Data Structures Used

- Visited array – a simple boolean array of size equal to the number of nodes. It tells me which nodes are already part of the MST so I never process them twice.
- Min-heap (priority queue) – stores pairs of (weight, node). It always returns the cheapest edge that can grow the tree, which is the heart of Prim’s Algorithm.

## Operations & Behavior Summary

1. Mark every node as unvisited and push the starting pair (weight 0, node 0) into the min-heap.  
2. While the heap still has edges:  
   - Take the edge with the smallest weight.  
   - Skip it if the target node is already visited.  
   - Otherwise mark the node visited and add the weight to the running total.  
   - Push every unvisited neighbor of that node into the heap.  
3. When the heap is empty the total weight is the weight of the MST.

## Complexity

| Type              | Complexity   | Explanation |
|-------------------|--------------|-------------|
| Time Complexity   | O(E log V)   | V is the number of nodes and E is the number of edges. Each edge is pushed and popped from the heap at most once, and each heap operation costs log V. |
| Space Complexity  | O(V + E)     | The visited array needs O(V) space and the heap can hold up to O(E) edges in the worst case. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int primMST(vector<vector<vector<int>>> &adj) {
        int n = adj.size();
        vector<bool> vis(n, false);
        priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
        int ans = 0;
        pq.push({0, 0});
        while(!pq.empty()){
            auto [w, u] = pq.top();
            pq.pop();
            if(vis[u]) continue;
            vis[u] = true;
            ans += w;
            for(auto &edge : adj[u]){
                int v = edge[0], wt = edge[1];
                if(!vis[v]) pq.push({wt, v});
            }
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int primMST(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int n = adj.size();
        boolean[] vis = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a,b) -> a[0] - b[0]);
        int ans = 0;
        pq.offer(new int[]{0, 0});
        while(!pq.isEmpty()){
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if(vis[u]) continue;
            vis[u] = true;
            ans += w;
            for(ArrayList<Integer> edge : adj.get(u)){
                int v = edge.get(0), wt = edge.get(1);
                if(!vis[v]) pq.offer(new int[]{wt, v});
            }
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
    primMST(adj) {
        const n = adj.length;
        const vis = new Array(n).fill(false);
        const pq = new MinPriorityQueue({ priority: x => x[0] });
        let ans = 0;
        pq.enqueue([0, 0]);
        while(!pq.isEmpty()){
            const [w, u] = pq.dequeue().element;
            if(vis[u]) continue;
            vis[u] = true;
            ans += w;
            for(const [v, wt] of adj[u]){
                if(!vis[v]) pq.enqueue([wt, v]);
            }
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def primMST(self, adj: list[list[list[int]]]) -> int:
        import heapq
        n = len(adj)
        vis = [False] * n
        pq = [(0, 0)]
        ans = 0
        while pq:
            w, u = heapq.heappop(pq)
            if vis[u]:
                continue
            vis[u] = True
            ans += w
            for v, wt in adj[u]:
                if not vis[v]:
                    heapq.heappush(pq, (wt, v))
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is the same in every language. I create a visited array and a min-heap. I start by pushing the pair (0, 0) so the algorithm begins at node 0 with zero cost.

Inside the main loop I always take the lightest edge currently in the heap. If the node it leads to is already visited I simply discard it; that edge is no longer useful. When I find an unvisited node I mark it visited and add its weight to the answer. This is the moment the edge becomes part of the MST.

After adding a node I look at all of its neighbors. Any neighbor that is still unvisited gets pushed into the heap together with the weight of the edge that reaches it. This keeps the heap filled with every possible way to expand the current tree.

Because the graph is connected the loop will eventually visit every node. When the heap becomes empty the accumulated weight is the total weight of the Minimum Spanning Tree.

The only real difference between the languages is how the priority queue is written. C++ and Java use a native min-heap, Python uses the heapq module, and JavaScript relies on a priority-queue library or a custom implementation. The logic stays identical.

Edge cases are handled naturally. A graph with only two nodes simply adds the single edge between them. Multiple edges between the same pair of nodes are fine because the heap will always prefer the cheapest one and the visited array prevents cycles.

## Examples

**Example 1**  
Input: `adj = [[[1, 5], [2, 1]], [[0, 5], [2, 3]], [[0, 1], [1, 3]]]`  

The algorithm starts at node 0.  
It first takes the edge of weight 1 that reaches node 2.  
From node 2 it takes the edge of weight 3 that reaches node 1.  
Total weight = 1 + 3 = 4.

**Example 2**  
Input: `adj = [[[1, 5]], [[0, 5]]]`  

Only one edge exists. The algorithm adds that edge and stops.  
Total weight = 5.

**Example 3**  
A larger graph with several possible spanning trees will always select the combination of edges whose weights sum to the smallest possible value, because the min-heap guarantees the cheapest available edge is chosen at every step.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ main.cpp -o mst`.  
3. Run with `./mst`.

**Java**  
1. Save the Java code as `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Save the code as `mst.js`.  
2. Make sure you have a priority-queue package installed if needed.  
3. Run with `node mst.js`.

**Python3**  
1. Save the code as `mst.py`.  
2. Run with `python3 mst.py`.

In each case you will need to add a small driver that builds the adjacency list and calls the function so you can test the examples yourself.

## Notes & Optimizations

Prim’s Algorithm with a binary heap is already efficient enough for the given constraints (V ≤ 1000). If the graph were denser and the constraints larger, a Fibonacci heap could improve the theoretical bound, but it is rarely worth the extra complexity in practice.

You can also start Prim’s Algorithm from any node; the final MST weight will be the same because the graph is connected.

An alternative approach is Kruskal’s Algorithm, which sorts all edges and uses a Union-Find structure. Both methods are valid for finding a Minimum Spanning Tree; the choice mainly depends on whether the input is easier to handle as an edge list or as an adjacency list.

Watch out for self-loops or duplicate edges in the adjacency list. The visited array automatically ignores them, so no extra filtering is required.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
