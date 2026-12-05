# Count Strongly Connected Components - GeeksforGeeks Solution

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

You are given a directed graph with V vertices labeled from 0 to V-1. The graph is provided as an adjacency list. Your task is to count the number of strongly connected components (SCCs) present in the graph.

A strongly connected component is a maximal group of vertices where every vertex can reach every other vertex in the same group by following the directed edges.

The function should return a single integer — the total number of SCCs in the given directed graph.

## Constraints

- 1 ≤ number of vertices (adj.size()) ≤ 10^5
- 0 ≤ adj[i][j] < number of vertices
- The graph may contain cycles and multiple components
- Expected time complexity is linear in the size of the graph

## Intuition

When I first looked at the problem of counting strongly connected components, I realized a normal BFS or DFS for connected components would not work because the edges have direction. Just being able to go from A to B does not mean I can go back from B to A.

I remembered that the finishing times from a DFS give a useful order. If I reverse all the edges and then process the nodes in the reverse finishing order, each new DFS I start will exactly cover one strongly connected component. This two-pass idea (Kosaraju’s algorithm) felt like the most straightforward way to count SCCs correctly.

## Approach

I used Kosaraju’s algorithm, which works in two main passes.

In the first pass I run a DFS on the original graph and push every node onto a stack only after all its outgoing edges have been explored. This records the finishing order of the nodes.

Next I create the transpose of the graph by reversing every edge.

In the second pass I reset the visited array and process nodes by popping them from the stack. Every time I find an unvisited node I start a new DFS on the transpose graph and increment a counter. Each such DFS corresponds to one strongly connected component.

When the stack is empty the counter holds the total number of SCCs.

## Data Structures Used

- Adjacency list (vector of vectors / ArrayList of ArrayLists / list of lists) to store both the original graph and its transpose.
- Boolean visited array of size V to keep track of which nodes have already been processed in each pass.
- Stack (or list used as a stack) to store nodes in the order of their finishing times from the first DFS.
- Recursion stack (implicit) for the depth-first traversals.

These structures keep the solution simple and allow every node and edge to be processed a constant number of times.

## Operations & Behavior Summary

1. Perform a DFS on the original graph. After exploring all neighbors of a node, push the node onto a stack.
2. Build the transpose graph by creating a reverse edge for every original edge.
3. Clear the visited array.
4. While the stack is not empty, pop a node. If it has not been visited, start a DFS on the transpose graph from that node and increase the SCC count by one.
5. Return the final count once the stack is empty.

## Complexity

| Aspect              | Complexity   | Explanation |
|---------------------|--------------|-------------|
| Time Complexity     | O(V + E)     | Both DFS passes and the transpose construction visit every vertex and every edge a constant number of times. V is the number of vertices and E is the number of edges. |
| Space Complexity    | O(V + E)     | Space is used for the transpose graph, the visited array, the stack, and the recursion depth. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int countSCC(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> visited(V, false);
        stack<int> st;
        function<void(int)> dfs1 = [&](int u) {
            visited[u] = true;
            for (int v : adj[u]) {
                if (!visited[v]) dfs1(v);
            }
            st.push(u);
        };
        for (int i = 0; i < V; i++) {
            if (!visited[i]) dfs1(i);
        }
        vector<vector<int>> radj(V);
        for (int u = 0; u < V; u++) {
            for (int v : adj[u]) {
                radj[v].push_back(u);
            }
        }
        fill(visited.begin(), visited.end(), false);
        int count = 0;
        function<void(int)> dfs2 = [&](int u) {
            visited[u] = true;
            for (int v : radj[u]) {
                if (!visited[v]) dfs2(v);
            }
        };
        while (!st.empty()) {
            int u = st.top();
            st.pop();
            if (!visited[u]) {
                dfs2(u);
                count++;
            }
        }
        return count;
    }
};
```

### Java
```java
class Solution {
    public int countSCC(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] visited = new boolean[V];
        Stack<Integer> st = new Stack<>();
        for (int i = 0; i < V; i++) {
            if (!visited[i]) dfs1(i, adj, visited, st);
        }
        ArrayList<ArrayList<Integer>> radj = new ArrayList<>();
        for (int i = 0; i < V; i++) radj.add(new ArrayList<>());
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                radj.get(v).add(u);
            }
        }
        Arrays.fill(visited, false);
        int count = 0;
        while (!st.isEmpty()) {
            int u = st.pop();
            if (!visited[u]) {
                dfs2(u, radj, visited);
                count++;
            }
        }
        return count;
    }
    private void dfs1(int u, ArrayList<ArrayList<Integer>> adj, boolean[] visited, Stack<Integer> st) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (!visited[v]) dfs1(v, adj, visited, st);
        }
        st.push(u);
    }
    private void dfs2(int u, ArrayList<ArrayList<Integer>> radj, boolean[] visited) {
        visited[u] = true;
        for (int v : radj.get(u)) {
            if (!visited[v]) dfs2(v, radj, visited);
        }
    }
}
```

### JavaScript
```javascript
class Solution {
    countSCC(adj) {
        const V = adj.length;
        let visited = new Array(V).fill(false);
        const st = [];
        const dfs1 = (u) => {
            visited[u] = true;
            for (const v of adj[u]) {
                if (!visited[v]) dfs1(v);
            }
            st.push(u);
        };
        for (let i = 0; i < V; i++) {
            if (!visited[i]) dfs1(i);
        }
        const radj = Array.from({length: V}, () => []);
        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                radj[v].push(u);
            }
        }
        visited = new Array(V).fill(false);
        let count = 0;
        const dfs2 = (u) => {
            visited[u] = true;
            for (const v of radj[u]) {
                if (!visited[v]) dfs2(v);
            }
        };
        while (st.length) {
            const u = st.pop();
            if (!visited[u]) {
                dfs2(u);
                count++;
            }
        }
        return count;
    }
}
```

### Python3
```python
class Solution:
    def countSCC(self, adj):
        V = len(adj)
        visited = [False] * V
        stack = []
        def dfs1(u):
            visited[u] = True
            for v in adj[u]:
                if not visited[v]:
                    dfs1(v)
            stack.append(u)
        for i in range(V):
            if not visited[i]:
                dfs1(i)
        radj = [[] for _ in range(V)]
        for u in range(V):
            for v in adj[u]:
                radj[v].append(u)
        visited = [False] * V
        count = 0
        def dfs2(u):
            visited[u] = True
            for v in radj[u]:
                if not visited[v]:
                    dfs2(v)
        while stack:
            u = stack.pop()
            if not visited[u]:
                dfs2(u)
                count += 1
        return count
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is the same across all four languages; only the syntax for lists, stacks, and function definitions changes.

I begin by reading the number of vertices from the length of the adjacency list. I create a visited array of that size and an empty stack.

The first helper function marks a node as visited, recursively visits every unvisited neighbor, and only then pushes the current node onto the stack. Calling this helper for every unvisited node guarantees that the stack ends up holding all nodes ordered by finishing time.

I then build the transpose. For every edge u → v in the original graph I add the edge v → u in the new adjacency list. This reverse graph is essential because it turns the reachability relation around.

After resetting the visited array I start the second phase. I keep popping nodes from the stack. Whenever I pop a node that is still unvisited I launch a DFS on the transpose from that node and increase the answer by one. Because of the finishing-time order, each of these DFS calls covers exactly one strongly connected component and no more.

When the stack becomes empty I simply return the accumulated count. The same sequence of steps works in C++, Java, JavaScript, and Python3; only the way I declare vectors, ArrayLists, arrays, or lists changes.

## Examples

**Example 1**  
Input: adj = [[1], [2], [0, 3], [4], [3, 5], []]  
Output: 3  

Trace: The first DFS produces a finishing order that places nodes 0, 1, 2 later than 3 and 4. After reversing the edges, the second pass discovers three separate components: {0, 1, 2}, {3, 4}, and {5}.

**Example 2**  
Input: adj = [[1], [2], [0]]  
Output: 1  

Trace: Every node can reach every other node. The second DFS on the transpose starts only once and visits all three nodes, so the reg is 1.

**Example 3**  
Input: adj = [[], [], []]  
Output: 3  

Trace: Three isolated nodes. Each becomes its own strongly connected component, giving a count of 3.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o scc`.  
3. Run with `./scc` and supply the adjacency list through your preferred input method.

**Java**  
1. Place the Java class in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Save the code in a file named `scc.js`.  
2. Run with `node scc.js` (Node.js required).

**Python3**  
1. Save the code in a file named `scc.py`.  
2. Run with `python3 scc.py`.

In all cases you will need a small driver that builds the adjacency list and calls the `countSCC` method.

## Notes & Optimizations

- The solution handles graphs with self-loops and multiple edges correctly because the DFS simply marks a node visited once.
- For very deep recursion on large graphs (V up to 1e5) you may need to increase the recursion limit in Python or switch to an iterative stack-based DFS if stack overflow becomes an issue.
- Tarjan’s algorithm is an alternative that finds SCCs in a single pass, but Kosaraju’s two-pass version is often easier to implement and debug.
- The transpose graph is the only extra O(E) space; if memory is extremely tight you can avoid storing the transpose by carefully reusing the original lists, but that makes the code harder to read and is rarely necessary under the given constraints.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
