# Minimum Height Roots - GeeksforGeeks Solution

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

You are given an undirected graph that forms a tree with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list. Any vertex can be chosen as the root. The height of the rooted tree is the longest path (in number of edges) from the root to any leaf.

The task is to find every vertex that produces the smallest possible height when selected as the root. Return those vertices in any order. This is a classic minimum height tree problem and also known as finding the centers of a tree.

## Constraints

- 1 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j] < adj.size()
- The graph is a valid tree (connected and has no cycles)

## Intuition

When you root a tree at a leaf, the height becomes large because the opposite side of the tree is far away. Rooting near the middle keeps every leaf closer. In a tree the nodes that minimize the height are exactly the center (or the two centers if the diameter is odd). 

The clean way to locate these centers without checking every possible root is to repeatedly remove the current leaves. The nodes that survive until the end sit in the middle of every longest path and therefore give the minimum height.

## Approach

Count the degree of every node.  
Push all nodes that have degree 1 (the leaves) into a queue.  

While more than two nodes remain:  
- Remove the current layer of leaves.  
- Decrease the degree of their neighbors.  
- Any neighbor whose degree drops to 1 becomes a new leaf and is added to the queue.  

When the process stops, the one or two nodes still left are the centers. Collect them and return them.  

A single-node tree is handled as a special case that simply returns that node.

## Data Structures Used

- Degree array: stores how many neighbors each node currently has so we can identify leaves in constant time.
- Queue: holds the current layer of leaves and lets us process them in breadth-first order.
- Answer list/vector: collects the final center nodes.

These structures keep the solution linear in the size of the tree.

## Operations & Behavior Summary

1. Build the degree of every node from the adjacency list.  
2. Enqueue all nodes whose degree is exactly 1.  
3. While more than two nodes are still alive:  
   - Process the entire current layer of leaves.  
   - For each leaf, reduce the degree of its remaining neighbor.  
   - If a neighbor’s degree becomes 1, enqueue it for the next layer.  
4. The nodes that never left the queue are the centers. Return them.

## Complexity

| Complexity Type | Value | Explanation |
|-----------------|-------|-------------|
| Time Complexity | O(V) | Every node and every edge is examined a constant number of times while peeling leaves. V is the number of vertices. |
| Space Complexity | O(V) | Degree array, queue, and answer list each use linear space in the number of vertices. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> minHeightRoot(vector<vector<int>>& adj) {
        int n = adj.size();
        if (n == 1) return {0};
        vector<int> deg(n);
        for (int i = 0; i < n; i++) deg[i] = adj[i].size();
        queue<int> q;
        for (int i = 0; i < n; i++) if (deg[i] == 1) q.push(i);
        int remaining = n;
        while (remaining > 2) {
            int sz = q.size();
            remaining -= sz;
            for (int i = 0; i < sz; i++) {
                int u = q.front(); q.pop();
                for (int v : adj[u]) {
                    if (--deg[v] == 1) q.push(v);
                }
            }
        }
        vector<int> ans;
        while (!q.empty()) {
            ans.push_back(q.front());
            q.pop();
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> minHeightRoot(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        if (n == 1) {
            ArrayList<Integer> res = new ArrayList<>();
            res.add(0);
            return res;
        }
        int[] deg = new int[n];
        for (int i = 0; i < n; i++) deg[i] = adj.get(i).size();
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) if (deg[i] == 1) q.offer(i);
        int remaining = n;
        while (remaining > 2) {
            int sz = q.size();
            remaining -= sz;
            for (int i = 0; i < sz; i++) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (--deg[v] == 1) q.offer(v);
                }
            }
        }
        ArrayList<Integer> ans = new ArrayList<>();
        while (!q.isEmpty()) ans.add(q.poll());
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        const n = adj.length;
        if (n === 1) return [0];
        const deg = new Array(n);
        for (let i = 0; i < n; i++) deg[i] = adj[i].length;
        const q = [];
        for (let i = 0; i < n; i++) if (deg[i] === 1) q.push(i);
        let remaining = n;
        while (remaining > 2) {
            const sz = q.length;
            remaining -= sz;
            for (let i = 0; i < sz; i++) {
                const u = q.shift();
                for (const v of adj[u]) {
                    if (--deg[v] === 1) q.push(v);
                }
            }
        }
        return q;
    }
}
```

### Python3
```python
class Solution:
    def minHeightRoot(self, adj: list[list[int]]) -> list[int]:
        n = len(adj)
        if n == 1:
            return [0]
        deg = [len(adj[i]) for i in range(n)]
        from collections import deque
        q = deque(i for i in range(n) if deg[i] == 1)
        remaining = n
        while remaining > 2:
            sz = len(q)
            remaining -= sz
            for _ in range(sz):
                u = q.popleft()
                for v in adj[u]:
                    deg[v] -= 1
                    if deg[v] == 1:
                        q.append(v)
        return list(q)
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The same logic is followed in every language.

First the number of nodes is read. If there is only one node the answer is simply that node, so we return early.

A degree array is filled by looking at the length of each adjacency list entry. All nodes that start with degree 1 are pushed into a queue; these are the initial leaves.

A counter keeps track of how many nodes are still active. The main loop continues while more than two nodes remain. Inside the loop the current size of the queue tells us how many leaves belong to the present layer. That many nodes are removed, and the active-node counter is reduced by the same amount.

For each removed leaf its neighbors are examined. In a tree a leaf has only one meaningful neighbor at this stage. The degree of that neighbor is decreased. When the degree falls to 1 the neighbor has become a new leaf and is enqueued.

After the loop finishes the queue contains the surviving center (or centers). Those values are copied into the result and returned.

Because the algorithm always removes a whole layer before moving to the next, the last remaining nodes are guaranteed to be the geometric centers of the tree. This works for both even and odd diameters and correctly handles the single-node edge case.

## Examples

**Example 1**  
Input: adj = [[2], [2], [0, 1, 3], [2, 4], [3]]  

The tree looks like a chain with an extra branch. After peeling the outer leaves (0, 1, 4) the next layer leaves only nodes 2 and 3. Both produce height 2, which is minimal. Output: [2, 3]

**Example 2**  
Input: adj = [[1, 2, 3], [0], [0], [0]]  

Node 0 is connected to three leaves. Removing the three leaves leaves only node 0. Height becomes 1. Output: [0]

**Example 3**  
A straight path of five nodes. The two middle nodes remain after three rounds of leaf removal and both give the same minimum height.

## How to Use / Run Locally

**C++**  
Save the code in a file named `solution.cpp`. Compile with `g++ -std=c++17 solution.cpp -o solution` and run `./solution`. Supply the adjacency list through standard input or hard-code a test case inside main.

**Java**  
Save as `Solution.java`. Compile with `javac Solution.java` and run `java Solution`. You can add a main method that builds a sample adjacency list and prints the result.

**JavaScript**  
Save as `solution.js`. Run with Node: `node solution.js`. Create a test array and call the method, then console.log the returned array.

**Python3**  
Save as `solution.py`. Run `python3 solution.py`. Instantiate the class, pass a sample adjacency list, and print the returned list.

In every language you can replace the empty function body with the finished implementation and test against the sample inputs shown above.

## Notes & Optimizations

The leaf-peeling method is optimal for the given constraints (up to 1e5 nodes). An alternative is to compute the diameter of the tree and return its middle node(s), but that requires two BFS passes and slightly more code while still being O(V).

Edge cases to watch:  
- Single node tree  
- Two-node tree (both nodes are centers)  
- A star (the center is the only answer)

No extra memory beyond linear is required, and the solution stays within the expected time and space limits.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
