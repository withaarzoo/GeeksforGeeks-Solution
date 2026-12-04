# Directed Graph Cycle - GeeksforGeeks Solution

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

You are given a directed graph with V vertices numbered from 0 to V-1. The graph is represented using an adjacency list called adj, where adj[u] contains all the vertices you can reach directly from vertex u through a directed edge.

Your task is to check whether this directed graph contains a cycle or not. Return true if a cycle exists, otherwise return false.

The graph can have multiple connected components. Self-loops are allowed, but there are no repeated edges between the same pair of vertices.

This is a classic problem of cycle detection in a directed graph using DFS.

## Constraints

- 1 ≤ adj.size() ≤ 10^5
- 0 ≤ adj[i][j] < adj.size()

The expected time complexity is O(V + E) and the auxiliary space should be O(V).

## Intuition

When I first looked at this problem, I realized that detecting a cycle in a directed graph is different from an undirected graph. In a directed graph, a cycle forms only when you can reach a node that is already part of the current path you are exploring.

A simple visited array is not enough. A node might already be visited through some other path, but that does not mean there is a cycle. I needed a way to know which nodes are still active on the current DFS path. That is why I decided to keep an extra recursion stack (or path tracker) along with the normal visited array.

## Approach

I used Depth First Search (DFS) to detect the cycle.

I keep two boolean arrays:
- visited: marks nodes that have been completely processed
- recStack: marks nodes that are currently on the active DFS path

I start DFS from every unvisited node so that I cover all components of the graph.

When I enter a node, I mark it visited and also mark it present in the recursion stack. Then I explore all its neighbours:

- If a neighbour is not visited, I call DFS on it. If that call finds a cycle, I immediately return true.
- If a neighbour is already visited and is also present in the recursion stack, I have found a back edge that forms a cycle, so I return true.

After exploring all neighbours of a node, I remove it from the recursion stack because the path through this node is now finished.

If no such back edge is found after checking the entire graph, the answer is false.

## Data Structures Used

- Adjacency List (vector / ArrayList / list): Given as input. Efficient for storing directed edges and iterating over neighbours.
- Boolean visited array of size V: Tracks which nodes have already been fully processed.
- Boolean recStack (recursion stack) array of size V: Tracks the nodes that are currently part of the active DFS path. This is the key structure that helps detect back edges leading to a cycle.

These two arrays together give me the information needed to distinguish between a finished node and a node still on the current path.

## Operations & Behavior Summary

1. Create two boolean arrays of size V and initialize them to false.
2. Loop through every node from 0 to V-1.
3. If the node is not visited, start a DFS from it.
4. Inside DFS:
   - Mark the current node as visited and put it on the recursion stack.
   - For every neighbour of the current node:
     - If the neighbour is not visited, recursively call DFS on it.
     - If the neighbour is already on the recursion stack, a cycle exists → return true.
   - After finishing all neighbours, remove the current node from the recursion stack.
5. If any DFS call returns true, the whole function returns true.
6. If the loop finishes without finding any cycle, return false.

## Complexity

| Type              | Complexity | Explanation                                      |
|-------------------|------------|--------------------------------------------------|
| Time Complexity   | O(V + E)   | Every vertex and every edge is processed a constant number of times. |
| Space Complexity  | O(V)       | Two boolean arrays of size V plus the recursion stack depth which can be at most V. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    bool isCyclic(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> visited(V, false);
        vector<bool> recStack(V, false);
        
        for(int i = 0; i < V; i++) {
            if(!visited[i]) {
                if(dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
  private:
    bool dfs(int node, vector<vector<int>>& adj, vector<bool>& visited, vector<bool>& recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(int neighbour : adj[node]) {
            if(!visited[neighbour]) {
                if(dfs(neighbour, adj, visited, recStack)) {
                    return true;
                }
            }
            else if(recStack[neighbour]) {
                return true;
            }
        }
        
        recStack[node] = false;
        return false;
    }
};
```

### Java
```java
class Solution {
    public boolean isCyclic(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] visited = new boolean[V];
        boolean[] recStack = new boolean[V];
        
        for(int i = 0; i < V; i++) {
            if(!visited[i]) {
                if(dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    private boolean dfs(int node, ArrayList<ArrayList<Integer>> adj, boolean[] visited, boolean[] recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(int neighbour : adj.get(node)) {
            if(!visited[neighbour]) {
                if(dfs(neighbour, adj, visited, recStack)) {
                    return true;
                }
            }
            else if(recStack[neighbour]) {
                return true;
            }
        }
        
        recStack[node] = false;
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
    isCyclic(adj) {
        const V = adj.length;
        const visited = new Array(V).fill(false);
        const recStack = new Array(V).fill(false);
        
        for(let i = 0; i < V; i++) {
            if(!visited[i]) {
                if(this.dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    dfs(node, adj, visited, recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(const neighbour of adj[node]) {
            if(!visited[neighbour]) {
                if(this.dfs(neighbour, adj, visited, recStack)) {
                    return true;
                }
            }
            else if(recStack[neighbour]) {
                return true;
            }
        }
        
        recStack[node] = false;
        return false;
    }
}
```

### Python3
```python
class Solution:
    def isCyclic(self, adj: list[list[int]]) -> bool:
        V = len(adj)
        visited = [False] * V
        recStack = [False] * V
        
        for i in range(V):
            if not visited[i]:
                if self.dfs(i, adj, visited, recStack):
                    return True
        return False
    
    def dfs(self, node, adj, visited, recStack):
        visited[node] = True
        recStack[node] = True
        
        for neighbour in adj[node]:
            if not visited[neighbour]:
                if self.dfs(neighbour, adj, visited, recStack):
                    return True
            elif recStack[neighbour]:
                return True
        
        recStack[node] = False
        return False
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is the same across all four languages. Only the syntax changes.

I first find the number of vertices V from the size of the adjacency list.

I create two boolean arrays (or vectors/lists) of size V. One is for visited and the other is for the recursion stack. Both start as false.

Then I run a loop from 0 to V-1. For every node that has not been visited yet, I call the DFS helper function. If that helper ever returns true, I know a cycle exists and I can stop early.

Inside the DFS helper:
- I mark the current node as visited.
- I also mark it as present on the recursion stack. This means “I am currently exploring a path that includes this node”.
- I then look at every neighbour of this node.
  - If the neighbour has never been visited, I recursively call DFS on it. If the recursive call finds a cycle, I return true.
  - If the neighbour is already visited and is still marked on the recursion stack, that means I have reached an ancestor node through a directed edge. This is a cycle, so I return true immediately.
- After I finish checking all neighbours, I set the recursion stack entry of the current node back to false. The path through this node is complete, so it should no longer be considered part of any active path.

If the DFS from a starting node never finds a cycle, it returns false and the outer loop continues to the next unvisited node.

This approach correctly handles self-loops (a node pointing to itself will be on the recursion stack when we look at the neighbour) and graphs with multiple components.

## Examples

**Example 1**

Input: adj = [[1], [2], [0, 3], []]

The edges are 0 → 1, 1 → 2, 2 → 0, 2 → 3.

There is a clear cycle: 0 → 1 → 2 → 0.

When DFS reaches node 2 and looks at neighbour 0, node 0 is still on the recursion stack, so the algorithm returns true.

**Example 2**

Input: adj = [[1, 2], [2], [3], []]

The edges are 0 → 1, 0 → 2, 1 → 2, 2 → 3.

There is no way to go back to any previous node on the same path. Every node is finished before any later path can reach it again. The algorithm returns false.

**Example 3 (Self-loop)**

Input: adj = [[0]]

Node 0 has an edge to itself. When we process node 0, we mark it on the recursion stack and then see that its neighbour (0) is already on the stack. The algorithm correctly returns true.

## How to Use / Run Locally

**C++**
1. Copy the C++ solution into a file named `main.cpp`.
2. Make sure you have a C++ compiler installed (g++ works fine).
3. Compile with: `g++ -o cycle main.cpp`
4. Run with: `./cycle`
5. You will need to add a main function that reads the adjacency list and calls `isCyclic`.

**Java**
1. Copy the Java solution into a file named `Solution.java`.
2. Compile with: `javac Solution.java`
3. Run with: `java Solution`
4. Add a main method that creates the adjacency list and prints the result of `isCyclic`.

**JavaScript**
1. Copy the JavaScript solution into a file named `solution.js`.
2. Run with Node.js: `node solution.js`
3. You can call the method on a Solution instance and print the boolean result.

**Python3**
1. Copy the Python solution into a file named `solution.py`.
2. Run with: `python3 solution.py`
3. Create an instance of Solution and call `isCyclic` with your adjacency list.

For all languages you will need to write a small driver/main section that builds the adjacency list according to the problem input format and prints true or false.

## Notes & Optimizations

- The recursion depth can reach V in the worst case (a long chain). For very large V you may hit stack overflow in some languages. An iterative DFS using an explicit stack is possible but a bit more complicated to implement correctly with the recursion-stack tracking.
- Kahn’s algorithm (BFS with indegrees) is another popular way to detect cycles in directed graphs. It also runs in O(V + E) and avoids recursion, so it can be more robust for large graphs.
- Self-loops are correctly handled by the recursion stack method because a node is already marked on the stack when we examine its self-edge.
- The solution assumes the adjacency list contains no duplicate edges, which matches the problem statement.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
