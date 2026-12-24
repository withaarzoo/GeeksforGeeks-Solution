# Longest Equal Subarray with K Increments - GeeksforGeeks Solution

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

You are given an array of positive integers and an integer k. Your task is to find the longest contiguous subarray that can be made completely equal by performing at most k increment operations.

In one operation you may increase any element by 1. You can perform the operation on the same element multiple times, but the total number of increments across the whole subarray must not exceed k. You are not allowed to decrease any value.

The goal is to return the maximum possible length of such a subarray.

This is a classic sliding window problem that appears frequently in competitive programming contests and coding interviews under the tags arrays, sliding window, and deque.

## Constraints

- 1 ≤ arr.size() ≤ 10^5
- 1 ≤ arr[i] ≤ 10^9
- 0 ≤ k ≤ 10^9

These constraints force an efficient O(n) or O(n log n) solution. A brute-force check of every subarray would be too slow.

## Intuition

Because we can only increase elements, the cheapest way to make every number in a subarray equal is to raise all of them up to the maximum value already present in that subarray. Raising them higher would only waste extra increments.

So the cost of any window becomes simply:

(max_value × length) − sum_of_elements

We need the longest window whose cost is ≤ k. Maintaining the maximum and the sum while the window slides is the key observation that leads to an efficient solution.

## Approach

I use two pointers to maintain a sliding window [left, right]. I expand the right pointer one step at a time and keep a running sum of the current window.

To know the maximum value inside the window in constant time, I keep a deque that stores indices in decreasing order of their values. The front of the deque always points to the current maximum.

After every expansion I calculate the cost of the window. While the cost exceeds k I shrink the window from the left, update the sum, and remove the left index from the deque if it is still the maximum.

I record the longest valid window length I encounter. When the right pointer finishes scanning the array, that recorded length is the answer.

## Data Structures Used

- Array / vector – the input itself
- Deque – stores indices of candidates for the maximum value inside the current window. It lets me get the max in O(1) and keep the structure updated in amortized O(1) per element
- Two integer pointers (left and right) – define the current sliding window
- Long integer variable for the running sum – needed because the product of max and length can exceed 32-bit range

## Operations & Behavior Summary

1. Initialize left = 0, sum = 0, answer = 0, and an empty deque.
2. For every right position from 0 to n-1:
   - Add arr[right] to the running sum.
   - Clean the back of the deque so it stays strictly decreasing, then push the current right index.
   - While the cost of the window (max × length − sum) is greater than k:
     - Subtract arr[left] from the sum.
     - If the front of the deque is the leaving left index, pop it.
     - Move left one step forward.
   - Update the answer with the current window length if it is larger.
3. After the loop ends, return the answer.

## Complexity

| Complexity Type   | Value | Explanation |
|-------------------|-------|-------------|
| Time Complexity   | O(n)  | Each index is pushed and popped from the deque at most once. Both pointers only move forward. |
| Space Complexity  | O(n)  | In the worst case the deque holds every index (for example when the array is strictly decreasing). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int longestEqualK(vector<int>& arr, int k) {
        int n = arr.size();
        long long sum = 0;
        int left = 0, ans = 0;
        deque<int> dq;
        for (int right = 0; right < n; right++) {
            sum += arr[right];
            while (!dq.empty() && arr[dq.back()] <= arr[right])
                dq.pop_back();
            dq.push_back(right);
            while (sum > 0 && (long long)arr[dq.front()] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq.front() == left)
                    dq.pop_front();
                left++;
            }
            ans = max(ans, right - left + 1);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int longestEqualK(int[] arr, int k) {
        int n = arr.length;
        long sum = 0;
        int left = 0, ans = 0;
        Deque<Integer> dq = new ArrayDeque<>();
        for (int right = 0; right < n; right++) {
            sum += arr[right];
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[right])
                dq.pollLast();
            dq.offerLast(right);
            while (sum > 0 && (long) arr[dq.peekFirst()] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq.peekFirst() == left)
                    dq.pollFirst();
                left++;
            }
            ans = Math.max(ans, right - left + 1);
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
    longestEqualK(arr, k) {
        let n = arr.length;
        let sum = 0;
        let left = 0, ans = 0;
        let dq = [];
        for (let right = 0; right < n; right++) {
            sum += arr[right];
            while (dq.length && arr[dq[dq.length - 1]] <= arr[right])
                dq.pop();
            dq.push(right);
            while (sum > 0 && arr[dq[0]] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq[0] === left)
                    dq.shift();
                left++;
            }
            ans = Math.max(ans, right - left + 1);
        }
        return ans;
    }
};
```

### Python3
```python
class Solution:
    def longestEqualK(self, arr: list[int], k: int) -> int:
        n = len(arr)
        sum_ = 0
        left = 0
        ans = 0
        dq = collections.deque()
        for right in range(n):
            sum_ += arr[right]
            while dq and arr[dq[-1]] <= arr[right]:
                dq.pop()
            dq.append(right)
            while sum_ > 0 and arr[dq[0]] * (right - left + 1) - sum_ > k:
                sum_ -= arr[left]
                if dq[0] == left:
                    dq.popleft()
                left += 1
            ans = max(ans, right - left + 1)
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is identical across all four languages; only the syntax for the deque and type sizes differ.

I start with a running sum set to zero and left set to zero. The answer variable starts at zero so that even an empty or single-element array is handled correctly.

When the right pointer moves to a new index I immediately add that value to the sum. Next I maintain the monotonic property of the deque: I remove every index from the back whose value is smaller than or equal to the new value. This guarantees that the front always holds the largest value still inside the window. After cleaning I push the current right index.

Then I check whether the current window is still affordable. The cost formula uses a 64-bit integer because max can be up to 10^9 and length up to 10^5, so their product can reach 10^14. While the cost exceeds k I shrink from the left: subtract the leaving value, drop the left index from the deque if it is the current maximum, and advance left.

As soon as the window becomes valid again I compare its length with the best length seen so far and keep the larger one.

Because every index enters and leaves the deque only once, the whole process stays linear. Edge cases such as k = 0 (only equal elements are allowed) or a completely increasing array are handled automatically by the same shrinking logic.

## Examples

**Example 1**

Input: arr = [2, 4, 8, 5, 9, 6], k = 6  
Output: 3

The window [8, 5, 9] has maximum 9.  
Cost = (9−8) + (9−5) + (9−9) = 5 ≤ 6.  
No longer window stays under the budget, so the answer is 3.

**Example 2**

Input: arr = [2, 2, 4], k = 10  
Output: 3

The whole array has maximum 4.  
Cost = (4−2) + (4−2) + (4−4) = 4 ≤ 10.  
The entire array is valid.

**Example 3**

Input: arr = [1, 2, 3, 4], k = 2  
Output: 2

Any window of length 3 costs at least 3 increments.  
Windows of length 2 cost at most 1, which is allowed.  
Hence the longest possible length is 2.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and provide input according to the problem format.

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with `node solution.js` (Node.js required).

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run with `python3 solution.py`.

Make sure the input reading part matches the platform you are testing on (GeeksforGeeks, LeetCode-style, etc.).

## Notes & Optimizations

- The deque is essential. Replacing it with a simple variable that recomputes the maximum on every shrink would turn the solution into O(n²) and fail the time limits.
- Using 64-bit integers for the sum and the cost calculation is mandatory; 32-bit integers will overflow.
- When k is extremely large the answer will simply be the full length of the array; the algorithm still works correctly without special handling.
- An alternative binary-search-on-length approach also works but is more complicated and usually slower in practice than the pure sliding-window method.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
