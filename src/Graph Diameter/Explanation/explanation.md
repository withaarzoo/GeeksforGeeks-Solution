# Graph Diameter - GeeksforGeeks Solution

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

You are given an undirected connected graph with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list. The important detail is that the graph contains no cycles, so it is a tree.

Your task is to find the diameter of this tree. The diameter is the number of edges on the longest path that exists between any two vertices.

In simple terms, you need to discover the two nodes that are farthest apart and return the length of the path that connects them.

## Constraints

- 2 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j] < adj.size()
- The graph is connected and contains no cycles (it is a tree)
- Expected time complexity: O(V + E)
- Expected auxiliary space: O(V)

## Intuition

When I first looked at the problem I noticed that the graph is a tree. In a tree there is exactly one unique path between any pair of nodes. That means the diameter is simply the longest of those unique paths.

I remembered a classic fact about trees: if you start a BFS or DFS from any node and find the farthest node from it, that farthest node must be one of the two ends of a diameter. Running a second BFS from that node then gives you the true diameter length. This two-pass idea felt like the cleanest way to solve the problem without checking every possible pair of nodes.

## Approach

I start a BFS from an arbitrary node (node 0 works fine).  
During this BFS I keep track of the node that ends up farthest from the start.  

I then run a second BFS, this time starting from the farthest node found in the first pass.  
The maximum distance discovered by the second BFS is exactly the diameter of the tree.

Both BFS traversals visit every node and every edge a constant number of times, so the whole solution stays linear in the size of the tree.

## Data Structures Used

- Adjacency list (vector / ArrayList / list of lists) – the input representation of the tree.
- Queue – used for the BFS traversal so that nodes are processed level by level.
- Distance / visited array – stores the distance of each node from the current BFS source and also marks visited nodes.

These structures give O(1) neighbor access and O(V) extra memory, which matches the required complexity.

## Operations & Behavior Summary

1. Create a distance array of size V and initialize every entry to -1 (unvisited).
2. Push the chosen start node into a queue and set its distance to 0.
3. While the queue is not empty:
   - Pop the front node.
   - For every neighbor that has never been visited, set its distance to current distance + 1, push it into the queue, and update the “farthest node so far” if needed.
4. After the first BFS finishes, take the farthest node it discovered.
5. Repeat the same BFS process starting from that farthest node.
6. The largest distance value returned by the second BFS is the diameter.

## Complexity

| Aspect            | Complexity | Explanation                                                                 |
|-------------------|------------|-----------------------------------------------------------------------------|
| Time Complexity   | O(V + E)   | Two BFS traversals each examine every vertex and every edge a constant number of times. Because the graph is a tree, E = V-1, so the bound is also O(V). |
| Space Complexity  | O(V)       | A distance array of size V and a queue that never holds more than V nodes.  |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int diameter(vector<vector<int>>& adj) {
        int n = adj.size();
        auto bfs = [&](int start) {
            vector<int> dist(n, -1);
            queue<int> q;
            q.push(start);
            dist[start] = 0;
            int far = start;
            while (!q.empty()) {
                int u = q.front();
                q.pop();
                for (int v : adj[u]) {
                    if (dist[v] == -1) {
                        dist[v] = dist[u] + 1;
                        q.push(v);
                        if (dist[v] > dist[far]) far = v;
                    }
                }
            }
            return make_pair(far, dist[far]);
        };
        auto p1 = bfs(0);
        auto p2 = bfs(p1.first);
        return p2.second;
    }
};
```

### Java
```java
class Solution {
    public int diameter(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] res = bfs(adj, 0, n);
        res = bfs(adj, res[0], n);
        return res[1];
    }
    private int[] bfs(ArrayList<ArrayList<Integer>> adj, int start, int n) {
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        q.add(start);
        dist[start] = 0;
        int far = start;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.add(v);
                    if (dist[v] > dist[far]) far = v;
                }
            }
        }
        return new int[]{far, dist[far]};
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
    diameter(adj) {
        const n = adj.length;
        const bfs = (start) => {
            const dist = new Array(n).fill(-1);
            const q = [start];
            dist[start] = 0;
            let far = start;
            let head = 0;
            while (head < q.length) {
                const u = q[head++];
                for (const v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        q.push(v);
                        if (dist[v] > dist[far]) far = v;
                    }
                }
            }
            return [far, dist[far]];
        };
        const p1 = bfs(0);
        const p2 = bfs(p1[0]);
        return p2[1];
    }
}
```

### Python3
```python
class Solution:
    def diameter(self, adj: list) -> int:
        n = len(adj)
        def bfs(start):
            dist = [-1] * n
            q = [start]
            dist[start] = 0
            far = start
            head = 0
            while head < len(q):
                u = q[head]
                head += 1
                for v in adj[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        q.append(v)
                        if dist[v] > dist[far]:
                            far = v
            return far, dist[far]
        far1, _ = bfs(0)
        _, diam = bfs(far1)
        return diam
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is identical in every language; only the syntax for queues, arrays and loops changes.

I first write a helper that performs one BFS.  
Inside the helper I allocate a distance array filled with -1.  
I push the start node, set its distance to 0, and keep a variable that remembers the farthest node seen so far.  

While the queue still has nodes I dequeue one, look at each of its neighbors, and if a neighbor is still marked -1 I update its distance, enqueue it, and check whether it is now the farthest node.  

After the queue empties the helper returns both the farthest node and the distance to it.  

In the main function I call the helper once from node 0.  
I take the node that came back as farthest and call the helper a second time with that node as the new start.  
The distance returned by the second call is the answer I return.

This two-BFS pattern works for every language because BFS on an unweighted tree always produces the correct shortest-path distances, and the theoretical guarantee about tree diameters holds regardless of the programming language.

Edge cases are handled automatically: a tree with only two nodes returns 1; a straight line of nodes returns the full length of the line; a star-shaped tree returns 2.

## Examples

**Example 1**  
Input adjacency list:  
[[1, 4], [0, 3, 2], [1, 5], [1], [0], [2]]  

The first BFS from node 0 reaches node 5 (or node 3) at distance 3.  
The second BFS from that node reaches the opposite leaf at distance 4.  
Output: 4  
Path: 4 → 0 → 1 → 2 → 5

**Example 2**  
Input adjacency list:  
[[2, 4, 3], [3, 6], [0], [0, 1, 5], [0], [3], [1]]  

First BFS from 0 finds a leaf at distance 2 or 3.  
Second BFS from that leaf discovers the true diameter of length 4.  
Output: 4  
Path: 2 → 0 → 3 → 1 → 6

**Example 3** (small tree)  
Input: [[1], [0]]  
First BFS from 0 reaches node 1 at distance 1.  
Second BFS confirms the same distance.  
Output: 1

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o diameter`.  
3. Run with `./diameter` (or feed the adjacency list through standard input if you add a driver).

**Java**  
1. Place the Java code inside a class file `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` after adding a main method that builds the adjacency list.

**JavaScript**  
1. Save the code as `diameter.js`.  
2. Run with Node: `node diameter.js`.  
3. You may need a small driver that constructs the adjacency list and prints the result.

**Python3**  
1. Save the code as `diameter.py`.  
2. Execute with `python3 diameter.py`.  
3. Add a few lines at the bottom to create the adjacency list and call the method if you want a self-contained script.

In every language the core function expects only the adjacency list and returns a single integer – the diameter.

## Notes & Optimizations

- Because the graph is guaranteed to be a tree, a single DFS that tracks the two deepest children of each node can also compute the diameter in one pass. The two-BFS method is easier to understand and still optimal.
- With V up to 10^5 the solution must stay strictly linear; any O(V²) approach will time out.
- The starting node of the first BFS can be any node; node 0 is chosen only for convenience.
- If the problem later allowed cycles, the same idea would no longer work and a different algorithm (for example, finding the longest path in a general graph) would be required.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
