# Graph is Tree or Not – GeeksforGeeks Solution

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

We are given an undirected graph with V vertices numbered from 0 to V-1 and a list of edges. Each edge is a pair [u, v] that means there is an undirected connection between u and v.

The task is to check whether this graph forms a tree.

A tree is a special undirected graph that is connected and contains no cycles. The input can also contain self-loops and multiple edges between the same pair of vertices, so those cases must be handled carefully.

Return true if the graph is a tree, otherwise return false.

This is a classic graph problem often asked on GeeksforGeeks and other coding platforms under the name “Graph is Tree or Not”.

## Constraints

- 1 ≤ V ≤ 10^5
- 0 ≤ edges.size() ≤ 10^5
- 0 ≤ edges[i][j] < V
- edges[i].size() = 2

Because both the number of vertices and edges can reach 10^5, any solution that is slower than linear time will fail.

## Intuition

The first thing that comes to mind is the definition of a tree: it must be connected and must not contain any cycle.

I also noticed that the problem allows self-loops and multiple edges. A self-loop is immediately a cycle, and two edges between the same pair of vertices also create a cycle. So those have to be rejected early.

With the large constraints, building a full adjacency list and running DFS or BFS is possible, but Union-Find (Disjoint Set Union) feels cleaner. It can detect cycles while processing edges and also tells us at the end whether everything is connected.

## Approach

I use the Union-Find structure.

First I create a parent array where every vertex starts as its own parent. I also keep a rank array to keep the trees balanced.

Then I go through every edge one by one:

- If both ends of the edge are the same vertex, it is a self-loop → return false.
- I find the roots of the two endpoints.
- If the two roots are already the same, adding this edge would create a cycle (or it is a duplicate edge) → return false.
- Otherwise I unite the two components using the rank values.

After all edges are processed I check whether every vertex belongs to the same component. I take the root of vertex 0 and verify that every other vertex has the same root. If yes, the graph is connected and has no cycles, so it is a tree. Otherwise it is not.

This approach runs in nearly linear time and uses very little extra memory.

## Data Structures Used

- Parent array: stores the representative (root) of each vertex. This is the core of Union-Find.
- Rank array: keeps track of the approximate height of each tree so that unions stay balanced and find operations stay fast.

No adjacency list is required. The edge list is processed directly.

## Operations & Behavior Summary

1. Initialize parent[i] = i and rank[i] = 0 for every vertex.
2. For each edge [u, v]:
   - Reject if u == v (self-loop).
   - Find the current roots of u and v.
   - If the roots are the same, a cycle exists → reject.
   - Otherwise attach the smaller-rank tree under the larger-rank tree.
3. After processing all edges, verify that every vertex shares the same root as vertex 0.
4. If the final check passes, return true; otherwise return false.

## Complexity

| Type              | Complexity     | Explanation                                      |
|-------------------|----------------|--------------------------------------------------|
| Time Complexity   | O(V + E)       | Almost constant time per find/union with path compression and union by rank. One pass over edges plus a linear scan of vertices. |
| Space Complexity  | O(V)           | Only the parent and rank arrays of size V are used. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool isTree(int V, vector<vector<int>> &edges) {
        vector<int> parent(V), rank(V, 0);
        for (int i = 0; i < V; i++) parent[i] = i;
        
        auto find = [&](int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        
        for (auto &e : edges) {
            int u = e[0], v = e[1];
            if (u == v) return false;
            int pu = find(u), pv = find(v);
            if (pu == pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        int root = find(0);
        for (int i = 1; i < V; i++) {
            if (find(i) != root) return false;
        }
        return true;
    }
};
```

### Java
```java
class Solution {
    public boolean isTree(int V, int[][] edges) {
        int[] parent = new int[V];
        int[] rank = new int[V];
        for (int i = 0; i < V; i++) parent[i] = i;
        
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            if (u == v) return false;
            int pu = find(parent, u);
            int pv = find(parent, v);
            if (pu == pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        int root = find(parent, 0);
        for (int i = 1; i < V; i++) {
            if (find(parent, i) != root) return false;
        }
        return true;
    }
    
    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} V
 * @param {number[][]} edges
 * @returns {boolean}
 */

class Solution {
    isTree(V, edges) {
        let parent = new Array(V);
        let rank = new Array(V).fill(0);
        for (let i = 0; i < V; i++) parent[i] = i;
        
        const find = (x) => {
            while (parent[x] !== x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        
        for (let e of edges) {
            let u = e[0], v = e[1];
            if (u === v) return false;
            let pu = find(u), pv = find(v);
            if (pu === pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        let root = find(0);
        for (let i = 1; i < V; i++) {
            if (find(i) !== root) return false;
        }
        return true;
    }
}
```

### Python3
```python
class Solution:
    def isTree(self, V: int, edges: list[list[int]]) -> bool:
        parent = list(range(V))
        rank = [0] * V
        
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        
        for u, v in edges:
            if u == v:
                return False
            pu, pv = find(u), find(v)
            if pu == pv:
                return False
            if rank[pu] < rank[pv]:
                parent[pu] = pv
            elif rank[pu] > rank[pv]:
                parent[pv] = pu
            else:
                parent[pv] = pu
                rank[pu] += 1
        
        root = find(0)
        for i in range(1, V):
            if find(i) != root:
                return False
        return True
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages; only the syntax changes.

I start by creating two arrays of size V. The parent array records which component each vertex currently belongs to. The rank array helps keep the trees shallow.

When an edge arrives I first ask the simplest question: are the two endpoints the same? A self-loop can never appear in a tree, so I reject it at once.

Next I locate the current roots of both endpoints. The find function walks up the parent pointers and also compresses the path so that future finds become faster.

If both endpoints already share the same root, the edge is either a duplicate or it closes a cycle. Either way the graph is no longer a tree.

If the roots are different I merge the two components. I always attach the tree with smaller rank under the one with larger rank. This keeps the overall height small.

After every edge has been examined I perform a final connectivity check. I find the root of vertex 0 and then verify that every other vertex has exactly the same root. If any vertex has a different root, the graph is disconnected and cannot be a tree.

This single linear pass is enough to decide the answer for graphs with up to 100 000 vertices and edges.

## Examples

**Example 1**

Input: V = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]

The edges form a triangle among 0, 1 and 2, so a cycle exists. The algorithm detects that when it processes the edge [1, 2] both endpoints already share the same root and immediately returns false.

**Example 2**

Input: V = 4, edges = [[0, 1], [1, 2], [2, 3]]

All edges connect previously separate components and no cycle is formed. At the end every vertex shares the same root, so the answer is true.

**Example 3**

Input: V = 3, edges = [[0, 0], [1, 2]]

The first edge is a self-loop. The algorithm rejects it immediately and returns false.

## How to Use / Run Locally

**C++**
1. Copy the C++ code into a file named `main.cpp`.
2. Compile with `g++ -std=c++17 main.cpp -o main`.
3. Run with `./main`.

**Java**
1. Save the code in a file named `Solution.java`.
2. Compile with `javac Solution.java`.
3. Run with `java Solution`.

**JavaScript**
1. Save the code in a file named `solution.js`.
2. Run with `node solution.js`.

**Python3**
1. Save the code in a file named `solution.py`.
2. Run with `python3 solution.py`.

You will need to add a small driver that reads V and the edge list and calls the isTree function. The function itself is ready to use.

## Notes & Optimizations

- Self-loops and multiple edges are correctly rejected because they produce the same root for both endpoints.
- The solution does not rely on the classic “exactly V-1 edges” check alone, because self-loops or parallel edges can still give the wrong edge count.
- Path compression + union by rank keeps the practical running time very close to linear even for the maximum constraints.
- An alternative is to build an adjacency list and run DFS while tracking the parent of each node. That also works in O(V + E) time but uses more memory and a little more code.
- For V = 1 and an empty edge list the answer is correctly true (a single node is a tree).

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
