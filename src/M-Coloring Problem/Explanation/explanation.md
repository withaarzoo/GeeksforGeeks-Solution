# M-Coloring Problem - GeeksforGeeks Solution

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
The M-Coloring Problem asks whether an undirected graph can be colored using at most m different colors so that no two adjacent vertices share the same color.  

You are given an adjacency list that represents the graph and an integer m. The vertices are numbered from 0 to V-1. The graph may be connected or disconnected.  

Your task is to return true if it is possible to color the graph under the given limit, otherwise return false. This is a classic graph coloring problem that appears frequently in competitive programming and DSA interviews.

## Constraints
- Number of vertices V = adj.size() satisfies V ≤ 10
- Every neighbor index is a valid vertex: 0 ≤ adj[i][j] < V
- 1 ≤ m ≤ V

Because V is very small, an exponential solution is acceptable and expected.

## Intuition
The first thing I noticed is that the graph is tiny—at most ten vertices. That immediately suggests trying every possible color assignment is realistic.  

Graph coloring is about assigning colors while respecting the “no two neighbors get the same color” rule. The natural way to explore all possibilities is backtracking: color one vertex at a time, check safety, and undo the choice if it leads to a dead end.  

Since the expected time complexity is O(V * m^V), a pure backtracking search matches the required bounds perfectly.

## Approach
I keep an array that records the color of every vertex (0 means uncolored).  

I start at vertex 0 and try each of the m colors one by one. For a chosen color I look at all neighbors of the current vertex. If any neighbor already has that color, I skip it.  

When a color is safe I assign it and move to the next vertex. If I ever color the last vertex successfully, I return true.  

If I run out of colors for a vertex, I erase its color and go back to the previous vertex to try a different choice. Because the recursion walks through every vertex in order, disconnected components are handled automatically.

## Data Structures Used
- Adjacency list (vector / ArrayList / list of lists) – already given by the problem; it stores the neighbors of each vertex.
- Color array of size V – stores the color currently assigned to each vertex. Index i holds the color of vertex i. Zero means the vertex is still free.
- Recursion stack – implicit; depth is at most V because we color vertices sequentially.

These structures are enough. No extra maps, queues or sets are required.

## Operations & Behavior Summary
1. Create a color array of size V filled with zeros.  
2. Call a recursive helper starting at vertex 0.  
3. If the current vertex index equals V, every vertex has a color → return true.  
4. For the current vertex try colors 1 to m:  
   - Check whether any neighbor already uses this color.  
   - If safe, write the color into the array and recurse to the next vertex.  
   - If the recursive call succeeds, propagate true upward.  
   - Otherwise erase the color (set it back to 0) and try the next color.  
5. If no color works for the current vertex, return false so the previous call can backtrack.

## Complexity

| Complexity       | Value          | Explanation |
|------------------|----------------|-------------|
| Time Complexity  | O(V * m^V)     | In the worst case every vertex tries all m colors and the call tree has height V. Multiplying by V accounts for the safety checks performed at each step. |
| Space Complexity | O(V)           | The color array needs O(V) space. The recursion depth is also O(V). No other auxiliary structures grow with input size. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool isSafe(int node, vector<vector<int>> &adj, vector<int> &color, int c) {
        for (int neigh : adj[node]) {
            if (color[neigh] == c) return false;
        }
        return true;
    }

    bool solve(int node, vector<vector<int>> &adj, int m, vector<int> &color) {
        if (node == (int)adj.size()) return true;
        for (int c = 1; c <= m; c++) {
            if (isSafe(node, adj, color, c)) {
                color[node] = c;
                if (solve(node + 1, adj, m, color)) return true;
                color[node] = 0;
            }
        }
        return false;
    }

    bool graphColoring(vector<vector<int>> &adj, int m) {
        int V = adj.size();
        vector<int> color(V, 0);
        return solve(0, adj, m, color);
    }
};
```

### Java
```java
class Solution {
    private boolean isSafe(int node, ArrayList<ArrayList<Integer>> adj, int[] color, int c) {
        for (int neigh : adj.get(node)) {
            if (color[neigh] == c) return false;
        }
        return true;
    }

    private boolean solve(int node, ArrayList<ArrayList<Integer>> adj, int m, int[] color) {
        if (node == adj.size()) return true;
        for (int c = 1; c <= m; c++) {
            if (isSafe(node, adj, color, c)) {
                color[node] = c;
                if (solve(node + 1, adj, m, color)) return true;
                color[node] = 0;
            }
        }
        return false;
    }

    public boolean graphColoring(ArrayList<ArrayList<Integer>> adj, int m) {
        int V = adj.size();
        int[] color = new int[V];
        return solve(0, adj, m, color);
    }
}
```

### JavaScript
```javascript
class Solution {
    isSafe(node, adj, color, c) {
        for (let neigh of adj[node]) {
            if (color[neigh] === c) return false;
        }
        return true;
    }

    solve(node, adj, m, color) {
        if (node === adj.length) return true;
        for (let c = 1; c <= m; c++) {
            if (this.isSafe(node, adj, color, c)) {
                color[node] = c;
                if (this.solve(node + 1, adj, m, color)) return true;
                color[node] = 0;
            }
        }
        return false;
    }

    graphColoring(adj, m) {
        let V = adj.length;
        let color = new Array(V).fill(0);
        return this.solve(0, adj, m, color);
    }
}
```

### Python3
```python
class Solution:
    def isSafe(self, node, adj, color, c):
        for neigh in adj[node]:
            if color[neigh] == c:
                return False
        return True

    def solve(self, node, adj, m, color):
        if node == len(adj):
            return True
        for c in range(1, m + 1):
            if self.isSafe(node, adj, color, c):
                color[node] = c
                if self.solve(node + 1, adj, m, color):
                    return True
                color[node] = 0
        return False

    def graphColoring(self, adj, m):
        V = len(adj)
        color = [0] * V
        return self.solve(0, adj, m, color)
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)
The logic is identical across all four languages; only syntax changes.

I first write a tiny helper that answers one question: “Is color c safe for this vertex right now?”  
It simply walks through the adjacency list of the vertex. If it finds any neighbor that already carries color c it returns false; otherwise it returns true. This is the only place the coloring rule is enforced.

The main recursive function receives the index of the vertex I am about to color.  
When that index reaches V I know the whole graph is colored and I return true.

For the current vertex I loop from color 1 to color m.  
For each candidate I call the safety helper.  
If the color is safe I store it in the color array and make a recursive call for the next vertex.  
If that call ever returns true I bubble the success all the way up.  
If it returns false I clear the color (set it back to 0) and try the next candidate.  

After the loop finishes without success I return false, telling the previous call that this branch is dead.

The public entry point only creates the color array of size V (all zeros) and starts the recursion from vertex 0.  

Because vertices are examined in increasing order, the same code works for both connected and disconnected graphs. Edge cases such as m = 1 on a graph that contains an edge, or a completely isolated set of vertices, are handled naturally by the same backtracking process.

## Examples

**Example 1**  
Input: adj = [[1,3,2], [0,3], [3,0], [1,2,0]], m = 3  
Output: true  

Trace:  
- Vertex 0 can take color 1.  
- Vertex 1 can take color 2 (neighbor 0 is 1).  
- Vertex 2 can also take color 2 (its neighbors are not 2).  
- Vertex 3 can take color 3 (neighbors have 1 and 2).  
All vertices colored → true.

**Example 2**  
Input: adj = [[1,2], [0,2], [0,1]], m = 2  
Output: false  

Trace:  
Vertices 0, 1 and 2 form a triangle.  
After coloring 0 with 1 and 1 with 2, vertex 2 sees both colors already used by its two neighbors. No third color is allowed, so every branch fails → false.

**Example 3** (disconnected)  
Input: adj = [[], [], []], m = 1  
Output: true  

Three isolated vertices can all receive the single available color.

## How to Use / Run Locally
1. Copy the code for the language you want into a file (e.g. `main.cpp`, `Main.java`, `solution.js`, `solution.py`).  
2. Add a small driver that builds an adjacency list and calls the function.  
3. Compile / run:  
   - C++: `g++ main.cpp -o main && ./main`  
   - Java: `javac Main.java && java Main`  
   - JavaScript: `node solution.js`  
   - Python: `python3 solution.py`  
4. Print the boolean result to verify against the sample inputs.

## Notes & Optimizations
- The solution is optimal for the given constraints (V ≤ 10). Improving the asymptotic bound is unnecessary.  
- You could add a degree check or try coloring high-degree vertices first, but that only helps constant factors and makes the code longer.  
- If m is larger than the maximum degree + 1, Brooks’ theorem guarantees a coloring exists for connected graphs that are not complete or odd cycles; the backtracking still works and will find it quickly.  
- Watch out for the empty graph (V = 0) and for m = 0; both are outside the stated constraints but easy to guard if needed.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
