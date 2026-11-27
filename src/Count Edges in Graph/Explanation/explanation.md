# Count Edges in Graph - GeeksforGeeks Solution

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

You are given an undirected graph with V vertices numbered from 0 to V-1. The graph is provided as an adjacency list called adj. For every vertex i, adj[i] stores the list of vertices that are directly connected to i.

Your task is to count and return the total number of edges present in this undirected graph.

This is a classic graph problem that appears frequently in competitive programming and DSA practice. The key challenge is to correctly handle the fact that each edge is stored twice in an undirected adjacency list representation.

## Constraints

- 1 ≤ adj.size() ≤ 10^4
- 0 ≤ adj[i][j] < adj.size()

## Intuition

The first thing I noticed is that the graph is undirected. In an undirected graph represented by an adjacency list, every edge between two vertices u and v appears twice — once in adj[u] and once in adj[v].

If I simply add up the lengths of all the lists inside adj, I get twice the actual number of edges. Dividing that sum by 2 immediately gives the correct answer. This observation is the foundation of the entire solution and keeps the approach extremely simple and efficient.

## Approach

I start with a variable that will store the total degree sum and initialize it to zero.

Then I walk through every list in the adjacency list and add the size of that list to my running total.

Once I have finished processing all vertices, I divide the accumulated sum by 2 and return the result.

Because every edge is counted exactly twice, the division produces the exact number of unique edges. No extra data structures or complicated traversals are required.

## Data Structures Used

- Adjacency List (given as input): This is the standard way the graph is provided. I only read from it and never modify it.
- A single integer variable: Used to accumulate the sum of all list sizes. No additional arrays, maps, or sets are needed.

## Operations & Behavior Summary

1. Initialize a counter to zero.
2. Iterate over every vertex’s neighbor list.
3. Add the length of the current neighbor list to the counter.
4. After processing all vertices, divide the counter by 2.
5. Return the final value as the total number of edges.

This sequence of operations works for both connected and disconnected graphs and correctly handles isolated vertices (their list size is zero).

## Complexity

| Complexity Type   | Value     | Explanation                                                                 |
|-------------------|-----------|-----------------------------------------------------------------------------|
| Time Complexity   | O(V)      | V is the number of vertices (adj.size()). We only look at the length of each list once. |
| Space Complexity  | O(1)      | Only a constant amount of extra space is used for the counter variable.     |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int countEdges(vector<vector<int>> &adj) {
        int total = 0;
        for (auto &list : adj) {
            total += list.size();
        }
        return total / 2;
    }
};
```

### Java
```java
class Solution {
    public int countEdges(ArrayList<ArrayList<Integer>> adj) {
        int total = 0;
        for (ArrayList<Integer> list : adj) {
            total += list.size();
        }
        return total / 2;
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
    countEdges(adj) {
        let total = 0;
        for (let list of adj) {
            total += list.length;
        }
        return total / 2;
    }
}

```

### Python3
```python
class Solution:
    def countEdges(self, adj: list[list[int]]) -> int:
        total = 0
        for lst in adj:
            total += len(lst)
        return total // 2

```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

Across all four languages the logic remains identical. I declare an integer (or number) variable that starts at zero. This variable will hold the sum of every adjacency list’s length.

I then loop over the outer list. In C++ I use a range-based for loop over the vector of vectors. In Java I iterate over the ArrayList of ArrayLists. In JavaScript I use a for-of loop on the array of arrays. In Python I simply loop over the list of lists.

Inside the loop I add the current list’s size (or length) to the running total. After the loop finishes, the total equals twice the number of edges. Integer division by 2 (or floor division in Python) produces the final answer.

This approach automatically handles edge cases such as:
- Isolated vertices (their contribution is zero)
- Fully connected components
- Graphs with only one or two vertices

No special checks are required because the mathematical property of undirected graphs guarantees correctness.

## Examples

**Example 1**  
Input: adj = [[1, 2], [0, 2], [0, 1, 3], [2]]  

The edges are (0-1), (0-2), (1-2), (2-3).  
Sum of list sizes = 2 + 2 + 3 + 1 = 8  
Number of edges = 8 / 2 = 4  

**Example 2**  
Input: adj = [[1], [0, 2], [1, 3], [2]]  

The edges are (0-1), (1-2), (2-3).  
Sum of list sizes = 1 + 2 + 2 + 1 = 6  
Number of edges = 6 / 2 = 3  

**Example 3**  
Input: adj = [[], [], []]  

Three isolated vertices.  
Sum of list sizes = 0  
Number of edges = 0  

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named main.cpp.  
2. Compile with: g++ -std=c++17 main.cpp -o main  
3. Run with: ./main  

**Java**  
1. Place the Java code inside a class named Solution and wrap it in a Main class that creates a Solution object and calls the method.  
2. Compile with: javac Main.java  
3. Run with: java Main  

**JavaScript**  
1. Save the code in a file named solution.js.  
2. Run with Node.js: node solution.js  

**Python3**  
1. Save the code in a file named solution.py.  
2. Run with: python3 solution.py  

In each language you will need to add a small driver that creates a sample adjacency list and prints the result of countEdges.

## Notes & Optimizations

The solution is already optimal in both time and space for the given constraints. Because we only need the lengths of the lists, we never iterate over the individual edges, which keeps the time complexity linear in the number of vertices.

An alternative way to solve the same problem would be to perform a full DFS or BFS and mark visited edges, but that would be slower and use extra memory. The degree-sum approach is clearly superior for this specific task.

One subtle point worth remembering: if the input ever contained self-loops or parallel edges stored in a non-standard way, the formula would still work as long as each undirected edge appears exactly twice in the adjacency list.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
