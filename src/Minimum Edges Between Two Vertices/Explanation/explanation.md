# Minimum Edges Between Two Vertices - GeeksforGeeks Solution

## Table of Contents
- [Problem Summary](#problem-summary)
- [Constraints](#constraints)
- [Intuition](#intuition)
- [Approach](#approach)
- [Data Structures Used](#data-structures-used)
- [Operations &amp; Behavior Summary](#operations--behavior-summary)
- [Complexity](#complexity)
- [Multi-language Solutions](#multi-language-solutions)
  - [C++](#c)
  - [Java](#java)
  - [JavaScript](#javascript)
  - [Python3](#python3)
- [Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)](#step-by-step-detailed-explanation-c-java-javascript-python3)
- [Examples](#examples)
- [How to Use / Run Locally](#how-to-use--run-locally)
- [Notes &amp; Optimizations](#notes--optimizations)
- [Author](#author)

## Problem Summary

You are given an undirected graph in the form of an adjacency list. Two vertices u and v are also given. The task is to find the minimum number of edges that lie on any path connecting u to v.

If there is no path at all between the two vertices, the answer should be -1.

This is a classic shortest-path problem on an unweighted undirected graph. Because every edge has the same weight of 1, the minimum number of edges is exactly the length of the shortest path.

## Constraints

- 1 ≤ number of vertices (adj.size()) ≤ 10<sup>5</sup>
- 0 ≤ every neighbour index, u, and v &lt; number of vertices
- The graph is undirected and may contain multiple components

These limits mean any solution slower than linear time will not pass.

## Intuition

The moment I saw that every edge costs the same, I knew BFS was the right tool. BFS explores the graph layer by layer. The first time it reaches the target vertex, that layer number is the smallest possible number of edges.

DFS can also find a path, but it does not guarantee the shortest one. Dijkstra would work but is unnecessary overhead for an unweighted graph. So the natural choice is a simple BFS starting from u.

## Approach

1. Handle the easy case first: if u and v are the same vertex, return 0.
2. Create a distance array filled with -1 and a visited array filled with false.
3. Push the starting vertex u into a queue, mark it visited, and set its distance to 0.
4. While the queue is not empty:
   - Take the front vertex.
   - Look at every neighbour that has not been visited yet.
   - For each such neighbour, set its distance to current distance + 1, mark it visited, and push it into the queue.
   - The instant the target v is reached, return its distance.
5. If the queue becomes empty without ever seeing v, return -1.

Because BFS never revisits a node, every node and every edge is processed at most once.

## Data Structures Used

- Queue – holds the vertices waiting to be processed in FIFO order so that closer vertices are always handled first.
- Distance array – stores how many edges were used to reach each vertex from u.
- Visited array – prevents a vertex from being processed more than once and keeps the algorithm linear.

## Operations &amp; Behavior Summary

- Initialise distance and visited arrays.
- Seed the BFS with the source vertex.
- Repeatedly expand the frontier one level at a time.
- Record the distance of every newly discovered vertex.
- Early-exit as soon as the target is discovered.
- Fall through to -1 only when the whole reachable component has been explored.

## Complexity

| Complexity       | Value     | Explanation                                                                 |
|------------------|-----------|-----------------------------------------------------------------------------|
| Time Complexity  | O(V + E)  | Every vertex and every edge is examined a constant number of times.         |
| Space Complexity | O(V)      | The queue, distance array and visited array each need space proportional to the number of vertices. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minEdges(vector<vector<int>>& adj, int u, int v) {
        int n = adj.size();
        if (u == v) return 0;
        vector<int> dist(n, -1);
        vector<bool> vis(n, false);
        queue<int> q;
        q.push(u);
        vis[u] = true;
        dist[u] = 0;
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            for (int nei : adj[node]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei == v) return dist[nei];
                    q.push(nei);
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
    public int minEdges(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        if (u == v) return 0;
        int[] dist = new int[n];
        boolean[] vis = new boolean[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        q.add(u);
        vis[u] = true;
        dist[u] = 0;
        while (!q.isEmpty()) {
            int node = q.poll();
            for (int nei : adj.get(node)) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei == v) return dist[nei];
                    q.add(nei);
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
 * @param {number} u
 * @param {number} v
 * @returns {number}
 */

class Solution {
    minEdges(adj, u, v) {
        const n = adj.length;
        if (u === v) return 0;
        const dist = new Array(n).fill(-1);
        const vis = new Array(n).fill(false);
        const q = [];
        q.push(u);
        vis[u] = true;
        dist[u] = 0;
        while (q.length > 0) {
            const node = q.shift();
            for (const nei of adj[node]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei === v) return dist[nei];
                    q.push(nei);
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
    def minEdges(self, adj: list[list[int]], u: int, v: int) -> int:
        n = len(adj)
        if u == v:
            return 0
        dist = [-1] * n
        vis = [False] * n
        from collections import deque
        q = deque()
        q.append(u)
        vis[u] = True
        dist[u] = 0
        while q:
            node = q.popleft()
            for nei in adj[node]:
                if not vis[nei]:
                    vis[nei] = True
                    dist[nei] = dist[node] + 1
                    if nei == v:
                        return dist[nei]
                    q.append(nei)
        return -1
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical in every language.

First the code checks whether the two vertices are the same. Returning 0 immediately avoids unnecessary work and handles a common edge case cleanly.

Two arrays of size equal to the number of vertices are created. One tracks distance, the other tracks visitation. Both are initialised so that every vertex starts as “unseen”.

The source vertex is placed in the queue and marked as visited with distance zero. This is the starting point of the search.

Inside the main loop the front vertex is removed. For each of its neighbours the code asks: “Have I seen this neighbour before?” If the answer is no, the neighbour is marked visited, its distance is set to one more than the current vertex’s distance, and it is pushed onto the queue.

The moment the target vertex is processed this way, the recorded distance is returned. Because BFS expands level by level, that distance is guaranteed to be minimal.

If the queue empties without the target ever appearing, the two vertices lie in different connected components, so -1 is returned.

The only language-specific differences are syntactic: how queues and arrays are declared, how neighbours are iterated, and how early returns are written. The algorithmic steps stay exactly the same.

## Examples

**Example 1**

Input:  
adj = [[1], [0, 2], [1, 3], [2, 4, 5], [3, 5], [4, 3]]  
u = 2, v = 5

The BFS starts at 2.  
Level 1 reaches 1 and 3.  
Level 2 reaches 0, 4 and 5.  
When 5 is discovered its distance is 2, which is returned.

**Example 2**

Input:  
adj = [[2, 3], [2], [1, 0], [0], [5], [4]]  
u = 1, v = 5

BFS from 1 reaches 2, then 0 and 3. No path ever reaches the component that contains 4 and 5, so the answer is -1.

**Example 3**

Input:  
adj = [[], []]  
u = 0, v = 0

u and v are identical, so the answer is 0 without starting a search.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` after adding a small driver that builds the adjacency list and calls the function.

**Java**  
1. Place the class inside a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Write a short main method that constructs the ArrayList of ArrayLists and prints the result of `minEdges`.

**JavaScript**  
1. Save the code in `solution.js`.  
2. Run with Node: `node solution.js`.  
3. Add a few console.log statements that feed sample adjacency lists to the method.

**Python3**  
1. Save the code in `solution.py`.  
2. Run with `python3 solution.py`.  
3. Under the class definition add a small test harness that builds the list of lists and prints the returned value.

In every language remember to include the necessary headers or import statements for queues and arrays.

## Notes &amp; Optimizations

- The early return when u equals v is cheap and removes a special case later.
- Using a visited array instead of checking the distance array keeps the code clearer and still O(V + E).
- For extremely large graphs the constant factors of the language runtime matter more than asymptotic improvements; the algorithm itself is already optimal.
- An alternative recursive DFS with depth tracking is possible but requires extra care to prune longer paths and usually runs slower in practice.
- The same BFS skeleton works for any unweighted shortest-path problem; only the graph representation needs to change.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
