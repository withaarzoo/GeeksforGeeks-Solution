# Count Paths Between Two Vertices - GeeksforGeeks Solution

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

You are given a Directed Acyclic Graph (DAG) with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list. You are also given two vertices u and v.

Your task is to count the total number of distinct paths that exist from vertex u to vertex v. If no path exists, return 0.

Because the number of paths can become very large, the final answer must be returned modulo 10^9 + 7.

This is a classic graph path counting problem that appears frequently on platforms like GeeksforGeeks and is useful for understanding dynamic programming on DAGs and topological ordering.

## Constraints

- 2 ≤ adj.size() ≤ 5 × 10^4
- 0 ≤ adj[i][j], u, v < adj.size()
- u ≠ v
- The given graph is a Directed Acyclic Graph (DAG)

## Intuition

The graph is a DAG, so it has no cycles. That single fact makes path counting safe and efficient.  

If I try a plain DFS or BFS without any memoization, I will recompute the same sub-paths many times and the solution will be too slow for 5 × 10^4 vertices.  

Because the graph is acyclic I can process the nodes in topological order. Once I know how many ways I can reach a node from u, I can safely push that count forward to all of its neighbors. This turns the problem into a simple linear pass after the topological sort.

## Approach

1. Compute the indegree of every node.  
2. Run Kahn’s algorithm (BFS-based topological sort) to obtain a valid ordering of the nodes.  
3. Create a dp array where dp[i] stores the number of ways to reach node i starting from u. Initialize dp[u] = 1.  
4. Walk through the nodes in topological order. For every node, add its current path count to each of its neighbors (modulo 10^9 + 7).  
5. After the pass finishes, dp[v] contains the required answer.

The whole process runs in linear time relative to the size of the graph and never risks stack overflow because it is completely iterative.

## Data Structures Used

- **Adjacency list** – already given; stores the directed edges.  
- **Indegree array** – integer array of size V used by Kahn’s algorithm.  
- **Queue** – holds nodes whose indegree has become zero during topological sorting.  
- **Topological order list** – stores the nodes in a valid processing order.  
- **DP array** – long integer array that accumulates the number of paths from u to every node.

## Operations & Behavior Summary

- Build indegrees by scanning every edge once.  
- Push all zero-indegree nodes into a queue.  
- While the queue is not empty, remove a node, append it to the topological list, and reduce the indegree of its neighbors.  
- Whenever a neighbor’s indegree reaches zero, enqueue it.  
- Initialize a dp array with zeros and set the starting node’s value to 1.  
- Process nodes in the topological order produced earlier.  
- For each outgoing edge, add the current node’s path count to the neighbor (with modulo).  
- Return the value stored at the destination vertex.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(V + E)   | Building indegrees, topological sort, and the final DP pass each take time linear in the number of vertices and edges. |
| Space Complexity  | O(V + E)   | Extra arrays for indegrees, the topological order, the DP values, and the queue; the adjacency list is already provided. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int countPaths(vector<vector<int>> &adj, int u, int v) {
        int n = adj.size();
        vector<int> indegree(n, 0);
        for (int i = 0; i < n; i++) {
            for (int nei : adj[i]) {
                indegree[nei]++;
            }
        }
        queue<int> q;
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.push(i);
        }
        vector<int> topo;
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            topo.push_back(node);
            for (int nei : adj[node]) {
                indegree[nei]--;
                if (indegree[nei] == 0) q.push(nei);
            }
        }
        const int MOD = 1e9 + 7;
        vector<long long> dp(n, 0);
        dp[u] = 1;
        for (int node : topo) {
            for (int nei : adj[node]) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return dp[v];
    }
};
```

### Java
```java
class Solution {
    public int countPaths(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        int[] indegree = new int[n];
        for (int i = 0; i < n; i++) {
            for (int nei : adj.get(i)) {
                indegree[nei]++;
            }
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.add(i);
        }
        ArrayList<Integer> topo = new ArrayList<>();
        while (!q.isEmpty()) {
            int node = q.poll();
            topo.add(node);
            for (int nei : adj.get(node)) {
                indegree[nei]--;
                if (indegree[nei] == 0) q.add(nei);
            }
        }
        int MOD = 1000000007;
        long[] dp = new long[n];
        dp[u] = 1;
        for (int node : topo) {
            for (int nei : adj.get(node)) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return (int) dp[v];
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @return {number}
 */

class Solution {
    countPaths(adj, u, v) {
        let n = adj.length;
        let indegree = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            for (let nei of adj[i]) {
                indegree[nei]++;
            }
        }
        let q = [];
        for (let i = 0; i < n; i++) {
            if (indegree[i] === 0) q.push(i);
        }
        let topo = [];
        while (q.length > 0) {
            let node = q.shift();
            topo.push(node);
            for (let nei of adj[node]) {
                indegree[nei]--;
                if (indegree[nei] === 0) q.push(nei);
            }
        }
        const MOD = 1e9 + 7;
        let dp = new Array(n).fill(0);
        dp[u] = 1;
        for (let node of topo) {
            for (let nei of adj[node]) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return dp[v];
    }
}
```

### Python3
```python
class Solution:
    def countPaths(self, adj: list[list[int]], u: int, v: int) -> int:
        n = len(adj)
        indegree = [0] * n
        for i in range(n):
            for nei in adj[i]:
                indegree[nei] += 1
        from collections import deque
        q = deque()
        for i in range(n):
            if indegree[i] == 0:
                q.append(i)
        topo = []
        while q:
            node = q.popleft()
            topo.append(node)
            for nei in adj[node]:
                indegree[nei] -= 1
                if indegree[nei] == 0:
                    q.append(nei)
        MOD = 10**9 + 7
        dp = [0] * n
        dp[u] = 1
        for node in topo:
            for nei in adj[node]:
                dp[nei] = (dp[nei] + dp[node]) % MOD
        return dp[v]
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

All four implementations follow the exact same logic; only the syntax of queues, lists and modulo arithmetic changes.

First we count how many edges point into each node. This gives us the indegree array that Kahn’s algorithm needs.

We then put every node that currently has indegree zero into a queue. These nodes have no prerequisites, so they can appear first in any topological order.

While the queue is not empty we repeatedly take a node out, record it in our topological list, and decrease the indegree of every neighbor. As soon as a neighbor’s indegree drops to zero we enqueue it. Because the graph is a DAG this process visits every node exactly once and produces a correct linear order.

After the topological order is ready we allocate a dp array of size V and set dp[u] = 1. This means there is one way to be at the starting vertex before we walk any edges.

We now walk through the nodes in the order we just computed. For each node we look at every outgoing edge and add the number of ways that reached the current node onto each neighbor. We always take the result modulo 10^9 + 7 so the numbers stay within a 32-bit or 64-bit integer.

When the loop finishes, the value stored at index v is exactly the number of distinct paths from u to v. If v was never reached, the value remains zero, which is the required answer for unreachable pairs.

The same sequence of steps is used in C++, Java, JavaScript and Python3. The only differences are the concrete types (vector vs ArrayList vs array, queue implementations, long vs BigInt handling of the modulo).

## Examples

**Example 1**  
Input: adj = [[1, 2, 4], [3, 4], [4], [2], []], u = 0, v = 4  

Paths found:  
0 → 4  
0 → 1 → 4  
0 → 2 → 4  
0 → 1 → 3 → 2 → 4  

Output: 4

**Example 2**  
Input: adj = [[1, 3], [2, 3], [3], []], u = 0, v = 3  

Paths found:  
0 → 3  
0 → 1 → 3  
0 → 1 → 2 → 3  

Output: 3

**Example 3 (no path)**  
If u and v belong to different weakly connected components of the DAG, the topological order still runs correctly and dp[v] stays 0, so the function returns 0.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main`. You will need to add a small driver that reads the adjacency list, u and v, then calls the solution method.

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` after adding a main method that builds the ArrayList of ArrayLists and prints the result.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with `node solution.js`. Add a few lines at the bottom that construct the adjacency list and call `countPaths`.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`. Add a driver that creates the list of lists and prints the returned value.

In every language you only need to feed the adjacency list, the source vertex u and the destination vertex v to the provided method.

## Notes & Optimizations

- The solution assumes the input really is a DAG. If a cycle exists, Kahn’s algorithm will not produce a complete topological order and the answer will be incorrect.  
- Using a recursive DFS with memoization also works and is shorter, but a deep chain of 5 × 10^4 nodes can overflow the call stack in some judges. The iterative topological approach avoids that risk completely.  
- The modulo operation is applied after every addition so intermediate values never exceed the size of a 64-bit integer.  
- If the problem constraints ever grow larger, the same linear algorithm still remains optimal because every edge must be examined at least once.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
