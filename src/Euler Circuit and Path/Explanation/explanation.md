# Euler Circuit and Path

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

You are given an undirected graph in the form of an adjacency list. Your task is to check whether the graph contains an Eulerian Circuit, an Eulerian Path, or neither.

An Eulerian Path is a trail that visits every edge of the graph exactly once. An Eulerian Circuit is a special Eulerian Path that starts and ends at the same vertex.

The function should return:
- 2 if the graph has an Eulerian Circuit
- 1 if the graph has an Eulerian Path but not a Circuit
- 0 if it has neither

This is a classic graph theory problem that appears frequently in competitive programming contests and DSA interviews under the topic of Eulerian paths and circuits.

## Constraints

- 1 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j] < adj.size()

The graph can be large, so any solution must run in linear time relative to the number of vertices and edges.

## Intuition

When I first looked at this problem I remembered the classic handshaking rules for undirected graphs. For a graph to have an Eulerian Circuit every vertex must have even degree. For an Eulerian Path the number of odd-degree vertices must be exactly zero or two.

That observation alone is not enough. The edges must also form a single connected component (we can ignore isolated vertices that have no edges). So the natural plan is: count the odd-degree vertices, then verify that all vertices with positive degree belong to the same connected component.

## Approach

First I walk through the adjacency list and record the degree of every vertex. While doing that I also count how many vertices have odd degree and I remember one vertex that actually has edges. That vertex will be the starting point for a connectivity check.

If more than two vertices have odd degree I can stop immediately and return 0.

Otherwise I run a depth-first search (or breadth-first search) from the remembered vertex and mark every reachable vertex. After the traversal finishes I scan the graph again. Any vertex that still has a positive degree but was never visited means the graph is disconnected, so the answer is 0.

If the connectivity check passes, I simply look at the odd-degree count:
- zero odd-degree vertices → return 2 (Eulerian Circuit)
- exactly two odd-degree vertices → return 1 (Eulerian Path)

This covers all the classic conditions for undirected Eulerian paths and circuits in linear time.

## Data Structures Used

- Adjacency list (given) – stores the undirected graph
- Degree array – integer array of size V to store the degree of each vertex
- Visited array – boolean array of size V to mark vertices during the connectivity check
- Stack (or recursion stack) – used for iterative DFS so we stay safe with large graphs

These structures are chosen because they give O(1) access and keep total extra memory linear in the number of vertices.

## Operations & Behavior Summary

1. Compute degree of every vertex and count how many have odd degree.
2. Early exit if more than two odd-degree vertices exist.
3. Handle the special case of a graph with no edges at all (return 2).
4. Run DFS from any vertex that has edges and mark the entire reachable component.
5. Verify that every non-isolated vertex was visited.
6. Decide the final answer from the odd-degree count.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(V + E)   | We examine every vertex and every edge a constant number of times while computing degrees and performing DFS. |
| Space Complexity  | O(V)       | Extra space is needed only for the degree array, visited array, and the DFS stack. |

V is the number of vertices and E is the total number of edges in the graph.

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int isEulerCircuit(vector<vector<int>>& adj) {
        int n = adj.size();
        vector<int> deg(n);
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            deg[i] = adj[i].size();
            if (deg[i] & 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start == -1) return 2;
        vector<bool> vis(n, false);
        stack<int> st;
        st.push(start);
        vis[start] = true;
        while (!st.empty()) {
            int u = st.top(); st.pop();
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd == 0 ? 2 : 1;
    }
};
```

### Java
```java
class Solution {
    public int isEulerCircuit(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] deg = new int[n];
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            deg[i] = adj.get(i).size();
            if ((deg[i] & 1) == 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start == -1) return 2;
        boolean[] vis = new boolean[n];
        Stack<Integer> st = new Stack<>();
        st.push(start);
        vis[start] = true;
        while (!st.isEmpty()) {
            int u = st.pop();
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd == 0 ? 2 : 1;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @return {number}
 */

class Solution {

    isEulerCircuit(adj) {
        let n = adj.length;
        let deg = new Array(n);
        let odd = 0, start = -1;
        for (let i = 0; i < n; i++) {
            deg[i] = adj[i].length;
            if (deg[i] & 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start === -1) return 2;
        let vis = new Array(n).fill(false);
        let st = [start];
        vis[start] = true;
        while (st.length) {
            let u = st.pop();
            for (let v of adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (let i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd === 0 ? 2 : 1;
    }
}
```

### Python3
```python
class Solution:
	def isEulerCircuit(self, adj):
		n = len(adj)
		deg = [0] * n
		odd = 0
		start = -1
		for i in range(n):
			deg[i] = len(adj[i])
			if deg[i] & 1:
				odd += 1
			if deg[i] > 0:
				start = i
		if odd > 2:
			return 0
		if start == -1:
			return 2
		vis = [False] * n
		st = [start]
		vis[start] = True
		while st:
			u = st.pop()
			for v in adj[u]:
				if not vis[v]:
					vis[v] = True
					st.append(v)
		for i in range(n):
			if deg[i] > 0 and not vis[i]:
				return 0
		return 2 if odd == 0 else 1
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages, so the reasoning below applies to each of them.

I begin by reading the size of the adjacency list; that gives me the number of vertices V. I allocate a degree array of length V and initialize an odd-degree counter to zero. I also keep a variable that will store any vertex that has at least one edge.

In a single pass over the adjacency list I set deg[i] = length of adj[i]. If that length is odd I increase the counter. If the length is greater than zero I remember the current vertex as a possible start point for DFS.

After the pass I check the odd-degree counter. More than two odd vertices means an Eulerian path is impossible, so I return 0 right away.

If no vertex had any edges, the graph is empty of edges. By definition an empty graph is considered to have an Eulerian Circuit, so I return 2.

Otherwise I allocate a visited array of size V, all set to false, and push the remembered start vertex onto a stack (or call a recursive DFS). While the stack is not empty I pop a vertex and look at every neighbor. Any unvisited neighbor is marked and pushed. This explores the whole connected component that contains the start vertex.

When the search finishes I scan every vertex one more time. If I find a vertex that still has positive degree but was never marked visited, the graph contains more than one non-trivial component and I return 0.

If every non-isolated vertex was reached, the only remaining decision is based on the odd-degree count:
- 0 odd degrees → Eulerian Circuit → return 2
- 2 odd degrees → Eulerian Path → return 1

The same sequence of decisions is expressed in C++, Java, JavaScript and Python3 with only the usual language-specific differences in array/list syntax and stack usage.

## Examples

**Example 1**

Input: adj = [[1, 2], [0, 2], [0, 1]]

The graph is a triangle. Every vertex has degree 2 (even). The single connected component contains all three vertices.  
Output: 2  
(There is an Eulerian Circuit, for example 1 → 2 → 0 → 1)

**Example 2**

Input: adj = [[1, 2], [0], [0]]

Vertex 0 has degree 2, vertices 1 and 2 have degree 1. Exactly two odd-degree vertices and the graph is connected.  
Output: 1  
(There is an Eulerian Path 1 → 0 → 2)

**Example 3**

Input: a graph with three vertices of odd degree  
Output: 0  
(More than two odd-degree vertices makes both an Eulerian Path and an Eulerian Circuit impossible)

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o euler`.  
3. Run with `./euler` (you will need to add a small driver that builds the adjacency list and calls the function).

**Java**  
1. Place the Java class in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Write a short main method that constructs an `ArrayList<ArrayList<Integer>>` and prints the result of `isEulerCircuit`.

**JavaScript**  
1. Save the code in a file named `euler.js`.  
2. Run with Node: `node euler.js`.  
3. Add a few lines at the bottom that create a sample adjacency list and call the method.

**Python3**  
1. Save the code in a file named `euler.py`.  
2. Run with `python3 euler.py`.  
3. Add a small test harness that builds a list-of-lists and prints the return value.

In each language you only need to supply a valid adjacency list; the function itself does the rest.

## Notes & Optimizations

- Isolated vertices (degree 0) are deliberately ignored during the connectivity check. This is correct because they do not affect the existence of an Eulerian path or circuit.
- Recursive DFS can cause stack-overflow on graphs with long paths when V reaches 10^5. The iterative stack version shown above avoids that risk.
- The same algorithm works for multigraphs as long as the adjacency list correctly reflects multiple edges.
- If the problem later asks for the actual path or circuit instead of just the existence flag, Hierholzer’s algorithm can be added on top of the same degree and connectivity checks.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
