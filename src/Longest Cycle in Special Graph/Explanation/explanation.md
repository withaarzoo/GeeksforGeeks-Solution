# Longest Cycle in Special Graph - GeeksforGeeks Solution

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

We are given a directed graph where every node has at most one outgoing edge. The graph is provided as an adjacency list. The task is to find the length of the longest cycle present in this graph. If the graph contains no cycle at all, we must return -1.

Because each node can point to at most one other node, the structure is a special kind of directed graph often called a functional graph. Paths are unique and cycles, if they exist, are easy to detect by simply following the edges.

## Constraints

- 1 ≤ adj.size() ≤ 10^4
- 0 ≤ adj[i][j] < adj.size()
- Every vertex has at most one outgoing edge

## Intuition

The first thing that stands out is the out-degree restriction. When every node has at most one outgoing edge, the graph cannot branch. It can only form chains that either end or loop back into a cycle. This observation immediately suggests a simple walk-based approach: start from any unvisited node, follow the unique path, and watch for a node that reappears on the current path. The moment a repeat happens, a cycle has been found and its length can be measured directly.

## Approach

I process every node that has not been visited yet. From such a node I begin a walk, marking each node as “currently on the path” and recording the order in which nodes appear.  

When the walk can no longer continue (either the node has no outgoing edge or it points to a node already marked as finished), I check the node I stopped on. If that node is still marked as “on the current path”, then a cycle exists. I scan the recorded path, start counting from the repeated node, and obtain the exact cycle length.  

After the walk finishes I mark every node that was part of the path as fully processed so it will never be examined again. I keep track of the maximum cycle length seen across all walks. If no cycle is ever discovered, the answer remains -1.

## Data Structures Used

- A state array of size equal to the number of nodes. Each entry stores one of three values: not visited, currently on the path, or fully processed. This lets me detect cycles in linear time and avoid re-processing nodes.
- A temporary list (or vector) that stores the sequence of nodes visited during a single walk. It is used only to calculate the cycle length when a back-edge is found and is discarded afterward.

## Operations & Behavior Summary

1. Initialize the answer to -1 and create a state array filled with zeros.  
2. For every node that is still unmarked:  
   - Start a walk from that node.  
   - While the current node is valid and unmarked, mark it as “on path”, record it, and move to its unique neighbor.  
3. After the walk stops, examine the node that was reached:  
   - If it is marked “on path”, a cycle exists. Count the nodes from the repeated node to the end of the recorded path and update the answer.  
4. Mark every node that participated in the walk as fully processed.  
5. Return the largest cycle length found, or -1 if none existed.

## Complexity

| Complexity       | Value | Explanation |
|------------------|-------|-------------|
| Time Complexity  | O(V)  | Every node is visited at most once and every edge is followed at most once. V is the number of vertices. |
| Space Complexity | O(V)  | The state array and the temporary path both use space linear in the number of nodes. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int longestCycle(vector<vector<int>>& adj) {
        int n = adj.size();
        int ans = -1;
        vector<int> vis(n, 0);
        for (int i = 0; i < n; i++) {
            if (vis[i] == 0) {
                int curr = i;
                vector<int> path;
                while (curr != -1 && vis[curr] == 0) {
                    vis[curr] = 1;
                    path.push_back(curr);
                    if (adj[curr].empty()) curr = -1;
                    else curr = adj[curr][0];
                }
                if (curr != -1 && vis[curr] == 1) {
                    int len = 0;
                    bool found = false;
                    for (int node : path) {
                        if (node == curr) found = true;
                        if (found) len++;
                    }
                    ans = max(ans, len);
                }
                for (int node : path) vis[node] = 2;
            }
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int longestCycle(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int ans = -1;
        int[] vis = new int[n];
        for (int i = 0; i < n; i++) {
            if (vis[i] == 0) {
                int curr = i;
                ArrayList<Integer> path = new ArrayList<>();
                while (curr != -1 && vis[curr] == 0) {
                    vis[curr] = 1;
                    path.add(curr);
                    if (adj.get(curr).isEmpty()) curr = -1;
                    else curr = adj.get(curr).get(0);
                }
                if (curr != -1 && vis[curr] == 1) {
                    int len = 0;
                    boolean found = false;
                    for (int node : path) {
                        if (node == curr) found = true;
                        if (found) len++;
                    }
                    ans = Math.max(ans, len);
                }
                for (int node : path) vis[node] = 2;
            }
        }
        return ans;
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
    longestCycle(adj) {
        const n = adj.length;
        let ans = -1;
        const vis = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            if (vis[i] === 0) {
                let curr = i;
                const path = [];
                while (curr !== -1 && vis[curr] === 0) {
                    vis[curr] = 1;
                    path.push(curr);
                    if (adj[curr].length === 0) curr = -1;
                    else curr = adj[curr][0];
                }
                if (curr !== -1 && vis[curr] === 1) {
                    let len = 0;
                    let found = false;
                    for (const node of path) {
                        if (node === curr) found = true;
                        if (found) len++;
                    }
                    ans = Math.max(ans, len);
                }
                for (const node of path) vis[node] = 2;
            }
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def longestCycle(self, adj: list[list[int]]) -> int:
        n = len(adj)
        ans = -1
        vis = [0] * n
        for i in range(n):
            if vis[i] == 0:
                curr = i
                path = []
                while curr != -1 and vis[curr] == 0:
                    vis[curr] = 1
                    path.append(curr)
                    if not adj[curr]:
                        curr = -1
                    else:
                        curr = adj[curr][0]
                if curr != -1 and vis[curr] == 1:
                    length = 0
                    found = False
                    for node in path:
                        if node == curr:
                            found = True
                        if found:
                            length += 1
                    ans = max(ans, length)
                for node in path:
                    vis[node] = 2
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages; only the syntax changes.

I begin by reading the number of nodes from the size of the adjacency list. I allocate a state array of the same size and set every entry to 0 (unvisited). A variable that will hold the longest cycle length starts at -1.

The outer loop examines every node index. When a node with state 0 is found, a new walk begins. A temporary list is created to remember the order of nodes. Inside the walk I keep moving forward as long as the current node is valid and still unmarked. Each time I mark the node as 1 (currently on the path), append it to the temporary list, and follow its single outgoing edge. If a node has no outgoing edge I stop the walk by setting the current node to an invalid value.

When the walk ends I look at the node I landed on. If its state is still 1, that node appears somewhere inside the temporary list, which means a cycle has been closed. I scan the list once, start counting the moment I see the repeated node, and obtain the exact length of the cycle. I then compare this length with the best answer stored so far.

Regardless of whether a cycle was found, I walk through the temporary list again and change every node’s state from 1 to 2. This prevents any future walk from re-examining those nodes.

After the outer loop finishes I simply return the best cycle length recorded. The same sequence of decisions is performed in C++, Java, JavaScript and Python3; only the way arrays, lists and loops are written differs.

## Examples

**Example 1**  
Input: adj = [[5], [0], [4], [1], [6], [6], [3]]  

Walking from node 0 produces the path 0 → 5 → 6 → 3 → 1 → 0. A cycle of length 5 is detected. No longer cycle exists, so the answer is 5.

**Example 2**  
Input: adj = [[1], [2], [3], [0], [1], [4], [2], [6]]  

Walking from node 0 produces the path 0 → 1 → 2 → 3 → 0. A cycle of length 4 is found. Other paths do not contain longer cycles, so the answer is 4.

**Example 3**  
Input: adj = [[1], [2], []]  

The only path is 0 → 1 → 2 and then it ends. No node is repeated, therefore the graph is acyclic and the answer is -1.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and supply the adjacency list according to the problem input format.

**Java**  
1. Place the Java code inside a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` and provide the input as required by the platform.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js using `node solution.js`.  
3. Feed the adjacency list through standard input or hard-code a test case for local testing.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`.  
3. Supply the adjacency list in the same format used by the online judge.

## Notes & Optimizations

Because the out-degree is at most one, a simple path-following algorithm already achieves the optimal O(V) time bound; more complex graph algorithms such as Tarjan or Kosaraju are unnecessary.  

Self-loops form a cycle of length 1 and are correctly reported. Nodes with no outgoing edge simply terminate a walk and never contribute to a cycle.  

The temporary path list is the only extra memory that grows with the length of a chain; in the worst case it holds all nodes, which is still acceptable given the constraint of 10^4 nodes.  

If the problem later required the actual nodes of the longest cycle instead of only its length, the same temporary list could be reused to reconstruct the cycle after the maximum length is known.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
