# Subarrays with Max in Range - GeeksforGeeks Solution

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

You are given an integer array `arr` and two integers `l` and `r`. Your task is to count the number of contiguous subarrays whose maximum element lies between `l` and `r` (both inclusive).

In simple words, for every possible subarray, check if the largest value inside it is greater than or equal to `l` and less than or equal to `r`. Return how many such subarrays exist.

This is a classic competitive programming problem that appears on platforms like GeeksforGeeks. The challenge is to solve it efficiently because a brute-force check of every subarray will be too slow for large arrays.

## Constraints

- 1 ≤ arr.size() ≤ 5 * 10^4
- 1 ≤ arr[i] ≤ 10^8
- 1 ≤ l ≤ r
- r ≤ 10^8

These limits tell us that an O(n²) solution will time out. We need a linear or near-linear approach.

## Intuition

The first thing that comes to mind is that checking every possible subarray is impossible under the given constraints.  

I realized that a subarray is valid only when its maximum is at most `r` and at least `l`.  

That observation immediately suggests a simple reduction:

Number of subarrays with max ≤ r  
minus  
Number of subarrays with max ≤ (l-1)

The difference gives exactly the subarrays whose maximum falls inside the closed range [l, r].

Counting subarrays whose maximum is at most some value `x` is easy. You just find every contiguous stretch where all elements are ≤ x and add the triangular number for the length of that stretch.

## Approach

1. Write a helper function that, given a number `x`, counts how many subarrays have every element ≤ `x`.
2. Walk through the array from left to right.
3. Whenever you find a continuous segment of elements that are all ≤ `x`, let the length of that segment be `m`.
4. Every subarray completely inside this segment is valid, so add `m * (m + 1) / 2` to the answer.
5. Skip any element that is greater than `x` because it cannot belong to any valid subarray for this `x`.
6. Call the helper twice — once with `x = r` and once with `x = l - 1`.
7. Subtract the two results and return the difference.

This approach runs in a single pass over the array and uses only a few extra variables.

## Data Structures Used

No extra data structures are required.  

We only use the input array itself and a handful of integer variables to keep track of the current segment start and end. This keeps the space usage constant.

## Operations & Behavior Summary

- Initialize a counter to zero.
- Scan the array while maintaining two pointers that mark the start and end of a “good” segment (all values ≤ x).
- When a good segment of length m is found, add the number of its subarrays (m*(m+1)/2) to the counter.
- Jump over any element larger than x.
- After the whole array is processed, return the counter.
- Perform the above process for x = r and for x = l-1, then subtract.

## Complexity

| Complexity       | Value | Explanation                                      |
|------------------|-------|--------------------------------------------------|
| Time Complexity  | O(n)  | We scan the array a constant number of times.    |
| Space Complexity | O(1)  | Only a few integer variables are used. No extra arrays or maps. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int countSubarrays(vector<int>& arr, int l, int r) {
        auto count = [&](int x) -> long long {
            long long res = 0;
            int n = arr.size();
            int i = 0;
            while (i < n) {
                if (arr[i] > x) {
                    i++;
                    continue;
                }
                int j = i;
                while (j < n && arr[j] <= x) j++;
                long long m = j - i;
                res += m * (m + 1) / 2;
                i = j;
            }
            return res;
        };
        return count(r) - count(l - 1);
    }
};
```

### Java
```java
class Solution {
    public int countSubarrays(int[] arr, int l, int r) {
        return (int)(count(arr, r) - count(arr, l - 1));
    }
    
    private long count(int[] arr, int x) {
        long res = 0;
        int n = arr.length;
        int i = 0;
        while (i < n) {
            if (arr[i] > x) {
                i++;
                continue;
            }
            int j = i;
            while (j < n && arr[j] <= x) j++;
            long m = j - i;
            res += m * (m + 1) / 2;
            i = j;
        }
        return res;
    }
}
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number[]} arr
     * @param {number} l
     * @param {number} r
     * @returns {number}
     */
    countSubarrays(arr, l, r) {
        const count = (x) => {
            let res = 0;
            let n = arr.length;
            let i = 0;
            while (i < n) {
                if (arr[i] > x) {
                    i++;
                    continue;
                }
                let j = i;
                while (j < n && arr[j] <= x) j++;
                let m = j - i;
                res += m * (m + 1) / 2;
                i = j;
            }
            return res;
        };
        return count(r) - count(l - 1);
    }
};
```

### Python3
```python
class Solution:
    def countSubarrays(self, arr, l, r):
        def count(x):
            res = 0
            n = len(arr)
            i = 0
            while i < n:
                if arr[i] > x:
                    i += 1
                    continue
                j = i
                while j < n and arr[j] <= x:
                    j += 1
                m = j - i
                res += m * (m + 1) // 2
                i = j
            return res
        return count(r) - count(l - 1)
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical across all four languages.

We first implement a helper that counts subarrays with maximum ≤ x.  

Inside the helper we use two indices. The left index marks the beginning of a potential good segment. If the current element is already greater than x we simply move forward.  

When we find an element ≤ x we let the right index walk until it either reaches the end of the array or hits a value bigger than x. The distance between the two indices is the length m of a maximal good segment.  

All subarrays that lie completely inside this segment have maximum ≤ x, so we add the classic formula m*(m+1)/2.  

After processing one segment we continue from the position where the right index stopped.  

Because every element is visited a constant number of times, the helper is linear.  

In the main function we call the helper for the upper bound r and for the lower bound minus one (l-1). Subtracting removes every subarray whose maximum is strictly smaller than l, leaving only the subarrays we care about.

Edge cases are handled naturally:
- When l = 1, l-1 becomes 0. Since every array element is at least 1, the second call returns zero.
- Empty segments contribute nothing.
- A single element that lies inside [l, r] contributes 1.

The same logic is expressed in each language with only syntactic differences (long long in C++, long in Java, number in JavaScript, integer division in Python).

## Examples

**Example 1**  
Input: arr = [1, 2, 3, 4, 5], l = 2, r = 5  
Output: 14  

Trace:  
All subarrays with max ≤ 5 = total number of subarrays = 15  
All subarrays with max ≤ 1 = only the single-element subarray [1] = 1  
15 - 1 = 14  

**Example 2**  
Input: arr = [3, 1, 6, 4], l = 3, r = 6  
Output: 9  

Trace:  
Subarrays with max ≤ 6 = all 10 possible subarrays  
Subarrays with max ≤ 2 = only [1] = 1  
10 - 1 = 9  

**Example 3**  
Input: arr = [1, 2, 3, 4], l = 5, r = 7  
Output: 0  

Trace:  
No element is ≥ 5, so both helper calls return 0. Difference is 0.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `solution.cpp`.  
2. Compile with `g++ -std=c++17 solution.cpp -o solution`.  
3. Run with `./solution`.  

**Java**  
1. Save the code as `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.  

**JavaScript**  
1. Save the code as `solution.js`.  
2. Run with `node solution.js`.  

**Python3**  
1. Save the code as `solution.py`.  
2. Run with `python3 solution.py`.  

In each case you will need a small main/driver function that reads input and calls `countSubarrays`. The driver is not included so that the solution class stays clean for online judges.

## Notes & Optimizations

- The solution is already optimal for both time and space under the given constraints.
- Using 64-bit integers inside the helper prevents overflow when computing triangular numbers for large segments.
- An alternative approach using sparse tables or segment trees can also answer the queries, but those methods use extra space and more code for no asymptotic gain.
- The same technique of “count ≤ r minus count ≤ (l-1)” works for many similar range-maximum counting problems.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
