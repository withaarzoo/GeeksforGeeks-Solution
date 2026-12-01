# Undirected Graph Cycle - GeeksforGeeks Solution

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
You are given an undirected graph with V vertices numbered from 0 to V-1. The graph is represented as an adjacency list called adj, where adj[u] holds all the vertices connected to vertex u.

Your task is to check whether this undirected graph contains a cycle. Return true if a cycle exists, otherwise return false.

The graph can have multiple disconnected components, so you must check every part of the graph.

This is a classic cycle detection problem in an undirected graph and is commonly asked in coding interviews and competitive programming contests.

## Constraints
- 2 ≤ adj.size() ≤ 5 * 10^4
- 0 ≤ adj[i][j] < adj.size()
- The graph is undirected and may contain multiple connected components

## Intuition
When I first saw this problem, the main challenge was clear: because the graph is undirected, every edge appears twice in the adjacency list. A normal visited check would treat the parent node as a cycle, which is wrong.

I realized that if I keep track of the parent node while doing DFS, I can safely ignore the edge that brought me to the current node. Any other visited neighbor must be a back edge, which means a cycle exists.

Starting a fresh DFS from every unvisited node also handles disconnected components without missing any cycle.

## Approach
I use Depth First Search with parent tracking.

First I create a visited array of size V and mark everything as unvisited.

Then I loop through every vertex. If a vertex has not been visited yet, I start a DFS from it and pass -1 as its parent (since it has no parent).

Inside the DFS:
- Mark the current node as visited.
- Look at each of its neighbors.
- Skip the neighbor if it is the parent.
- If the neighbor is already visited and is not the parent, return true (cycle found).
- Otherwise, recursively call DFS on that neighbor with the current node as the new parent.
- If any recursive call finds a cycle, immediately return true.

If the DFS finishes without finding a cycle, return false for that component.

After checking all components, return false if no cycle was found anywhere.

This approach cleanly detects cycles in undirected graphs using DFS.

## Data Structures Used
- Adjacency List: Given as input. It stores the graph efficiently and lets me iterate over neighbors quickly.
- Visited Array (boolean): Tracks which nodes have already been explored so I do not process the same node twice and can detect back edges.
- Recursion Stack (implicit): Used by DFS to keep track of the current path. In the worst case it can go as deep as the number of vertices.

These structures together give an efficient way to detect cycles while handling multiple components.

## Operations & Behavior Summary
1. Create a visited array of size equal to the number of vertices and set all values to false.
2. For every vertex from 0 to V-1:
   - If the vertex is still unvisited, start a DFS from it with parent = -1.
3. Inside DFS for a node u with parent p:
   - Mark u as visited.
   - For each neighbor v of u:
     - If v equals p, skip it.
     - If v is already visited, a cycle exists → return true.
     - Otherwise, call DFS on v with parent = u.
     - If that call returns true, propagate true upward.
   - If no cycle is found among neighbors, return false.
4. If any DFS call returns true, the whole function returns true.
5. If every component is explored without finding a cycle, return false.

## Complexity

| Complexity       | Value     | Explanation                                                                 |
|------------------|-----------|-----------------------------------------------------------------------------|
| Time Complexity  | O(V + E)  | Every vertex and every edge is processed a constant number of times during DFS. |
| Space Complexity | O(V)      | Visited array takes O(V) space. Recursion stack can also take up to O(V) in the worst case. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool isCycle(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> vis(V, false);
        
        function<bool(int, int)> dfs = [&](int u, int par) {
            vis[u] = true;
            for (int v : adj[u]) {
                if (v == par) continue;
                if (vis[v]) return true;
                if (dfs(v, u)) return true;
            }
            return false;
        };
        
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1)) return true;
            }
        }
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean isCycle(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] vis = new boolean[V];
        
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1, adj, vis)) return true;
            }
        }
        return false;
    }
    
    private boolean dfs(int u, int par, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {
        vis[u] = true;
        for (int v : adj.get(u)) {
            if (v == par) continue;
            if (vis[v]) return true;
            if (dfs(v, u, adj, vis)) return true;
        }
        return false;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @returns {boolean}
 */
class Solution {
    isCycle(adj) {
        const V = adj.length;
        const vis = new Array(V).fill(false);
        
        const dfs = (u, par) => {
            vis[u] = true;
            for (const v of adj[u]) {
                if (v === par) continue;
                if (vis[v]) return true;
                if (dfs(v, u)) return true;
            }
            return false;
        };
        
        for (let i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1)) return true;
            }
        }
        return false;
    }
}
```

### Python3
```python
class Solution:
	def isCycle(self, adj: list) -> bool:
		V = len(adj)
		vis = [False] * V
		
		def dfs(u, par):
			vis[u] = True
			for v in adj[u]:
				if v == par:
					continue
				if vis[v]:
					return True
				if dfs(v, u):
					return True
			return False
		
		for i in range(V):
			if not vis[i]:
				if dfs(i, -1):
					return True
		return False
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)
The logic is the same across all four languages. Only the syntax changes.

I start by finding the number of vertices from the size of the adjacency list. Then I create a visited array (vector in C++, boolean array in Java, Array in JavaScript, list in Python) and initialize everything to false.

Next I write a helper DFS function that takes the current node and its parent. In C++ and JavaScript I use a lambda or nested function so it can access the visited array easily. In Java and Python I write a separate private or nested function.

Inside the helper I mark the current node visited. Then I loop over every neighbor. The three important checks happen here:

- If the neighbor is the parent, I continue to the next one. This avoids treating the edge I just came from as a cycle.
- If the neighbor is already visited, I return true right away because a back edge has been found.
- If the neighbor is unvisited, I call DFS on it and pass the current node as the parent. If that recursive call returns true, I also return true.

If the loop finishes without finding a cycle, the helper returns false.

Back in the main function I loop over every vertex. Whenever I find an unvisited vertex I call the helper with parent = -1. If any call returns true, the answer is true. Only after checking every component do I return false.

This parent-tracking DFS correctly detects cycles in undirected graphs and works even when the graph has several disconnected pieces.

## Examples

**Example 1**
Input: adj = [[1, 2], [0, 2], [0, 1, 3], [2]]
Output: true

Trace:
- Start DFS from 0 (parent -1). Mark 0 visited.
- Go to neighbor 1. Mark 1 visited, parent 0.
- From 1 go to 2. Mark 2 visited, parent 1.
- From 2 we see neighbor 0 which is visited and is not the parent → cycle detected (0-1-2-0).

**Example 2**
Input: adj = [[1], [0, 2], [1, 3], [2]]
Output: false

Trace:
- Start DFS from 0. Visit 0 → 1 → 2 → 3.
- Every time the only visited neighbor is the parent, so no cycle is reported.
- All nodes are visited in one component and no back edge is found.

**Example 3**
Input: adj = [[], [2], [1]]
Output: false

Trace:
- Node 0 is isolated and has no edges.
- Nodes 1 and 2 form a single edge. DFS from 1 goes to 2 and back. Only the parent is seen as visited, so the result is false.

## How to Use / Run Locally
**C++**
1. Copy the C++ code into a file named `solution.cpp`.
2. Compile with: `g++ -std=c++17 solution.cpp -o solution`
3. Run: `./solution`
4. You will need to add a small main function that builds the adjacency list and calls `isCycle`.

**Java**
1. Save the code in a file named `Solution.java`.
2. Compile: `javac Solution.java`
3. Run: `java Solution`
4. Add a main method to create the ArrayList adjacency list and print the result.

**JavaScript**
1. Save the code in `solution.js`.
2. Run with Node.js: `node solution.js`
3. Create a small test script that builds the adj array and calls `isCycle`.

**Python3**
1. Save the code in `solution.py`.
2. Run: `python3 solution.py`
3. Add a few lines at the bottom to create the adj list and print the boolean result.

In all languages make sure the adjacency list is 0-indexed and correctly represents an undirected graph (every edge appears in both directions).

## Notes & Optimizations
- The recursion depth can reach V in a long path. In languages with limited stack size (especially Java and Python) you may need to increase the recursion limit or switch to an iterative DFS with an explicit stack if the graph is very deep.
- Union-Find (Disjoint Set Union) is another popular way to detect cycles in undirected graphs and also runs in nearly O(V + E). The DFS approach shown here is usually easier to understand for beginners.
- Always remember to handle disconnected components. Forgetting the outer loop over all vertices is a common mistake.
- Self-loops or multiple edges between the same pair of nodes will correctly be reported as cycles because a node will see itself or a repeated neighbor as already visited.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
