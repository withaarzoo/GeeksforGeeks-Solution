# Minimize the Heights - GeeksforGeeks Solution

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

You are given an array of tower heights and a positive integer k. For every tower you must either increase its height by k or decrease its height by k. After doing this for all towers, no height is allowed to become negative.

The goal is to find the smallest possible difference between the tallest tower and the shortest tower after these changes.

This is a classic Minimize the Heights problem from GeeksforGeeks. It tests how well you can combine sorting with a greedy choice to reduce the overall range of values.

## Constraints

- 1 ≤ k, arr[i] ≤ 10^7
- 1 ≤ arr.size() ≤ 10^5

These limits mean the solution must run efficiently. A pure O(n²) approach will not pass.

## Intuition

When I first saw the problem I realized that every height has to move by exactly k. That means the final set of heights is completely determined by which towers I choose to raise and which ones I choose to lower.

If I sort the array, the smallest and largest values become easy to track. The best way to shrink the range is to raise the smaller towers and lower the larger ones. The only question is where to draw the line between the two groups. Trying every possible split point after sorting gives me the minimum possible difference without checking every combination.

## Approach

1. Sort the array so the heights are in increasing order.
2. Start with the simple answer: difference between the last and first element.
3. Fix two anchor values — the first element plus k and the last element minus k.
4. Walk through every possible split index i. Treat all towers up to i as increased and all towers after i as decreased.
5. For each split calculate the new minimum and new maximum that would appear.
6. Skip any split that produces a negative height.
7. Keep the smallest difference found across all valid splits.
8. Return that value.

This greedy scan after sorting is enough to solve the Minimize the Heights problem in the required time.

## Data Structures Used

- Array / Vector — the only structure needed. Sorting is performed in place, so no extra containers are required.

## Operations & Behavior Summary

- Sort the input array.
- Record the original maximum-minus-minimum as the initial answer.
- Compute the forced upward value of the smallest tower and the forced downward value of the largest tower.
- For every possible cut position:
  - Find the smallest height that would exist after the cut.
  - Find the largest height that would exist after the cut.
  - Ignore the cut if the smallest height is negative.
  - Update the answer whenever a smaller valid difference appears.
- Return the best difference found.

## Complexity

| Type              | Complexity   | Explanation                                      |
|-------------------|--------------|--------------------------------------------------|
| Time Complexity   | O(n log n)   | Dominated by the sorting step. The later scan is linear. |
| Space Complexity  | O(1)         | Only a few integer variables are used beyond the input array. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int getMinDiff(vector<int> &arr, int k) {
        int n = arr.size();
        sort(arr.begin(), arr.end());
        int ans = arr[n - 1] - arr[0];
        int smallest = arr[0] + k;
        int largest = arr[n - 1] - k;
        for (int i = 0; i < n - 1; i++) {
            int minH = min(smallest, arr[i + 1] - k);
            int maxH = max(largest, arr[i] + k);
            if (minH < 0) continue;
            ans = min(ans, maxH - minH);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int getMinDiff(int[] arr, int k) {
        int n = arr.length;
        Arrays.sort(arr);
        int ans = arr[n - 1] - arr[0];
        int smallest = arr[0] + k;
        int largest = arr[n - 1] - k;
        for (int i = 0; i < n - 1; i++) {
            int minH = Math.min(smallest, arr[i + 1] - k);
            int maxH = Math.max(largest, arr[i] + k);
            if (minH < 0) continue;
            ans = Math.min(ans, maxH - minH);
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    getMinDiff(arr, k) {
        let n = arr.length;
        arr.sort((a, b) => a - b);
        let ans = arr[n - 1] - arr[0];
        let smallest = arr[0] + k;
        let largest = arr[n - 1] - k;
        for (let i = 0; i < n - 1; i++) {
            let minH = Math.min(smallest, arr[i + 1] - k);
            let maxH = Math.max(largest, arr[i] + k);
            if (minH < 0) continue;
            ans = Math.min(ans, maxH - minH);
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def getMinDiff(self, arr: list[int], k: int) -> int:
        n = len(arr)
        arr.sort()
        ans = arr[n - 1] - arr[0]
        smallest = arr[0] + k
        largest = arr[n - 1] - k
        for i in range(n - 1):
            minH = min(smallest, arr[i + 1] - k)
            maxH = max(largest, arr[i] + k)
            if minH < 0:
                continue
            ans = min(ans, maxH - minH)
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages. Only the syntax changes.

First the array is sorted. Without order it would be hard to know which values can become the new minimum or maximum after a split.

An initial answer is set to the difference between the largest and smallest original values. This gives a safe upper bound.

Two constant values are calculated once:
- the smallest tower forced upward (arr[0] + k)
- the largest tower forced downward (arr[n-1] - k)

These two numbers act as anchors that appear in every candidate range.

The loop then tries every possible place to switch from “add k” to “subtract k”. At each candidate cut the algorithm computes:
- the true minimum that would exist (the smaller of the upward anchor and the first decreased tower)
- the true maximum that would exist (the larger of the downward anchor and the last increased tower)

If the calculated minimum is negative the configuration is illegal and is skipped. Otherwise the difference is compared with the best answer seen so far.

Because the array is sorted, every optimal grouping of raises and lowers can be rearranged into a single contiguous cut. Checking all cuts therefore guarantees the global minimum difference is found.

Edge cases such as a single-element array or cases where many towers become zero after subtraction are handled automatically by the negative-height check and the initial answer.

## Examples

**Example 1**  
Input: k = 2, arr = [1, 5, 8, 10]  
After sorting the array stays the same.  
One good split produces the heights [3, 3, 6, 8].  
Difference = 8 - 3 = 5.  
This is the minimum possible.

**Example 2**  
Input: k = 3, arr = [3, 9, 12, 16, 20]  
A valid configuration is [6, 12, 9, 13, 17].  
Difference = 17 - 6 = 11.

**Example 3**  
Input: k = 5, arr = [2, 6, 3, 4, 7, 2, 10]  
After sorting and trying all splits the algorithm correctly returns the smallest legal range that never goes negative.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and supply input according to the problem format.

**Java**  
1. Place the code inside a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js using `node solution.js`.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`.

Make sure the driver code that reads input and calls `getMinDiff` is present when testing locally.

## Notes & Optimizations

- The negative-height check is essential. Skipping it can produce answers that violate the problem statement.
- Sorting is the only non-linear step. No further asymptotic improvement is possible under comparison-based sorting.
- An alternative approach that generates both +k and -k versions of every height and then uses a sliding window also works, but it uses extra space and is slower in practice for the given constraints.
- When all elements are smaller than k, every tower must be increased. The algorithm still handles this correctly because any decreasing split produces a negative value and is ignored.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
