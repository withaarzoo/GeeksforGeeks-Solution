# Bipartite Graph - GeeksforGeeks Solution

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

We are given an undirected graph as an adjacency list. The task is to check whether the graph is bipartite or not.

A bipartite graph is one where we can split all vertices into two groups so that every edge goes between the two groups and never stays inside the same group. Another way to say it is that we can color the vertices with only two colors so that no two connected vertices share the same color.

The function receives the adjacency list and must return true if the graph is bipartite, otherwise false.

## Constraints

- Number of vertices (size of adjacency list): 2 ≤ V ≤ 5 × 10⁴
- Every neighbor index is a valid vertex: 0 ≤ adj[i][j] < V
- The graph is undirected
- The graph may contain multiple connected components

## Intuition

The first thing that comes to mind is the classic two-coloring idea. If I can assign every node one of two colors without any conflicts on the edges, the graph must be bipartite.

I also noticed that the graph might not be connected. So I cannot just start from node 0 and stop. I have to try coloring from every unvisited node. BFS feels natural here because it lets me process nodes level by level while keeping the color of the parent in mind.

If I ever see a neighbor that already has the same color as the current node, I immediately know the answer is false.

## Approach

I keep an array that records the color of every vertex. At the start every entry is -1, meaning “not colored yet.”

I loop through all vertices. Whenever I find a vertex that is still uncolored, I start a fresh BFS from it. I give that starting vertex color 0 and put it into a queue.

While the queue is not empty I take the front vertex and look at each of its neighbors:

- If the neighbor has never been colored, I give it the opposite color and push it into the queue.
- If the neighbor already has a color and that color is the same as the current vertex, I return false right away.

After the BFS finishes I continue looking for the next uncolored vertex. If I finish the whole loop without finding any conflict, the graph is bipartite and I return true.

## Data Structures Used

- Color array of size V – stores 0 or 1 for each vertex (or -1 if not yet colored). This is the only extra information I need to detect conflicts.
- Queue – used for BFS traversal. It holds the vertices whose neighbors still need to be examined.
- Adjacency list – the input itself. I never change it; I only read the neighbors of each vertex.

## Operations & Behavior Summary

1. Create a color array filled with -1.
2. For every vertex that is still uncolored:
   - Put it in a queue and assign color 0.
   - While the queue has vertices:
     - Take the front vertex.
     - For each neighbor:
       - If uncolored → assign opposite color and enqueue.
       - If already colored with the same color → return false.
3. If no conflict appears after processing every component, return true.

## Complexity

| Complexity       | Value   | Explanation |
|------------------|---------|-------------|
| Time Complexity  | O(V + E)| Every vertex and every edge is visited a constant number of times during the BFS traversals. |
| Space Complexity | O(V)    | Color array of size V plus the queue that can hold at most V vertices. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool isBipartite(vector<vector<int>> &adj) {
        int n = adj.size();
        vector<int> color(n, -1);
        for (int i = 0; i < n; i++) {
            if (color[i] == -1) {
                queue<int> q;
                q.push(i);
                color[i] = 0;
                while (!q.empty()) {
                    int u = q.front();
                    q.pop();
                    for (int v : adj[u]) {
                        if (color[v] == -1) {
                            color[v] = 1 - color[u];
                            q.push(v);
                        } else if (color[v] == color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }
};
```

### Java
```java
class Solution {
    public boolean isBipartite(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] color = new int[n];
        Arrays.fill(color, -1);
        for (int i = 0; i < n; i++) {
            if (color[i] == -1) {
                Queue<Integer> q = new LinkedList<>();
                q.add(i);
                color[i] = 0;
                while (!q.isEmpty()) {
                    int u = q.poll();
                    for (int v : adj.get(u)) {
                        if (color[v] == -1) {
                            color[v] = 1 - color[u];
                            q.add(v);
                        } else if (color[v] == color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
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
    isBipartite(adj) {
        const n = adj.length;
        const color = new Array(n).fill(-1);
        for (let i = 0; i < n; i++) {
            if (color[i] === -1) {
                const q = [];
                q.push(i);
                color[i] = 0;
                while (q.length > 0) {
                    const u = q.shift();
                    for (const v of adj[u]) {
                        if (color[v] === -1) {
                            color[v] = 1 - color[u];
                            q.push(v);
                        } else if (color[v] === color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }
}
```

### Python3
```python
class Solution:
    def isBipartite(self, adj: list[list[int]]) -> bool:
        n = len(adj)
        color = [-1] * n
        for i in range(n):
            if color[i] == -1:
                from collections import deque
                q = deque([i])
                color[i] = 0
                while q:
                    u = q.popleft()
                    for v in adj[u]:
                        if color[v] == -1:
                            color[v] = 1 - color[u]
                            q.append(v)
                        elif color[v] == color[u]:
                            return False
        return True
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

I start by reading the number of vertices from the length of the adjacency list and create a color array of the same size, filling it with -1. That single value tells me later whether a node has been visited and what color it received.

Next comes the outer loop that walks over every possible starting vertex. This is important because the graph can have several disconnected pieces. Skipping this loop would leave some components unchecked and could give a wrong answer.

When I find an uncolored vertex I push it into a queue and immediately paint it with color 0. The choice of 0 or 1 for the first node does not matter; any fixed starting color works.

Inside the BFS I repeatedly take the front node. For every neighbor I perform two simple checks:

- If the neighbor’s color is still -1 I have never seen it, so I flip the current color (1 minus the current color) and push the neighbor. This guarantees that adjacent nodes always receive opposite colors.
- If the neighbor already has a color and that color equals the current node’s color, two adjacent nodes share the same color. That is exactly the definition of a non-bipartite graph, so I return false at once.

When the queue becomes empty the current component has been fully colored without conflicts. I go back to the outer loop and look for the next uncolored vertex. If the outer loop finishes and I never returned false, every component was successfully two-colored and the whole graph is bipartite.

The same logic is written in all four languages. The only differences are the way queues and arrays are declared; the decision flow stays identical.

## Examples

**Example 1**  
Input: adj = [[1], [0, 2], [1]]  
The graph is a simple path 0-1-2.  
I color 0 with 0, then 1 with 1, then 2 with 0. No conflicts appear, so the answer is true.

**Example 2**  
Input: adj = [[3, 2], [2], [0, 1, 3], [0, 2]]  
There is a triangle among vertices 0, 2 and 3.  
When I color 0 with 0 and later try to color both 2 and 3, one of them will end up with the same color as its already-colored neighbor. The algorithm detects the conflict and returns false.

**Example 3**  
Input: a disconnected graph that contains one bipartite component and one odd cycle.  
The algorithm starts a new BFS for each component. As soon as it reaches the component with the odd cycle it returns false, correctly rejecting the whole graph.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `bipartite.cpp`.  
2. Compile with `g++ -std=c++17 bipartite.cpp -o bipartite`.  
3. Run `./bipartite` and feed the adjacency list through standard input or hard-code a test case inside main.

**Java**  
1. Save the code in `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run `java Solution` and supply the graph data.

**JavaScript**  
1. Save the code in `bipartite.js`.  
2. Run with Node: `node bipartite.js`.  
3. You can call the method from a small driver script that builds the adjacency list.

**Python3**  
1. Save the code in `bipartite.py`.  
2. Run `python3 bipartite.py`.  
3. Add a short driver at the bottom that creates the adjacency list and prints the result.

In every language the core function only needs the adjacency list; you can wrap it with any input-reading code you like.

## Notes & Optimizations

- The algorithm works for both connected and disconnected graphs because of the outer loop over all vertices.
- Self-loops would immediately make the graph non-bipartite; the color check catches them because a node would be adjacent to itself and therefore require two different colors.
- An alternative is to use DFS instead of BFS. The color logic stays the same; only the traversal order changes. BFS is usually easier for beginners and avoids recursion depth limits on large graphs.
- The space can be reduced slightly by using a boolean array plus a separate visited array, but the single color array is cleaner and already O(V).
- Time complexity is optimal for this problem; every edge must be examined at least once in the worst case.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
