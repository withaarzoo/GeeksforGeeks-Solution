# Level of Node - GeeksforGeeks Solution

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

We are given an undirected acyclic graph with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list. We also get an integer x.  

Our task is to find the level of vertex x. The level of a vertex is defined as the minimum number of edges needed to reach it starting from vertex 0.  

If vertex x cannot be reached from vertex 0, we must return -1.  

This is a classic shortest path problem on an undirected acyclic graph (essentially a tree or a forest of trees). Because there are no cycles, the unique path from 0 to any reachable node is also the shortest path.

## Constraints

- 1 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j], x < adj.size()
- The graph does not contain multiple edges
- The graph is undirected and acyclic

## Intuition

The first thing that stood out is that we need the minimum number of edges from node 0 to node x. In an undirected graph without cycles, any path is unique. That means the first time we reach a node during a breadth-first search, we have already found the shortest path.  

BFS explores the graph level by level, so the distance recorded when we first visit a node is exactly the level we need. If the BFS finishes without ever visiting x, the node is unreachable and the answer is -1.

## Approach

1. Create a distance array of size equal to the number of vertices and initialize every entry to -1 (meaning unvisited).  
2. Start BFS from node 0. Set its distance to 0 and push it into a queue.  
3. While the queue is not empty:  
   - Take the front node.  
   - If this node is x, return its distance immediately.  
   - Otherwise look at all its neighbors.  
   - For every unvisited neighbor, set its distance to current distance + 1 and push it into the queue.  
4. If the queue becomes empty and we never found x, return -1.

This approach runs in linear time relative to the size of the graph and works perfectly under the given constraints.

## Data Structures Used

- **Queue** – Used for BFS traversal so that we process nodes level by level.  
- **Distance / Visited Array** – Stores both the visit status and the level of each node. Using -1 as the unvisited marker saves an extra visited array.

## Operations & Behavior Summary

- Initialize distance of every node to -1.  
- Mark node 0 as distance 0 and enqueue it.  
- Dequeue a node, check if it is the target.  
- For each unvisited neighbor, record distance = parent distance + 1 and enqueue it.  
- Continue until the queue is empty or the target is found.  
- Return the recorded distance or -1 if the target was never reached.

## Complexity

| Type              | Complexity | Explanation                                      |
|-------------------|------------|--------------------------------------------------|
| Time Complexity   | O(V + E)   | Every vertex and every edge is processed at most once. |
| Space Complexity  | O(V)       | Queue and distance array both take linear space. |

Where V is the number of vertices and E is the number of edges in the graph.

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int nodeLevel(vector<vector<int>>& adj, int x) {
        int n = adj.size();
        if (x >= n) return -1;
        vector<int> dist(n, -1);
        queue<int> q;
        dist[0] = 0;
        q.push(0);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            if (u == x) return dist[u];
            for (int v : adj[u]) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.push(v);
                }
            }
        }
        return -1;
    }
};
```

### Java
```java
class Solution {
    public int nodeLevel(ArrayList<ArrayList<Integer>> adj, int x) {
        int n = adj.size();
        if (x >= n) return -1;
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        dist[0] = 0;
        q.add(0);
        while (!q.isEmpty()) {
            int u = q.poll();
            if (u == x) return dist[u];
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.add(v);
                }
            }
        }
        return -1;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @param {number} x
 * @return {number}
 */

class Solution {
    nodeLevel(adj, x) {
        let n = adj.length;
        if (x >= n) return -1;
        let dist = new Array(n).fill(-1);
        let q = [];
        dist[0] = 0;
        q.push(0);
        while (q.length > 0) {
            let u = q.shift();
            if (u === x) return dist[u];
            for (let v of adj[u]) {
                if (dist[v] === -1) {
                    dist[v] = dist[u] + 1;
                    q.push(v);
                }
            }
        }
        return -1;
    }
}
```

### Python3
```python
class Solution:
    def nodeLevel(self, adj: list[list[int]], x: int) -> int:
        n = len(adj)
        if x >= n:
            return -1
        dist = [-1] * n
        from collections import deque
        q = deque()
        dist[0] = 0
        q.append(0)
        while q:
            u = q.popleft()
            if u == x:
                return dist[u]
            for v in adj[u]:
                if dist[v] == -1:
                    dist[v] = dist[u] + 1
                    q.append(v)
        return -1
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

Across all four languages the core idea stays the same.  

We first protect against an invalid x by checking whether it is outside the range of vertices.  

A distance array is created and filled with -1. This single array tells us both whether a node has been visited and what its level is.  

Node 0 is marked with distance 0 and pushed into the queue.  

The main loop runs while the queue still has nodes. We take the front node. If it happens to be x we can return its distance right away because BFS guarantees the first time we reach a node is via the shortest path.  

For every neighbor of the current node we check the distance array. If the neighbor still holds -1 it has never been visited. We set its distance to the current node’s distance plus one and push it into the queue.  

Because the graph is undirected and acyclic there is only one path from 0 to any reachable node, so we never need to update a distance that has already been written.  

If the loop ends without ever returning, x was never reached and we safely return -1.  

The only language-specific differences are how the queue and arrays are declared and how we iterate over the adjacency list. The logical flow remains identical in C++, Java, JavaScript and Python3.

## Examples

**Example 1**  
Input: adj = [[1, 2], [0, 3], [0, 4], [1], [2]], x = 4  

Graph looks like:  
0  
├── 1  
│   └── 3  
└── 2  
    └── 4  

BFS starts at 0 (level 0).  
Next level: 1 and 2 (level 1).  
Next level: 3 and 4 (level 2).  

When we reach 4 we return 2.

**Example 2**  
Input: adj = [[1, 2], [0, 3], [0, 5], [1], [6], [2], [4]], x = 4  

Node 4 belongs to a different connected component. BFS from 0 never visits 4, so the answer is -1.

**Example 3**  
Input: adj = [[1], [0, 2], [1]], x = 2  

Path: 0 → 1 → 2. Level of 2 is 2.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile with: `g++ -std=c++17 main.cpp -o main`  
3. Run with: `./main`

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile with: `javac Solution.java`  
3. Run with: `java Solution`

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js: `node solution.js`

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with: `python3 solution.py`

You will need to add a small driver that creates the adjacency list and calls the function with the desired value of x.

## Notes & Optimizations

- Early return when x is found saves a little work on large graphs.  
- Using a single distance array instead of a separate visited array reduces memory.  
- Because the graph is guaranteed to be acyclic we do not need any parent tracking to avoid revisiting.  
- If the problem ever allowed cycles we would still be correct with BFS, but we would need a proper visited array.  
- For extremely memory-tight environments the queue can be replaced by a simple array-based circular buffer, though the standard queue is already efficient enough under the given constraints.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
