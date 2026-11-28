# Path Exists Between Two Vertices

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

You are given an undirected graph with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list called adj, where adj[i] holds all the vertices connected to vertex i.

You are also given two vertices u and v. Your task is to check whether a path exists between u and v.

If there is any sequence of edges that lets you travel from u to v, return true. Otherwise return false.

This is a classic graph connectivity problem that appears frequently in competitive programming and coding interviews. The solution relies on a standard graph traversal technique such as BFS or DFS.

## Constraints

- 2 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j], u, v < adj.size()
- u ≠ v

The large upper limit on the number of vertices means the solution must run in linear time relative to the size of the graph. An O(V + E) approach is required.

## Intuition

When I first looked at this problem, I realized it is simply asking whether two nodes belong to the same connected component in an undirected graph.

The most straightforward way to answer that is to start a traversal from u and see if I ever reach v. If the traversal finishes without visiting v, then no path exists.

BFS feels natural here because it explores the graph level by level and stops as soon as the target is found. DFS would also work, but BFS avoids deep recursion and is easy to implement with a queue.

## Approach

I begin a breadth-first search from the starting vertex u.

I keep a visited array so that I never process the same vertex more than once. This prevents infinite loops in graphs that contain cycles.

I push u into a queue and mark it as visited.

While the queue is not empty, I take the front vertex. If that vertex is v, I immediately return true because a path has been found.

Otherwise I look at every neighbour of the current vertex. Any neighbour that has not been visited yet is marked visited and added to the queue.

If the queue becomes empty and I never saw v, I return false.

This approach visits each vertex and each edge at most once, which keeps the solution efficient even for graphs with 10^5 vertices.

## Data Structures Used

- Visited array (boolean array of size V): Tracks which vertices have already been processed. Without it the algorithm could loop forever inside a cycle.
- Queue: Stores the vertices that still need to be explored. It gives the breadth-first order that BFS requires.

These two structures are enough to solve the problem cleanly and efficiently.

## Operations & Behavior Summary

1. Create a visited array of size equal to the number of vertices and set every entry to false.
2. Create an empty queue and insert the starting vertex u. Mark u as visited at the same time.
3. While the queue still contains vertices:
   - Remove the front vertex and call it curr.
   - If curr equals v, return true immediately.
   - For every neighbour of curr:
     - If the neighbour has not been visited, mark it visited and push it into the queue.
4. If the queue becomes empty without ever finding v, return false.

The algorithm stops early as soon as the target is found, which is helpful on large graphs.

## Complexity

| Complexity Type | Value | Explanation |
|-----------------|-------|-------------|
| Time Complexity | O(V + E) | In the worst case every vertex and every edge is examined exactly once. V is the number of vertices and E is the total number of edges. |
| Space Complexity | O(V) | The visited array uses O(V) space. The queue holds at most V vertices at any moment. |

The solution meets the tight constraints comfortably.

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool checkPath(vector<vector<int>> &adj, int u, int v) {
        int n = adj.size();
        vector<bool> vis(n, false);
        queue<int> q;
        q.push(u);
        vis[u] = true;
        while (!q.empty()) {
            int curr = q.front();
            q.pop();
            if (curr == v) return true;
            for (int nei : adj[curr]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    q.push(nei);
                }
            }
        }
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean checkPath(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        boolean[] vis = new boolean[n];
        Queue<Integer> q = new LinkedList<>();
        q.add(u);
        vis[u] = true;
        while (!q.isEmpty()) {
            int curr = q.poll();
            if (curr == v) return true;
            for (int nei : adj.get(curr)) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    q.add(nei);
                }
            }
        }
        return false;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {boolean}
 */

class Solution {
    checkPath(adj, u, v) {
        const n = adj.length;
        const vis = new Array(n).fill(false);
        const q = [];
        q.push(u);
        vis[u] = true;
        while (q.length > 0) {
            const curr = q.shift();
            if (curr === v) return true;
            for (const nei of adj[curr]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    q.push(nei);
                }
            }
        }
        return false;
    }
}
```

### Python3
```python
class Solution:
    def checkPath(self, adj: list[list[int]], u: int, v: int) -> bool:
        n = len(adj)
        vis = [False] * n
        q = deque()
        q.append(u)
        vis[u] = True
        while q:
            curr = q.popleft()
            if curr == v:
                return True
            for nei in adj[curr]:
                if not vis[nei]:
                    vis[nei] = True
                    q.append(nei)
        return False
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

I start by creating a visited array sized to the number of vertices. Every entry begins as false. This array is the only way to avoid revisiting nodes and getting stuck in cycles.

Next I create a queue and place the starting vertex u inside it. At the same moment I mark u as visited. That guarantees the search begins correctly and that u is never pushed again later.

The main loop runs as long as the queue is not empty. Inside the loop I take the front vertex and store it in a variable called curr.

The very first check I perform is whether curr equals the target v. If it does, a path exists and I can return true at once. Early termination is useful when the target is found quickly.

If curr is not the target, I iterate through every neighbour listed in the adjacency list of curr. For each neighbour I look at the visited array. Only when the neighbour has never been seen before do I mark it visited and push it into the queue. Marking the vertex at the moment it is pushed (instead of when it is later dequeued) prevents the same vertex from being added multiple times.

When the queue finally becomes empty, every reachable vertex from u has been examined and none of them was v. Therefore no path exists and the function returns false.

The same logic appears in all four language versions. The only differences are the syntax for creating arrays, queues, and looping over neighbours. The underlying algorithm stays identical.

## Examples

Example 1  
Input: adj = [[2, 3], [2], [0, 1], [0], [5], [4]], u = 1, v = 5  

The graph has two separate components. Vertices 0-1-2-3 form one component and vertices 4-5 form another. Starting BFS from 1 never reaches 5, so the answer is false.

Example 2  
Input: adj = [[2, 3], [2], [0, 1], [0], [5], [4]], u = 2, v = 3  

From 2 I can go to 0 and then from 0 to 3. BFS discovers this path, so the answer is true.

Example 3  
Input: a connected chain of vertices where u and v are at opposite ends.  
BFS will eventually reach v after exploring every intermediate vertex, confirming that a path exists.

## How to Use / Run Locally

C++  
1. Copy the C++ solution into a file named main.cpp.  
2. Compile with: g++ -std=c++17 main.cpp -o main  
3. Run with: ./main  

Java  
1. Copy the Java solution into a file named Solution.java.  
2. Compile with: javac Solution.java  
3. Run the class that contains the main method or call checkPath from your own driver code.

JavaScript  
1. Copy the JavaScript solution into a file named solution.js.  
2. Run with Node.js: node solution.js  
   (You may need a small driver script that creates the adjacency list and calls checkPath.)

Python3  
1. Copy the Python solution into a file named solution.py.  
2. Run with: python3 solution.py  
   (Again, a short driver that builds the adjacency list and prints the result is helpful.)

In every language you will need a small driver that constructs the adjacency list and calls the checkPath function with sample values of u and v.

## Notes & Optimizations

- The problem guarantees u ≠ v, but the code still works correctly if u equals v (it would return true immediately).
- Both BFS and DFS solve the problem. BFS was chosen because it is easy to implement iteratively and never risks stack-overflow on deep graphs.
- If the graph is extremely sparse, the practical running time is close to O(V). If the graph is dense, the O(E) term dominates.
- An alternative approach is Union-Find (Disjoint Set Union). You can union every edge and then check whether u and v share the same parent. That method also runs in nearly linear time and can be useful when you need to answer many connectivity queries on the same graph.
- Because the constraints allow 10^5 vertices, any solution slower than O(V + E) will time out.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
