# Original Array from Prefix Sums - GeeksforGeeks Solution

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

You are given an array called `presum[]`. This array stores the prefix sums of some original array that we do not know yet.

The value at index `i` in `presum` is the sum of all elements from index 0 to index `i` in the original array.

Your task is to reconstruct and return that original array.

In short: given the prefix sum array, recover the array that produced those prefix sums.

This is a classic array reconstruction problem often seen in competitive programming and DSA practice, especially on platforms like GeeksforGeeks.

## Constraints

- 1 ≤ presum.size() ≤ 10⁵
- -10⁹ ≤ presum[i] ≤ 10⁹

## Intuition

The first thing I noticed is that the first prefix sum is special.  
presum[0] is simply the first element of the original array. Nothing is added before it.

Once I have the first element, every next original value can be found by subtracting the previous prefix sum from the current one.  

That difference is exactly the single element that was added at that position.  

This observation turns the whole problem into a simple linear pass.

## Approach

I create a new array of the same length as the given prefix sum array.  

I copy the first prefix sum directly into the first position of the result.  

Then I loop from the second index to the end.  
At every index i I calculate presum[i] - presum[i-1] and store that value in the result.  

When the loop finishes, the result array is the original array we were looking for.  

The method works for both positive and negative numbers because subtraction is exact.

## Data Structures Used

- A single result array (or list) of size n.  
  This is the only extra space needed. It stores the recovered original values and is returned as the answer.

No other data structures are required. A simple array is enough and keeps the solution efficient.

## Operations & Behavior Summary

1. Read the length of the prefix sum array.  
2. Create an empty result array of that length.  
3. Set result[0] = presum[0].  
4. For every index from 1 to n-1:  
   - Compute the difference between the current prefix sum and the previous one.  
   - Store the difference in the result array.  
5. Return the completed result array.

This sequence of operations reconstructs the original array in one clean left-to-right pass.

## Complexity

| Type              | Complexity | Explanation                                      |
|-------------------|------------|--------------------------------------------------|
| Time Complexity   | O(n)       | We visit each element of the prefix sum array exactly once. |
| Space Complexity  | O(n)       | We need an output array of size n. Auxiliary space beyond the output is O(1). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> decodeArray(vector<int> &presum) {
        int n = presum.size();
        vector<int> original(n);
        original[0] = presum[0];
        for (int i = 1; i < n; i++) {
            original[i] = presum[i] - presum[i - 1];
        }
        return original;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> decodeArray(int[] presum) {
        int n = presum.length;
        ArrayList<Integer> original = new ArrayList<>(n);
        original.add(presum[0]);
        for (int i = 1; i < n; i++) {
            original.add(presum[i] - presum[i - 1]);
        }
        return original;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} presum
 * @returns {number[]}
 */

class Solution {
    decodeArray(presum) {
        let n = presum.length;
        let original = new Array(n);
        original[0] = presum[0];
        for (let i = 1; i < n; i++) {
            original[i] = presum[i] - presum[i - 1];
        }
        return original;
    }
}
```

### Python3
```python
class Solution:
    def decodeArray(self, presum: list[int]) -> list[int]:
        n = len(presum)
        original = [0] * n
        original[0] = presum[0]
        for i in range(1, n):
            original[i] = presum[i] - presum[i - 1]
        return original
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical across all four languages. Only the syntax for creating and filling the result array changes.

First I store the length of the given prefix sum array. This tells me how many original elements I need to recover.

I allocate a result array (or list) of exactly that length. In C++ and JavaScript I use a fixed-size array. In Java and Python I use a dynamic list that grows as I add values, but the final size is still n.

The first position is handled separately. By definition, the prefix sum at index 0 equals the first original element, so I copy it directly.

Then I start a loop from index 1. At each step I subtract the previous prefix sum from the current one. The result of that subtraction is the original value that belongs at the current index. I store it and move forward.

When the loop ends every position has been filled. The result array now contains the complete original array, so I return it.

Edge cases are simple. If the array has only one element, the loop never runs and we correctly return that single value. Negative numbers work without any special handling because we only perform subtraction.

## Examples

**Example 1**

Input:  
presum = [5, 7, 10, 11, 18]

Output:  
[5, 2, 3, 1, 7]

Trace:  
- result[0] = 5  
- result[1] = 7 - 5 = 2  
- result[2] = 10 - 7 = 3  
- result[3] = 11 - 10 = 1  
- result[4] = 18 - 11 = 7  

**Example 2**

Input:  
presum = [45, 57, 63, 78, 89, 97]

Output:  
[45, 12, 6, 15, 11, 8]

Trace:  
- result[0] = 45  
- result[1] = 57 - 45 = 12  
- result[2] = 63 - 57 = 6  
- result[3] = 78 - 63 = 15  
- result[4] = 89 - 78 = 11  
- result[5] = 97 - 89 = 8  

**Example 3**

Input:  
presum = [10]

Output:  
[10]

Trace:  
Only one element exists, so the result is simply that element.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with: `g++ main.cpp -o main`  
3. Run with: `./main`  
4. Feed the input according to the problem format (first the size, then the array elements).

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile with: `javac Solution.java`  
3. Run with: `java Solution`  
4. Provide input through standard input.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with Node.js: `node solution.js`  
3. You can hard-code a test array inside the file or read from the command line.

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run with: `python3 solution.py`  
3. Provide the prefix sum list as input or hard-code a test case.

In all languages you can add a small main/driver function to read input and print the returned array for testing.

## Notes & Optimizations

The solution is already optimal for both time and space under the given constraints.  

One possible variation is to modify the input array in place and return it. This saves the extra O(n) space for the result, but many problems expect a new array, and modifying the input is not always allowed.  

The algorithm correctly handles negative numbers and the maximum size of 10⁵ without any overflow issues in 64-bit integers (use `long long` in C++ if you ever expand the problem).  

No extra sorting or data structures are needed, which keeps the constant factors very low.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
