# Total Point Counts from Intervals - GeeksforGeeks Solution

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

You are given an integer `n` that represents the number of points numbered from 0 to n-1. You are also given a 2D array called `intervals`. Each entry in intervals is of the form [l, r, count]. This means you must add the value `count` to every point that lies between index l and index r (both ends included).

At the beginning every point has a count of 0. After you finish applying all the given operations, you must return an array of size n that shows the final total count at each point.

This is a classic range-update problem that appears frequently in competitive programming and DSA practice sets, especially on platforms like GeeksforGeeks.

## Constraints

- 1 ≤ n, intervals.size() ≤ 10⁵
- intervals[i].size() = 3
- 0 ≤ l ≤ r ≤ n-1
- 1 ≤ count ≤ 10⁴

Because both n and the number of intervals can be as large as 100000, any solution that updates every point inside a range one by one will be too slow.

## Intuition

The first thing that stands out is the size of the input. A simple nested loop that walks through every interval and then every index inside that interval would easily exceed time limits.

I remembered that range updates can be handled efficiently with a difference array (also called a prefix-sum trick). Instead of adding the value to every cell, I only mark the start and the end of the update. Later a single left-to-right pass turns those marks into the real counts. This idea is both simple and fast enough for the given limits.

## Approach

1. Create an array of size n filled with zeros. This array will store the final answer.
2. For every interval [l, r, count]:
   - Add `count` at index l.
   - If r + 1 is still a valid index, subtract `count` at index r + 1.
3. After processing all intervals, walk through the array from left to right and keep a running sum. At each position replace the current value with the running sum.
4. The array now contains the correct total count for every point. Return it.

This method turns every range update into two constant-time operations and then finishes with a linear pass.

## Data Structures Used

- A one-dimensional array (or vector / list) of size n.  
  It first acts as a difference array that records the start and end of each update. After the prefix-sum step it becomes the final answer array. No extra data structures are needed.

## Operations & Behavior Summary

- Initialize a result array of length n with all zeros.
- For each interval:
  - Place a positive mark at the left endpoint.
  - Place a negative mark just after the right endpoint (if it exists).
- Compute the prefix sum of the result array.
- The prefix-sum values are exactly the final counts at every point.
- Return the result array.

## Complexity

| Type              | Value     | Explanation |
|-------------------|-----------|-------------|
| Time Complexity   | O(m + n)  | m is the number of intervals. We spend O(m) time placing the difference marks and O(n) time computing the prefix sums. |
| Space Complexity  | O(n)      | We need an array of size n to store the answer. No additional significant space is used beyond the output. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> pointCounts(int n, vector<vector<int>> &intervals) {
        vector<int> res(n, 0);
        for (auto &it : intervals) {
            int l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (int i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
};
```

### Java
```java
class Solution {
    public int[] pointCounts(int n, int[][] intervals) {
        int[] res = new int[n];
        for (int[] it : intervals) {
            int l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (int i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */

class Solution {
    pointCounts(n, intervals) {
        let res = new Array(n).fill(0);
        for (let it of intervals) {
            let l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (let i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
}

```

### Python3
```python
class Solution:
    def pointCounts(self, n: int, intervals: list[list[int]]) -> list[int]:
        res = [0] * n
        for l, r, c in intervals:
            res[l] += c
            if r + 1 < n:
                res[r + 1] -= c
        for i in range(1, n):
            res[i] += res[i - 1]
        return res
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages. Only the syntax changes.

I start by allocating an array of length n and filling it with zeros. This array will hold both the difference marks and the final counts, so I do not need a second array.

I then iterate over every interval. For an interval that says “add count from l to r”, I simply write +count at position l. That single write means “starting from here, the running total should increase by count”. If the range does not reach the very end of the array, I also write –count at position r + 1. That write cancels the earlier addition once we pass the right endpoint.

After all intervals have been processed, the array still contains only these + and – marks. To turn the marks into real values I walk from left to right while keeping a running sum. At every index I add the current mark into the running sum and immediately store the new running sum back into the same index. Because each position inherits the sum from the previous position, every addition continues until it is cancelled by its matching subtraction.

When the loop finishes, every cell already holds the correct final count. I simply return the array.

Edge cases are handled naturally: if a range ends at the last index, no subtraction is needed; if a range starts at index 0, the first mark is placed at the beginning of the array. Empty intervals never appear because of the constraints.

## Examples

**Example 1**  
Input: n = 5, intervals = [[0, 1, 9], [1, 3, 5], [2, 4, 7]]  
Output: [9, 14, 12, 12, 7]

Trace:  
- After first interval the difference array is [9, 0, –9, 0, 0]  
- After second interval: [9, 5, –9, 0, –5]  
- After third interval: [9, 5, –2, 0, –5]  
- Prefix sums produce [9, 14, 12, 12, 7]

**Example 2**  
Input: n = 4, intervals = [[0, 2, 2], [1, 3, 3]]  
Output: [2, 5, 5, 3]

Trace:  
- Difference marks: [2, 3, 0, –2]  
- Prefix sums: [2, 5, 5, 3]

**Example 3**  
Input: n = 1, intervals = [[0, 0, 10]]  
Output: [10]

The single point receives the full count and no out-of-bound subtraction is attempted.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile with: `g++ -std=c++17 main.cpp -o main`  
3. Run with: `./main`  
4. Feed the input according to the problem format (first n, then the list of intervals).

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile with: `javac Solution.java`  
3. Run with: `java Solution`  
4. Provide input through standard input or a simple driver method.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js: `node solution.js`  
3. You can hard-code the test cases or read from the command line using process.argv.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with: `python3 solution.py`  
3. Input can be read with the built-in `input()` function or hard-coded for quick testing.

In every language the core function expects an integer n and a list/array of intervals and returns the final count array.

## Notes & Optimizations

- The solution already meets the expected O(m + n) time and O(n) space bounds. No further asymptotic improvement is possible because the output itself is of size n.
- If the problem ever asked only for the count at a few specific points instead of the whole array, a Fenwick tree or segment tree could be considered, but that would be overkill here.
- Watch out for integer overflow if the language uses fixed-size integers and the sum of counts becomes very large. In the given constraints the maximum possible value fits inside a 32-bit signed integer, so the code is safe.
- The same difference-array idea works for many similar range-update problems (range increment, range add then query, etc.). Once you understand this pattern you can reuse it in a lot of other competitive-programming questions.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
