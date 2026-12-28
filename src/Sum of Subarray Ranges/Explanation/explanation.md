# Sum of Subarray Ranges - GeeksforGeeks Solution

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

You are given an integer array. Your task is to find the sum of the ranges of every possible non-empty subarray.

The range of a subarray is simply the difference between its maximum and minimum elements (maximum minus minimum).

You need to calculate this range for every possible contiguous subarray and add all those ranges together. The final answer is guaranteed to fit inside a 32-bit signed integer.

This is a classic competitive programming problem that appears on platforms like GeeksforGeeks. A brute-force check of every subarray works for small arrays but fails when the array size reaches 10^5. An efficient O(n) solution is required.

## Constraints

- 1 ≤ array size ≤ 10^5
- -10^3 ≤ each array element ≤ 10^3
- The sum of all subarray ranges fits in a 32-bit signed integer

## Intuition

When the array can be as large as 10^5, looping over every possible subarray is too slow. I realized the answer is just the total of all subarray maximums minus the total of all subarray minimums.

Instead of finding the max and min for every subarray, I can ask a different question for each element: in how many subarrays is this element the maximum, and in how many is it the minimum? Once I know those two counts, I can multiply the element by the difference of the counts and add it to the answer. This contribution technique turns an O(n²) problem into an O(n) problem when combined with a monotonic stack.

## Approach

I compute two separate sums: the sum of maximums over all subarrays and the sum of minimums over all subarrays. The final answer is their difference.

For every index i I find two boundaries:

- The nearest index to the left that is strictly greater (for maximums) or strictly smaller (for minimums)
- The nearest index to the right that is greater-or-equal (or smaller-or-equal)

The product of the distances to these boundaries tells me exactly how many subarrays treat arr[i] as the extreme value. I multiply that count by arr[i] and accumulate the result.

I build both boundary arrays using a monotonic stack. One left-to-right pass and one right-to-left pass are enough for the maximum contribution. I repeat the same process with opposite comparison operators for the minimum contribution. Finally I subtract the two totals.

## Data Structures Used

- Monotonic stack (stores indices)  
  Used to find the previous and next greater/smaller elements in linear time. The stack stays sorted so each index is pushed and popped at most once.

- Two integer arrays (left and right boundaries)  
  Store the nearest stricter greater/smaller index on the left and the nearest greater-or-equal/smaller-or-equal index on the right for every position.

These structures give O(n) time and O(n) extra space, which is optimal for the given constraints.

## Operations & Behavior Summary

1. Create left and right boundary arrays and an empty stack.
2. Walk left to right while maintaining a decreasing stack of indices to fill the left boundaries for maximum contribution.
3. Walk right to left with a non-increasing stack to fill the right boundaries for maximum contribution.
4. For every index multiply the value by the product of the two distances and add it to the maximum sum.
5. Clear the stack and repeat the same two passes with opposite comparison operators to obtain the minimum contribution.
6. Subtract the minimum sum from the maximum sum and return the result.

## Complexity

| Complexity       | Value | Explanation |
|------------------|-------|-------------|
| Time Complexity  | O(n)  | Every index is pushed and popped from the stack at most once. Two linear passes for maximums and two for minimums give a total of four O(n) scans. |
| Space Complexity | O(n)  | The left and right boundary arrays plus the stack each use space proportional to the array length. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int subarrayRanges(vector<int>& arr) {
        int n = arr.size();
        vector<int> left(n), right(n);
        stack<int> st;
        
        for (int i = 0; i < n; i++) {
            while (!st.empty() && arr[st.top()] < arr[i]) st.pop();
            left[i] = st.empty() ? -1 : st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && arr[st.top()] <= arr[i]) st.pop();
            right[i] = st.empty() ? n : st.top();
            st.push(i);
        }
        long long maxSum = 0;
        for (int i = 0; i < n; i++) {
            maxSum += (long long)arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        while (!st.empty()) st.pop();
        for (int i = 0; i < n; i++) {
            while (!st.empty() && arr[st.top()] > arr[i]) st.pop();
            left[i] = st.empty() ? -1 : st.top();
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && arr[st.top()] >= arr[i]) st.pop();
            right[i] = st.empty() ? n : st.top();
            st.push(i);
        }
        long long minSum = 0;
        for (int i = 0; i < n; i++) {
            minSum += (long long)arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        return (int)(maxSum - minSum);
    }
};
```

### Java
```java
class Solution {
    public int subarrayRanges(int[] arr) {
        int n = arr.length;
        int[] left = new int[n];
        int[] right = new int[n];
        Stack<Integer> st = new Stack<>();
        
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && arr[st.peek()] < arr[i]) st.pop();
            left[i] = st.isEmpty() ? -1 : st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && arr[st.peek()] <= arr[i]) st.pop();
            right[i] = st.isEmpty() ? n : st.peek();
            st.push(i);
        }
        long maxSum = 0;
        for (int i = 0; i < n; i++) {
            maxSum += (long)arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        st.clear();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && arr[st.peek()] > arr[i]) st.pop();
            left[i] = st.isEmpty() ? -1 : st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && arr[st.peek()] >= arr[i]) st.pop();
            right[i] = st.isEmpty() ? n : st.peek();
            st.push(i);
        }
        long minSum = 0;
        for (int i = 0; i < n; i++) {
            minSum += (long)arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        return (int)(maxSum - minSum);
    }
}
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    subarrayRanges(arr) {
        const n = arr.length;
        const left = new Array(n);
        const right = new Array(n);
        const st = [];
        
        for (let i = 0; i < n; i++) {
            while (st.length && arr[st[st.length - 1]] < arr[i]) st.pop();
            left[i] = st.length ? st[st.length - 1] : -1;
            st.push(i);
        }
        st.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (st.length && arr[st[st.length - 1]] <= arr[i]) st.pop();
            right[i] = st.length ? st[st.length - 1] : n;
            st.push(i);
        }
        let maxSum = 0;
        for (let i = 0; i < n; i++) {
            maxSum += arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        st.length = 0;
        for (let i = 0; i < n; i++) {
            while (st.length && arr[st[st.length - 1]] > arr[i]) st.pop();
            left[i] = st.length ? st[st.length - 1] : -1;
            st.push(i);
        }
        st.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (st.length && arr[st[st.length - 1]] >= arr[i]) st.pop();
            right[i] = st.length ? st[st.length - 1] : n;
            st.push(i);
        }
        let minSum = 0;
        for (let i = 0; i < n; i++) {
            minSum += arr[i] * (i - left[i]) * (right[i] - i);
        }
        
        return maxSum - minSum;
    }
}
```

### Python3
```python
class Solution:
    def subarrayRanges(self, arr: list[int]) -> int:
        n = len(arr)
        left = [0] * n
        right = [0] * n
        st = []
        
        for i in range(n):
            while st and arr[st[-1]] < arr[i]:
                st.pop()
            left[i] = st[-1] if st else -1
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and arr[st[-1]] <= arr[i]:
                st.pop()
            right[i] = st[-1] if st else n
            st.append(i)
        maxSum = 0
        for i in range(n):
            maxSum += arr[i] * (i - left[i]) * (right[i] - i)
        
        st.clear()
        for i in range(n):
            while st and arr[st[-1]] > arr[i]:
                st.pop()
            left[i] = st[-1] if st else -1
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and arr[st[-1]] >= arr[i]:
                st.pop()
            right[i] = st[-1] if st else n
            st.append(i)
        minSum = 0
        for i in range(n):
            minSum += arr[i] * (i - left[i]) * (right[i] - i)
        
        return maxSum - minSum
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical in every language. I first prepare two arrays that will hold the left and right boundaries for each index, and I create a stack that will store indices in monotonic order.

For the maximum contribution I walk from left to right. While the stack is not empty and the value at the top index is smaller than the current value, I pop. After the loop the top of the stack (or -1 if empty) becomes the left boundary. I then push the current index. This gives me the nearest strictly greater element on the left.

I clear the stack and walk from right to left. This time I pop while the top is smaller than or equal to the current value. Using a non-strict comparison on the right side makes sure equal elements are claimed by the left occurrence, which prevents double-counting. The resulting right boundary is either the nearest greater-or-equal index or the array length if none exists.

I then loop once more and add arr[i] × (i − left[i]) × (right[i] − i) to a running maximum sum. The product of the two distances is exactly the number of subarrays in which arr[i] is the maximum.

I reuse the same boundary arrays for the minimum contribution. The only change is the comparison operators: I now look for the nearest strictly smaller element on the left and the nearest smaller-or-equal element on the right. After filling the boundaries I accumulate the minimum sum in the same way.

Finally I return the difference of the two sums. Because the problem guarantees the answer fits in a 32-bit signed integer, I can safely cast the result back to a regular integer in languages that use 64-bit intermediate arithmetic.

The same sequence of steps is written in C++, Java, JavaScript and Python. The only differences are language-specific details such as stack syntax, type casting, and array initialization.

## Examples

**Example 1**  
Input: [1, 2, 3]  
Output: 4  

All non-empty subarrays and their ranges:  
[1] → 0  
[2] → 0  
[3] → 0  
[1,2] → 1  
[2,3] → 1  
[1,2,3] → 2  
Sum = 4  

The algorithm correctly counts each element’s contribution as maximum and as minimum and produces the same total.

**Example 2**  
Input: [-32, 0, -2, 72]  
Output: 318  

There are 10 non-empty subarrays. After calculating every (max − min) the sum is 318. The contribution method reaches the same answer without enumerating the subarrays.

**Example 3**  
Input: [4]  
Output: 0  

A single-element array has only one subarray whose range is zero. The left and right boundaries become -1 and 1, the count is 1 × 1 = 1, and the contribution of the element as both max and min cancels out, giving zero.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Open a terminal and run:  
   `g++ -std=c++17 main.cpp -o main`  
3. Execute:  
   `./main`  
   (Add a small driver that reads the array and prints the result if you want to test interactively.)

**Java**  
1. Save the code in `Solution.java`.  
2. Compile:  
   `javac Solution.java`  
3. Run:  
   `java Solution`

**JavaScript**  
1. Save the code in `solution.js`.  
2. Run with Node.js:  
   `node solution.js`

**Python3**  
1. Save the code in `solution.py`.  
2. Run:  
   `python3 solution.py`

In every language you can wrap the function with a simple main method that reads an array from standard input and prints the returned value.

## Notes & Optimizations

- The asymmetric strict / non-strict comparison is essential. Using the same comparison on both sides would either double-count equal elements or miss some of them.
- The solution already runs in optimal linear time. Further asymptotic improvement is not possible because every element must be examined at least once.
- If the array contains many duplicate values the stack still works correctly because equal elements are assigned to the left occurrence.
- An alternative O(n log n) approach using sparse tables for range maximum and minimum queries is possible but slower and uses more memory; the monotonic-stack method is preferred for the given constraints.
- Watch out for integer overflow in languages that do not promote automatically. Always accumulate the contribution sums in a 64-bit type before casting the final difference back to 32 bits.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
