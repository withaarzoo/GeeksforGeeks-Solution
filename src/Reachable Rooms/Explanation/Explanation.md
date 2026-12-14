# Reachable Rooms - GeeksforGeeks Solution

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

You are given a directed graph with `n` rooms and a list of one-way gates. Each gate is a pair that shows you can go from one room to another room.

The task is to count how many rooms can be reached from every other room. In other words, for a room `x` to be counted, there must be a path (direct or through other rooms) from every room to `x`.

If no such room exists, the answer is 0.

This is a classic graph problem that appears in many competitive programming contests under names like “rooms reachable from all nodes” or “nodes reachable from every other node in a directed graph”.

## Constraints

- `2 ≤ n ≤ 2 * 10^4`
- `1 ≤ gates.size() ≤ 2 * 10^5`
- `1 ≤ gates[i][j] ≤ n`
- Each gate has exactly two values

The limits force an efficient solution. Anything slower than linear time will time out.

## Intuition

The first useful observation is that rooms that can reach each other should be treated as a group. If two rooms form a cycle, anything that can reach one of them can reach both.

This points straight to strongly connected components (SCCs). Once you collapse every SCC into a single super-node, the original graph becomes a directed acyclic graph (DAG).

In that DAG the only rooms that can be reached from every other room are the rooms that belong to the unique sink component (the only component with no outgoing edges). If there is more than one sink, or no sink at all, the answer is zero.

## Approach

1. Build the original adjacency list and the reversed adjacency list.
2. Run a DFS on the original graph and record the finishing order of every node.
3. Process the nodes in reverse finishing order on the reversed graph. Each DFS tree discovered this way is one strongly connected component.
4. Assign every room an SCC id.
5. Count the out-degree of every SCC by looking only at edges that go between different components.
6. If exactly one SCC has out-degree zero, count how many rooms belong to that SCC and return the count.
7. Otherwise return 0.

This is the classic Kosaraju method for finding SCCs, followed by a simple check on the condensation graph.

## Data Structures Used

- Two adjacency lists (original and reversed) to store the directed edges.
- A boolean visited array for the first DFS.
- A list that stores the finishing order of nodes.
- An integer array that stores the component id of every room.
- An integer array that stores the out-degree of each SCC.

These structures give constant-time edge traversal and keep the overall complexity linear.

## Operations & Behavior Summary

- First DFS walk: mark nodes visited and push them onto the order list after all their descendants finish.
- Second DFS walk (on the reverse graph): assign the same component id to every node reachable in the current tree.
- Edge scan: for every original edge, if the two ends belong to different components, increase the out-degree of the source component.
- Final check: count zero-out-degree components. Only when the count is exactly one do we return the size of that component.

## Complexity

| Type              | Complexity   | Explanation                                      |
|-------------------|--------------|--------------------------------------------------|
| Time Complexity   | O(n + m)     | Two DFS passes plus one edge scan. n = rooms, m = gates |
| Space Complexity  | O(n + m)     | Adjacency lists, visited array, order list, component ids |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int reachableRooms(int n, vector<vector<int>>& gates) {
        vector<vector<int>> adj(n + 1), radj(n + 1);
        for (auto &g : gates) {
            int u = g[0], v = g[1];
            adj[u].push_back(v);
            radj[v].push_back(u);
        }
        vector<bool> vis(n + 1, false);
        vector<int> order;
        function<void(int)> dfs1 = [&](int u) {
            vis[u] = true;
            for (int v : adj[u]) if (!vis[v]) dfs1(v);
            order.push_back(u);
        };
        for (int i = 1; i <= n; i++) if (!vis[i]) dfs1(i);
        vector<int> comp(n + 1, -1);
        int cid = 0;
        function<void(int, int)> dfs2 = [&](int u, int c) {
            comp[u] = c;
            for (int v : radj[u]) if (comp[v] == -1) dfs2(v, c);
        };
        for (int i = n - 1; i >= 0; i--) {
            int u = order[i];
            if (comp[u] == -1) dfs2(u, cid++);
        }
        vector<int> outdeg(cid, 0);
        for (int u = 1; u <= n; u++) {
            for (int v : adj[u]) {
                if (comp[u] != comp[v]) outdeg[comp[u]]++;
            }
        }
        int sinks = 0, sinkId = -1;
        for (int i = 0; i < cid; i++) {
            if (outdeg[i] == 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks != 1) return 0;
        int cnt = 0;
        for (int i = 1; i <= n; i++) if (comp[i] == sinkId) cnt++;
        return cnt;
    }
};
```

### Java
```java
class Solution {
    int reachableRooms(int n, int gates[][]) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> radj = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            adj.add(new ArrayList<>());
            radj.add(new ArrayList<>());
        }
        for (int[] g : gates) {
            int u = g[0], v = g[1];
            adj.get(u).add(v);
            radj.get(v).add(u);
        }
        boolean[] vis = new boolean[n + 1];
        List<Integer> order = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (!vis[i]) dfs1(i, adj, vis, order);
        }
        int[] comp = new int[n + 1];
        Arrays.fill(comp, -1);
        int cid = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (comp[u] == -1) {
                dfs2(u, cid, radj, comp);
                cid++;
            }
        }
        int[] outdeg = new int[cid];
        for (int u = 1; u <= n; u++) {
            for (int v : adj.get(u)) {
                if (comp[u] != comp[v]) outdeg[comp[u]]++;
            }
        }
        int sinks = 0, sinkId = -1;
        for (int i = 0; i < cid; i++) {
            if (outdeg[i] == 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks != 1) return 0;
        int cnt = 0;
        for (int i = 1; i <= n; i++) if (comp[i] == sinkId) cnt++;
        return cnt;
    }
    void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }
    void dfs2(int u, int c, List<List<Integer>> radj, int[] comp) {
        comp[u] = c;
        for (int v : radj.get(u)) if (comp[v] == -1) dfs2(v, c, radj, comp);
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number[][]} gates
 * @return {number}
 */

class Solution {
    reachableRooms(n, gates) {
        const adj = Array.from({length: n + 1}, () => []);
        const radj = Array.from({length: n + 1}, () => []);
        for (const [u, v] of gates) {
            adj[u].push(v);
            radj[v].push(u);
        }
        const vis = new Array(n + 1).fill(false);
        const order = [];
        const dfs1 = (u) => {
            vis[u] = true;
            for (const v of adj[u]) if (!vis[v]) dfs1(v);
            order.push(u);
        };
        for (let i = 1; i <= n; i++) if (!vis[i]) dfs1(i);
        const comp = new Array(n + 1).fill(-1);
        let cid = 0;
        const dfs2 = (u, c) => {
            comp[u] = c;
            for (const v of radj[u]) if (comp[v] === -1) dfs2(v, c);
        };
        for (let i = order.length - 1; i >= 0; i--) {
            const u = order[i];
            if (comp[u] === -1) {
                dfs2(u, cid);
                cid++;
            }
        }
        const outdeg = new Array(cid).fill(0);
        for (let u = 1; u <= n; u++) {
            for (const v of adj[u]) {
                if (comp[u] !== comp[v]) outdeg[comp[u]]++;
            }
        }
        let sinks = 0, sinkId = -1;
        for (let i = 0; i < cid; i++) {
            if (outdeg[i] === 0) {
                sinks++;
                sinkId = i;
            }
        }
        if (sinks !== 1) return 0;
        let cnt = 0;
        for (let i = 1; i <= n; i++) if (comp[i] === sinkId) cnt++;
        return cnt;
    }
}
```

### Python3
```python
class Solution:
    def reachableRooms(self, n: int, gates: list[list[int]]) -> int:
        adj = [[] for _ in range(n + 1)]
        radj = [[] for _ in range(n + 1)]
        for u, v in gates:
            adj[u].append(v)
            radj[v].append(u)
        vis = [False] * (n + 1)
        order = []
        def dfs1(u):
            vis[u] = True
            for v in adj[u]:
                if not vis[v]:
                    dfs1(v)
            order.append(u)
        for i in range(1, n + 1):
            if not vis[i]:
                dfs1(i)
        comp = [-1] * (n + 1)
        cid = 0
        def dfs2(u, c):
            comp[u] = c
            for v in radj[u]:
                if comp[v] == -1:
                    dfs2(v, c)
        for u in reversed(order):
            if comp[u] == -1:
                dfs2(u, cid)
                cid += 1
        outdeg = [0] * cid
        for u in range(1, n + 1):
            for v in adj[u]:
                if comp[u] != comp[v]:
                    outdeg[comp[u]] += 1
        sinks = 0
        sink_id = -1
        for i in range(cid):
            if outdeg[i] == 0:
                sinks += 1
                sink_id = i
        if sinks != 1:
            return 0
        return sum(1 for i in range(1, n + 1) if comp[i] == sink_id)
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages. Only the syntax changes.

First we create two adjacency lists. One stores the given directed edges, the other stores the same edges reversed. The reverse graph is required by Kosaraju’s second pass.

We then perform a depth-first search on the original graph. Whenever a node finishes (all its children have been explored), we record it in a finishing-order list. This gives us the classic post-order needed for the second pass.

Next we process the finishing-order list from the end to the beginning. For every node that has not yet received a component id we start a new DFS on the reverse graph. All nodes reached by this DFS belong to the same strongly connected component, so we stamp them with the current component counter and then increase the counter.

After both DFS passes every room has a valid component id and we know how many SCCs exist.

We now build the condensation graph’s out-degrees. We walk through every original edge. If the two endpoints have different component ids we increase the out-degree of the source component. Edges that stay inside the same component are ignored.

Finally we count how many components have out-degree zero. If that count is not exactly one we return 0. If it is exactly one we simply count the rooms that belong to that unique sink component and return the count.

Edge cases such as a single SCC (the whole graph is strongly connected) or a graph with multiple sinks are handled automatically by the final check.

## Examples

**Example 1**

Input:  
n = 5  
gates = [[1, 2], [2, 3], [3, 4], [4, 3], [5, 4]]

Output: 2

Rooms 3 and 4 form a cycle and are the unique sink. Every other room can reach this cycle, so both rooms are reachable from all rooms.

**Example 2**

Input:  
n = 2  
gates = [[1, 2]]

Output: 1

Room 2 is the unique sink. Room 1 can reach it, but room 2 cannot reach room 1. Therefore only one room qualifies.

**Example 3**

Input:  
n = 3  
gates = [[1, 2], [2, 3], [3, 1]]

Output: 3

The whole graph is one strongly connected component, so every room is reachable from every other room.

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`. Compile with:  
`g++ -std=c++17 main.cpp -o main`  
Run with:  
`./main`

**Java**  
Save the code in a file named `Solution.java`. Compile with:  
`javac Solution.java`  
Run with:  
`java Solution`

**JavaScript**  
Save the code in a file named `solution.js`. Run with:  
`node solution.js`

**Python3**  
Save the code in a file named `solution.py`. Run with:  
`python3 solution.py`

In each language you will need to add a small driver that reads `n` and the gates list, calls the function, and prints the result. The function itself is ready to use.

## Notes & Optimizations

- The solution runs in linear time, which is optimal for this problem size.
- Recursion depth can become an issue for very large graphs in languages with limited stack size. An iterative version of the DFS can be written if needed.
- Tarjan’s algorithm is an alternative way to find SCCs in a single pass. The overall idea (unique sink component) stays the same.
- If the graph is already known to be a DAG, the SCC step can be skipped and the answer reduces to counting nodes with out-degree zero that are reachable from every source. In the general case the SCC approach is safer.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
