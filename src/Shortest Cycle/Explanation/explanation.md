# Shortest Cycle - GeeksforGeeks Solution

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

You are given an undirected graph with V vertices numbered from 0 to V-1. The graph is given as a 2D adjacency list called adj, where adj[i] contains all the vertices connected to vertex i.

Your task is to find the length of the shortest cycle in the graph. A cycle is a path that starts and ends at the same vertex without repeating any edge or vertex (except the start and end vertex). The length of a cycle is the number of edges in it.

If the graph has no cycle at all, return -1.

This is a classic shortest cycle in undirected graph problem that appears often in competitive programming and DSA interviews. The expected solution uses BFS from every node to detect the smallest cycle efficiently.

## Constraints

- 1 ≤ adj.size() ≤ 10³
- 0 ≤ adj[i][j] < adj.size()
- The graph does not contain self-loops or parallel edges.

## Intuition

A normal DFS cycle detection only tells us whether a cycle exists. It does not give us the length of the cycle, and it certainly does not guarantee the shortest one.

BFS explores the graph level by level. That means the first time we reach an already visited node that is not our parent, we have found a cycle. Because BFS always finds the shortest path from the start node, the cycle length we calculate from the distances is guaranteed to be the shortest cycle that touches the current start node.

By running BFS from every vertex and keeping the minimum cycle length we ever see, we can find the overall shortest cycle in the graph.

## Approach

We run a separate BFS from every vertex in the graph.

For each starting vertex we keep two arrays:
- dist[] – the distance (number of edges) from the start vertex to every other vertex
- parent[] – the parent of every vertex in the BFS tree

While exploring an edge from u to v:
- If v has never been visited, we set its distance and parent and push it into the queue.
- If v is already visited and v is not the parent of u, then the edge u–v closes a cycle. The length of that cycle is dist[u] + dist[v] + 1.

We keep a global variable that stores the smallest cycle length found so far. After trying every possible start vertex, if we never found a cycle we return -1, otherwise we return the minimum length.

This approach works because every cycle will be discovered when we start BFS from any of its vertices, and BFS guarantees the shortest path distances.

## Data Structures Used

- Adjacency list (given as input) – stores the undirected graph.
- Queue – used for BFS traversal.
- Distance array – stores the shortest distance from the current start vertex to every other vertex.
- Parent array – helps us ignore the tree edge that brought us to the current node so we do not treat it as a back edge.

All of these structures use O(V) extra space and are simple to implement in any language.

## Operations & Behavior Summary

1. Initialize the answer to a very large number.
2. For every possible start vertex from 0 to V-1:
   - Create dist and parent arrays filled with -1.
   - Set dist[start] = 0 and push start into the queue.
   - While the queue is not empty:
     - Take the front node u.
     - For every neighbor v of u:
       - If v is unvisited, set its distance and parent and enqueue it.
       - Else if v is not the parent of u, update the answer with dist[u] + dist[v] + 1.
3. After all BFS runs finish, if the answer is still the large number return -1, otherwise return the answer.

## Complexity

| Complexity Type     | Value          | Explanation                                                                 |
|---------------------|----------------|-----------------------------------------------------------------------------|
| Time Complexity     | O(V * (V + E)) | We start a BFS from each of the V vertices. Each BFS takes O(V + E) time.  |
| Space Complexity    | O(V)           | Distance array, parent array and the queue each use at most O(V) space.     |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int shortCycle(vector<vector<int>>& adj) {
        int n = adj.size();
        int ans = INT_MAX;
        for (int start = 0; start < n; start++) {
            vector<int> dist(n, -1);
            vector<int> parent(n, -1);
            queue<int> q;
            dist[start] = 0;
            q.push(start);
            while (!q.empty()) {
                int u = q.front();
                q.pop();
                for (int v : adj[u]) {
                    if (dist[v] == -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.push(v);
                    } else if (parent[u] != v) {
                        ans = min(ans, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return ans == INT_MAX ? -1 : ans;
    }
};
```

### Java
```java
class Solution {
    public int shortCycle(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int ans = Integer.MAX_VALUE;
        for (int start = 0; start < n; start++) {
            int[] dist = new int[n];
            int[] parent = new int[n];
            Arrays.fill(dist, -1);
            Arrays.fill(parent, -1);
            Queue<Integer> q = new LinkedList<>();
            dist[start] = 0;
            q.add(start);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (dist[v] == -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.add(v);
                    } else if (parent[u] != v) {
                        ans = Math.min(ans, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return ans == Integer.MAX_VALUE ? -1 : ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    shortCycle(adj) {
        let n = adj.length;
        let ans = Infinity;
        for (let start = 0; start < n; start++) {
            let dist = new Array(n).fill(-1);
            let parent = new Array(n).fill(-1);
            let q = [];
            dist[start] = 0;
            q.push(start);
            while (q.length > 0) {
                let u = q.shift();
                for (let v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.push(v);
                    } else if (parent[u] !== v) {
                        ans = Math.min(ans, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return ans === Infinity ? -1 : ans;
    }
}
```

### Python3
```python
class Solution:
    def shortCycle(self, adj: list[list[int]]) -> int:
        n = len(adj)
        ans = float('inf')
        for start in range(n):
            dist = [-1] * n
            parent = [-1] * n
            from collections import deque
            q = deque()
            dist[start] = 0
            q.append(start)
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        parent[v] = u
                        q.append(v)
                    elif parent[u] != v:
                        ans = min(ans, dist[u] + dist[v] + 1)
        return -1 if ans == float('inf') else ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is identical across all four languages. Here is the reasoning behind every important decision.

We first store the number of vertices in a variable n. This is simply the size of the adjacency list.

We create a variable ans and set it to a very large value (INT_MAX in C++, Integer.MAX_VALUE in Java, Infinity in JavaScript, float('inf') in Python). This way the first real cycle we find will automatically become the new answer.

We then loop over every possible start vertex. This is necessary because a small cycle might exist in a part of the graph that is far from a single starting point. Starting from every node guarantees we do not miss it.

Inside the loop we create two arrays of size n:
- dist is filled with -1 to mean “not visited yet”.
- parent is also filled with -1.

We put the start vertex into a queue and set its distance to 0. This is the classic BFS initialization.

While the queue is not empty we take the front node u. For every neighbor v of u we perform two checks:

1. If dist[v] is still -1, we have never seen v. We set dist[v] = dist[u] + 1, remember that we came from u (parent[v] = u), and push v into the queue. This is the normal tree-building step of BFS.

2. If dist[v] is already known and parent[u] is not equal to v, then the edge u–v is a back edge. The cycle is formed by the path from start to u, the path from start to v, and the single edge connecting them. Its length is therefore dist[u] + dist[v] + 1. We update ans if this value is smaller.

We carefully skip the case when v is the parent of u because that edge is the one we already used to reach u. Treating it as a cycle would be wrong.

After the BFS from the current start finishes we move to the next start vertex and repeat. When every start has been tried we check ans. If it is still the large initial value we return -1, otherwise we return the smallest cycle length we recorded.

The same logic is expressed with the syntax of each language, but the reasoning never changes.

## Examples

**Example 1**

Input:  
adj = [[5, 6], [5, 6, 4], [6, 3], [2, 4], [3, 1], [0, 1], [0, 1, 2]]

Possible cycles:  
0 → 5 → 1 → 6 → 0 (length 4)  
1 → 4 → 3 → 2 → 6 → 1 (length 5)

The shortest cycle has length 4.

**Example 2**

Input:  
adj = [[5, 6], [2, 4, 5, 6], [1, 6, 3], [2, 4], [1, 3], [0, 1], [0, 1, 2]]

Possible cycles:  
1 → 2 → 6 → 1 (length 3)  
1 → 2 → 3 → 4 → 1 (length 4)  
0 → 5 → 1 → 6 → 0 (length 4)

The shortest cycle has length 3.

In both cases the algorithm finds the smallest length by examining the back edges discovered during the multiple BFS runs.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named main.cpp.  
2. Compile with: g++ -std=c++17 main.cpp -o main  
3. Run with: ./main  
You will need to add a small driver that reads the adjacency list and prints the result.

**Java**  
1. Copy the Java solution into a file named Solution.java.  
2. Compile with: javac Solution.java  
3. Run with: java Solution  
Add a main method that builds the adjacency list and calls shortCycle.

**JavaScript**  
1. Copy the JavaScript solution into a file named solution.js.  
2. Run with: node solution.js  
Add a few lines at the bottom to create the adjacency list and print the answer.

**Python3**  
1. Copy the Python solution into a file named solution.py.  
2. Run with: python3 solution.py  
Add a small test harness that creates the adjacency list and prints the return value of shortCycle.

In all cases the function expects the adjacency list exactly as described in the problem statement.

## Notes & Optimizations

- The graph has no self-loops or multiple edges, so we do not need extra checks for those cases.
- Because the graph is undirected, every edge appears twice in the adjacency list. The parent array correctly handles this.
- The solution already matches the expected time complexity O(V*(V+E)). For the given constraints (V ≤ 1000) this is acceptable.
- An alternative approach using Floyd-Warshall can also find the shortest cycle, but it would be slower (O(V³)) and is not needed here.
- If the graph is disconnected, the multiple BFS starts still cover every component, so no extra handling is required.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
