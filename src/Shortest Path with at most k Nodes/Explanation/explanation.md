# Shortest Path with at Most K Nodes - GeeksforGeeks Solution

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

We are given a weighted directed graph with V vertices numbered from 0 to V-1. The graph is provided as a list of edges where each edge is written as [u, v, w]. This means there is a directed edge from u to v that costs w.

We also get three integers: src (starting node), dst (destination node), and k.

The task is to find the cheapest cost to go from src to dst while using at most k intermediate nodes. If no such path exists, return -1.

An intermediate node is any node that sits between the source and the destination on the path. A path with zero intermediate nodes is simply a direct edge from src to dst. A path with one intermediate node looks like src → some node → dst, and so on.

Because the graph is directed, the cost of going from u to v can be different from the cost of going from v to u.

## Constraints

- 1 ≤ V ≤ 100
- 0 ≤ number of edges ≤ 10⁴
- 0 ≤ src, dst < V
- 0 ≤ u, v < V
- 1 ≤ w ≤ 10⁴

## Intuition

The first thing that stands out is the hard limit on the number of intermediate nodes. A normal shortest-path algorithm like Dijkstra would happily return the overall cheapest path even if that path uses far more than k intermediate nodes. That answer would be wrong for this problem.

I realized that each intermediate node corresponds to one extra edge on the path. So “at most k intermediate nodes” simply means “at most k+1 edges”.

This observation points straight to a limited version of the Bellman-Ford algorithm. Bellman-Ford works by repeatedly relaxing every edge. If I stop after exactly k+1 relaxation rounds, I have considered only those paths that use at most k intermediate nodes. That matches the problem requirement perfectly.

## Approach

I keep an array that stores the cheapest cost found so far to reach every node. At the beginning the cost of the source is 0 and every other node is set to infinity.

Then I perform k+1 rounds of edge relaxation. In each round I look at every edge [u, v, w]. If I already know a finite cost to reach u, and if going from u to v improves the cost of v, I record that improvement.

I never update the distance array while I am still scanning the edges of the current round. Instead I write the improvements into a temporary copy. Only after the whole round finishes do I replace the main distance array with the temporary one. This prevents a newly discovered path from being extended further inside the same round, which would effectively allow more edges than I am allowed.

After the last round I simply look at the value stored for the destination. If it is still infinity, no valid path exists and I return -1. Otherwise I return that value.

## Data Structures Used

- Distance array of size V  
  Stores the cheapest cost found so far to reach each node. I need random access by node index, so a plain array is ideal.

- Temporary distance array of size V  
  Used only inside each relaxation round so that updates from the current round do not affect other updates in the same round.

- Input edge list  
  The algorithm never builds an adjacency list. It simply iterates over the given list of edges repeatedly. This keeps both the code and the extra memory very small.

## Operations & Behavior Summary

1. Create a distance array and set every entry to infinity except the source, which is set to 0.
2. Repeat the following k+1 times:
   - Make a full copy of the current distance array.
   - For every edge [u, v, w]:
     - If the cost of u is finite and cost[u] + w is smaller than the temporary cost of v, update the temporary cost of v.
   - Replace the main distance array with the temporary array.
3. After the loop, check the cost of the destination. Return -1 if it is still infinity, otherwise return the cost.

## Complexity

| Metric            | Value     | Explanation |
|-------------------|-----------|-------------|
| Time Complexity   | O(k · E)  | We perform k+1 full passes over the edge list. Each pass examines every edge once. E is the number of edges. |
| Space Complexity  | O(V)      | Only two arrays of size V are needed. No adjacency list or other large structures are allocated. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int findCheapestCost(int V, vector<vector<int>>& edges, int src, int dst, int k) {
        vector<int> dist(V, INT_MAX);
        dist[src] = 0;
        for (int i = 0; i <= k; i++) {
            vector<int> temp = dist;
            for (auto &e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != INT_MAX && dist[u] + w < temp[v]) {
                    temp[v] = dist[u] + w;
                }
            }
            dist = temp;
        }
        return dist[dst] == INT_MAX ? -1 : dist[dst];
    }
};
```

### Java
```java
class Solution {
    public int findCheapestCost(int V, int[][] edges, int src, int dst, int k) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        for (int i = 0; i <= k; i++) {
            int[] temp = Arrays.copyOf(dist, V);
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < temp[v]) {
                    temp[v] = dist[u] + w;
                }
            }
            dist = temp;
        }
        return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst];
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} V
 * @param {number[][]} edges
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @returns {number}
 */
class Solution {
    findCheapestCost(V, edges, src, dst, k) {
        let dist = new Array(V).fill(Infinity);
        dist[src] = 0;
        for (let i = 0; i <= k; i++) {
            let temp = [...dist];
            for (let e of edges) {
                let u = e[0], v = e[1], w = e[2];
                if (dist[u] !== Infinity && dist[u] + w < temp[v]) {
                    temp[v] = dist[u] + w;
                }
            }
            dist = temp;
        }
        return dist[dst] === Infinity ? -1 : dist[dst];
    }
}
```

### Python3
```python
class Solution:
    def findCheapestCost(self, V: int, edges: list[list[int]], src: int, dst: int, k: int) -> int:
        dist = [float('inf')] * V
        dist[src] = 0
        for _ in range(k + 1):
            temp = dist[:]
            for u, v, w in edges:
                if dist[u] != float('inf') and dist[u] + w < temp[v]:
                    temp[v] = dist[u] + w
            dist = temp
        return -1 if dist[dst] == float('inf') else dist[dst]
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical in every language, so the reasoning below applies to all four implementations.

I start by allocating a distance array of length V. Every cell is filled with a very large number that represents infinity. The cell that belongs to the source is overwritten with 0 because reaching the source costs nothing.

I then enter a loop that runs exactly k+1 times. The loop counter itself is never used for anything else; it only controls how many relaxation rounds I am allowed to perform.

Inside each round I first create an exact copy of the current distance array. All updates written during this round go into the copy, never into the original array. This is the key safeguard that keeps the number of edges under control.

Next I walk through every edge. For an edge that goes from u to v with weight w I ask two simple questions:

- Is the cost of u still infinity? If yes, I cannot usefully use this edge yet, so I skip it.
- Is cost[u] + w smaller than the value currently stored for v in the temporary array? If yes, I write the better value into the temporary array.

When every edge has been examined, I replace the main distance array with the temporary array. The next round will therefore start from the improved values, but it will still be limited to one additional edge.

After the outer loop finishes I look at the entry for the destination. If it is still the infinity sentinel, no path that respects the intermediate-node limit was ever found, so I return -1. Otherwise I return the numeric cost that was computed.

Edge cases are handled automatically by the same logic:

- When src equals dst the answer is 0 (already set at the beginning).
- When k is 0 only direct edges from src to dst are considered.
- When the graph contains no path at all the destination stays infinity and we correctly return -1.

## Examples

Example 1  
Input: V = 6, edges = [[0,1,10],[1,2,20],[1,3,10],[2,5,30],[3,4,10],[4,5,10]], src = 0, dst = 5, k = 2  
Output: 60  

Trace:  
- After 0 edges: only node 0 has cost 0.  
- After 1 edge: node 1 has cost 10.  
- After 2 edges: node 2 has cost 30, node 3 has cost 20.  
- After 3 edges (k+1 = 3): node 5 receives cost 60 via the path 0-1-2-5.  
The longer but cheaper path that uses three intermediate nodes is never considered because we stop after three edges.

Example 2  
Input: V = 3, edges = [[0,1,10],[0,2,50],[1,2,10]], src = 0, dst = 2, k = 1  
Output: 20  

Trace:  
- After 0 edges: node 0 = 0.  
- After 1 edge: node 1 = 10, node 2 = 50.  
- After 2 edges: node 2 is improved to 20 via the path 0-1-2.  
Because k = 1 we are allowed exactly two edges, so the answer 20 is accepted.

Example 3  
Input: V = 3, edges = [[0,1,100],[1,2,100]], src = 0, dst = 2, k = 0  
Output: -1  

Trace:  
With k = 0 we perform only one relaxation round. No direct edge from 0 to 2 exists, so the destination stays infinity and we return -1.

## How to Use / Run Locally

C++  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o solution`.  
3. Run with `./solution`. You will need to add a small driver that reads the input and prints the result.

Java  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`. Again, add a main method that supplies the test cases.

JavaScript  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with `node solution.js`. You can call the method directly from the same file for testing.

Python3  
1. Copy the Python code into a file named `solution.py`.  
2. Run with `python3 solution.py`. Add a few lines at the bottom to create a Solution object and print the answer for sample inputs.

## Notes & Optimizations

The algorithm already matches the expected time bound O(k · E). Because V is at most 100, even a slightly slower approach would still pass, but the current method is both simple and optimal for the given constraints.

If the problem asked for the path itself instead of only the cost, the same framework could be extended by storing a parent pointer for every successful relaxation. That change would not affect the asymptotic complexity.

Negative weights are allowed by the algorithm, but the problem statement guarantees positive edge weights, so we never have to worry about negative cycles.

When k is large (close to V) the algorithm becomes similar to a full Bellman-Ford run. In that case an ordinary Dijkstra with an extra state for the number of stops used can be faster in practice, but the Bellman-Ford style solution stays easier to implement and is already fast enough under the given limits.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
