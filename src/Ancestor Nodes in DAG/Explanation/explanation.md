# Ancestor Nodes in DAG - GeeksforGeeks Solution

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

We are given a Directed Acyclic Graph (DAG) with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list `adj`, where `adj[u]` contains all nodes that can be reached directly from node `u`.

The task is to return a 2D list that contains all ancestors of every node. For each node, the list of its ancestors must be sorted in ascending order.

A node `u` is called an ancestor of node `v` if there is a directed path from `u` to `v` in the graph. In other words, we need every node that can reach a given node.

This is a classic GeeksforGeeks problem that tests understanding of DAGs, reachability, and reverse-graph techniques.

## Constraints

- 1 ≤ adj.size() ≤ 10³
- 0 ≤ adj[i][j] < adj.size()
- The graph is a Directed Acyclic Graph (no cycles)

## Intuition

The adjacency list gives us outgoing edges. If I start a search from a node, I will find its descendants, not its ancestors.

To find ancestors I need the opposite direction. The simple observation is: reverse every every edge. Now the nodes that can reach a given node become the nodes that are reachable from it in the reversed graph.

Because the original graph is a DAG, the reversed graph is also a DAG, so DFS or BFS will never loop. With V up to 1000 this approach stays comfortably inside the expected time limits.

## Approach

1. Build the reverse adjacency list. For every edge u → v in the original graph, add an edge v → u in the reverse graph.
2. Create an empty answer list of size V.
3. For every node i from 0 to V-1:
   - Run a DFS (or BFS) on the reverse graph starting from i.
   - Collect every node that is reached during this search. These are exactly the ancestors of i.
   - Sort the collected list in ascending order and store it in the answer.
4. Return the answer list.

This method is straightforward, works for any DAG, and matches the expected complexity.

## Data Structures Used

- **Reverse adjacency list** – a vector/list of lists that stores the parent of each node. Chosen because it turns the ancestor problem into a simple reachability problem.
- **Visited array** – a boolean array of size V used during each DFS so that every ancestor is collected only once.
- **Temporary list** – stores the ancestors found for the current node before sorting.
- **Answer 2D list** – stores the final sorted ancestor lists for every node.

## Operations & Behavior Summary

- First pass: convert the original adjacency list into its reverse form.
- Outer loop: pick each node as a starting point.
- Inner DFS: mark nodes visited and collect every reachable node in the reverse graph.
- After DFS finishes: sort the collected nodes and place them into the answer.
- The process is repeated independently for every node so that each gets its own complete ancestor set.

## Complexity

| Type              | Complexity       | Explanation                                                                 |
|-------------------|------------------|-----------------------------------------------------------------------------|
| Time Complexity   | O(V × (V + E))  | For each of the V nodes we may traverse the entire reverse graph once.     |
| Space Complexity  | O(V²)           | The answer itself can store up to V ancestors for each of the V nodes. Extra space for the reverse graph and visited arrays is O(V + E). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<vector<int>> findAncestors(vector<vector<int>> &adj) {
        int V = adj.size();
        vector<vector<int>> rev(V);
        for (int u = 0; u < V; u++) {
            for (int v : adj[u]) {
                rev[v].push_back(u);
            }
        }
        vector<vector<int>> ans(V);
        for (int i = 0; i < V; i++) {
            vector<bool> vis(V, false);
            vector<int> temp;
            function<void(int)> dfs = [&](int node) {
                vis[node] = true;
                for (int nei : rev[node]) {
                    if (!vis[nei]) {
                        temp.push_back(nei);
                        dfs(nei);
                    }
                }
            };
            dfs(i);
            sort(temp.begin(), temp.end());
            ans[i] = temp;
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<ArrayList<Integer>> findAncestors(
        ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                rev.get(v).add(u);
            }
        }
        ArrayList<ArrayList<Integer>> ans = new ArrayList<>();
        for (int i = 0; i < V; i++) ans.add(new ArrayList<>());
        for (int i = 0; i < V; i++) {
            boolean[] vis = new boolean[V];
            ArrayList<Integer> temp = new ArrayList<>();
            dfs(i, rev, vis, temp);
            Collections.sort(temp);
            ans.set(i, temp);
        }
        return ans;
    }
    private void dfs(int node, ArrayList<ArrayList<Integer>> rev,
                     boolean[] vis, ArrayList<Integer> temp) {
        vis[node] = true;
        for (int nei : rev.get(node)) {
            if (!vis[nei]) {
                temp.add(nei);
                dfs(nei, rev, vis, temp);
            }
        }
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @returns {number[][]}
 */

class Solution {
    findAncestors(adj) {
        const V = adj.length;
        const rev = Array.from({ length: V }, () => []);
        for (let u = 0; u < V; u++) {
            for (const v of adj[u]) {
                rev[v].push(u);
            }
        }
        const ans = Array.from({ length: V }, () => []);
        for (let i = 0; i < V; i++) {
            const vis = new Array(V).fill(false);
            const temp = [];
            const dfs = (node) => {
                vis[node] = true;
                for (const nei of rev[node]) {
                    if (!vis[nei]) {
                        temp.push(nei);
                        dfs(nei);
                    }
                }
            };
            dfs(i);
            temp.sort((a, b) => a - b);
            ans[i] = temp;
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def findAncestors(self, adj: list[list[int]]) -> list[list[int]]:
        V = len(adj)
        rev = [[] for _ in range(V)]
        for u in range(V):
            for v in adj[u]:
                rev[v].append(u)
        ans = [[] for _ in range(V)]
        for i in range(V):
            vis = [False] * V
            temp = []
            def dfs(node):
                vis[node] = True
                for nei in rev[node]:
                    if not vis[nei]:
                        temp.append(nei)
                        dfs(nei)
            dfs(i)
            temp.sort()
            ans[i] = temp
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages; only the syntax changes.

We begin by reading the size of the adjacency list to know how many nodes exist. Then we allocate a reverse adjacency structure of the same size.

A single loop walks through every original edge and records the reverse edge. After this step the reverse graph is ready.

We prepare an answer structure with V empty lists.

For each possible starting node we create a fresh visited array and an empty temporary list. A recursive DFS (or iterative BFS) starts from that node. Whenever the search reaches a new node it is added to the temporary list and the search continues from there. Because the graph has no cycles the visited check is enough to keep the search linear.

When the search finishes the temporary list holds every ancestor exactly once. We sort it and store the sorted result in the answer.

After all nodes have been processed we simply return the answer. Edge cases such as nodes with no incoming edges produce empty lists, which is the correct behavior.

## Examples

**Example 1**

Input:  
adj = [[4], [2], [], [], [1, 3]]

Output:  
[[], [0, 4], [0, 1, 4], [0, 4], [0]]

Trace:  
- Node 0 has no ancestors.  
- Node 1 is reachable from 0 and 4.  
- Node 2 is reachable from 0, 1 and 4.  
- Node 3 is reachable from 0 and 4.  
- Node 4 is reachable only from 0.

**Example 2**

Input:  
adj = [[1, 2], [2], [3], []]

Output:  
[[], [0], [0, 1], [0, 1, 2]]

Trace:  
- Node 0 has no ancestors.  
- Node 1 is reachable only from 0.  
- Node 2 is reachable from 0 and 1.  
- Node 3 is reachable from 0, 1 and 2.

**Example 3**

Input:  
adj = [[], [0], [0, 1]]

Output:  
[[], [0], [0, 1]]

Trace:  
- Only the source node 0 has an empty ancestor list. The other two nodes correctly collect all nodes that can reach them.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`  
   (You will need to add a small driver that reads the adjacency list and prints the result.)

**Java**  
1. Place the Java code inside a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run with a driver class that creates the adjacency list and calls the method.

**JavaScript**  
1. Save the code in `solution.js`.  
2. Run with Node.js: `node solution.js`  
   (Add a small test harness at the bottom to call the function and print the output.)

**Python3**  
1. Save the code in `solution.py`.  
2. Run: `python3 solution.py`  
   (Include a few test cases at the bottom of the file for quick verification.)

## Notes & Optimizations

- The solution works only because the graph is guaranteed to be a DAG. If cycles were present we would need extra cycle detection.
- Using a set instead of a list + sort is also possible, but the current approach already meets the expected complexity.
- An alternative method is to process nodes in topological order and propagate ancestor sets forward. That version can be slightly faster in practice when the graph is sparse, but the reverse-graph DFS is easier to implement and still optimal for the given constraints.
- Empty graphs or single-node graphs are handled correctly and return empty lists as expected.
- Always remember to sort the ancestor lists; the problem statement requires ascending order.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
