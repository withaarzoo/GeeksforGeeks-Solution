# Lexicographically Largest Bitonic Sequence - GeeksforGeeks Solution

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

You are given three integers n, l and r. Your task is to build the lexicographically largest bitonic sequence of length n where every number stays inside the closed range [l, r].

A bitonic sequence first rises strictly and then falls strictly. It must have exactly one peak. Both the rising part and the falling part (including the peak) must contain at least two numbers each. In other words the peak cannot sit at either end of the sequence.

If no such sequence exists, return [-1].

This is a classic constructive problem that appears in competitive programming and DSA practice. The goal is to produce the largest possible sequence in dictionary order while respecting the bitonic shape and the given range limits.

## Constraints

- 3 ≤ n ≤ 10^5
- 1 ≤ l ≤ r
- r ≤ 10^9

Because n can be as large as 100000, any solution that runs slower than linear time will time out.

## Intuition

The first thing I noticed is that the longest possible bitonic sequence inside [l, r] is formed by climbing from l all the way to r and then falling back to l. That gives a maximum length of 2*(r-l)+1. If the asked length n is bigger than this value, the answer is simply impossible.

When a valid sequence does exist, the peak should always be the largest number we can use, which is r. Using any smaller peak would force the early numbers to be smaller and that hurts the lexicographical order.

Once the peak is fixed at r, the only remaining decision is how many numbers to place before the peak and how many after it. Keeping the rising part as short as possible produces the highest possible starting value, which is exactly what we want for a lexicographically largest result.

## Approach

I first check whether n is larger than the maximum possible length 2*(r-l)+1. If it is, I return [-1].

Otherwise I calculate how many numbers can safely appear on the falling side. From r I can decrease at most (r-l) times before I go below l.

- If the remaining length after the peak fits inside that limit, I place only one number before the peak. That number is r-1, the largest legal starter.
- If the remaining length is too big, I give the falling side its full capacity of (r-l) numbers and put the extra numbers on the rising side.

After the split is decided I fill the answer array:
- The rising part is the consecutive integers that end exactly at r.
- The falling part is simply r-1, r-2, \ldots for the required number of steps.

This construction always yields the lexicographically largest valid bitonic sequence of length n.

## Data Structures Used

The only data structure required is a simple one-dimensional array (or vector) of size n that stores the final sequence. No maps, sets or extra buffers are needed because every decision can be made with a handful of integer variables.

## Operations & Behavior Summary

1. Compute the theoretical maximum length of any bitonic sequence inside [l, r].
2. If n exceeds that length, return [-1] immediately.
3. Decide the number of elements that will sit before the peak and the number that will sit after it.
4. Fill the rising segment with consecutive values that finish at the peak r.
5. Fill the falling segment by counting downward from r-1.
6. Return the completed array.

## Complexity

| Type              | Complexity | Explanation                                      |
|-------------------|------------|--------------------------------------------------|
| Time Complexity   | O(n)       | We fill the answer array of size n once.         |
| Space Complexity  | O(1)       | Only a constant amount of extra variables are used (the output array is required by the problem). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> bitonicArray(int n, int l, int r) {
        if (n > 2LL * (r - l) + 1) return {-1};
        int maxRight = r - l;
        int left, right;
        if (n - 2 <= maxRight) {
            left = 1;
            right = n - 2;
        } else {
            right = maxRight;
            left = n - 1 - right;
        }
        vector<int> res(n);
        int start = r - left;
        for (int i = 0; i <= left; i++) res[i] = start + i;
        for (int i = 1; i <= right; i++) res[left + i] = r - i;
        return res;
    }
};
```

### Java
```java
class Solution {
    public int[] bitonicArray(int n, int l, int r) {
        if (n > 2L * (r - l) + 1) return new int[]{-1};
        int maxRight = r - l;
        int left, right;
        if (n - 2 <= maxRight) {
            left = 1;
            right = n - 2;
        } else {
            right = maxRight;
            left = n - 1 - right;
        }
        int[] res = new int[n];
        int start = r - left;
        for (int i = 0; i <= left; i++) res[i] = start + i;
        for (int i = 1; i <= right; i++) res[left + i] = r - i;
        return res;
    }
}
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number} n
     * @param {number} l
     * @param {number} r
     * @returns {number[]}
     */
    bitonicArray(n, l, r) {
        if (n > 2 * (r - l) + 1) return [-1];
        let maxRight = r - l;
        let left, right;
        if (n - 2 <= maxRight) {
            left = 1;
            right = n - 2;
        } else {
            right = maxRight;
            left = n - 1 - right;
        }
        let res = new Array(n);
        let start = r - left;
        for (let i = 0; i <= left; i++) res[i] = start + i;
        for (let i = 1; i <= right; i++) res[left + i] = r - i;
        return res;
    }
};
```

### Python3
```python
class Solution:
    def bitonicArray(self, n: int, l: int, r: int) -> list[int]:
        if n > 2 * (r - l) + 1:
            return [-1]
        max_right = r - l
        if n - 2 <= max_right:
            left = 1
            right = n - 2
        else:
            right = max_right
            left = n - 1 - right
        res = [0] * n
        start = r - left
        for i in range(left + 1):
            res[i] = start + i
        for i in range(1, right + 1):
            res[left + i] = r - i
        return res
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical in every language; only the syntax for creating and returning an array changes.

First I guard against the impossible case. Because r can be as large as 10^9, the expression 2*(r-l)+1 may overflow a 32-bit integer, so I use a wider type (long long in C++, long in Java, ordinary numbers in JavaScript and Python) for the comparison.

Next I compute maxRight = r - l. This tells me the longest falling run I am allowed to write.

I then choose the split:
- When n-2 ≤ maxRight I can afford a rising part of length 1. The sequence therefore starts with r-1, reaches the peak r, and then falls for the remaining n-2 positions.
- When n-2 > maxRight I am forced to lengthen the rising part. The falling part takes its maximum of maxRight elements and the rising part receives everything that is left.

After the lengths are known I allocate an array of size n and fill it in two linear passes:
- The first pass writes the rising values from (r - left) up to r.
- The second pass writes the falling values r-1, r-2, \ldots 

Because the rising part always ends at r and the falling part never goes below l, the finished sequence is strictly bitonic and uses only numbers from the allowed range. Starting the sequence as far to the right as possible guarantees it is the lexicographically largest one.

Edge cases that are automatically handled:
- When r == l the maximum length is 1, so any n ≥ 3 correctly returns [-1].
- When the range is just large enough for length 3 the algorithm produces the only possible sequence [l, r, l].

## Examples

**Example 1**  
Input: n = 5, l = 3, r = 10  
Output: [9, 10, 9, 8, 7]  

Trace: Maximum length is 15, so a solution exists. n-2 = 3 ≤ 7, therefore the rising part has length 1. The sequence starts at 9, peaks at 10 and then falls three steps.

**Example 2**  
Input: n = 7, l = 2, r = 5  
Output: [2, 3, 4, 5, 4, 3, 2]  

Trace: Maximum length is exactly 7. The falling side can hold at most 3 numbers, so the rising side must also hold 3 numbers before the peak. The algorithm therefore writes the full climb from 2 to 5 followed by the full descent.

**Example 3**  
Input: n = 6, l = 1, r = 3  
Output: [-1]  

Trace: Maximum possible length is 5. Because 6 > 5 the function returns [-1] at once.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and supply the three integers n, l, r when asked (or hard-code a test case inside main).

**Java**  
1. Place the Java class inside a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` after adding a small main method that reads n, l, r and prints the returned array.

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js: `node solution.js`.  
3. Add a few console.log statements that call the function with sample inputs.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`.  
3. At the bottom of the file add a few print statements that invoke the method with the sample test cases.

## Notes & Optimizations

The algorithm already runs in optimal linear time and constant extra space, which is necessary because n can reach 10^5.

An alternative approach that tries every possible peak position would be far slower and is unnecessary; fixing the peak at r is always optimal for lexicographical order.

When the required length forces a long rising part, the sequence starts at a lower value. That is unavoidable; any other construction would either become invalid or start even smaller.

The same idea can be reused for related problems such as constructing the lexicographically smallest bitonic sequence or generating a bitonic sequence with a given peak index.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
