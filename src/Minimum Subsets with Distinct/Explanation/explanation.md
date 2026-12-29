# Minimum Subsets with Distinct - GeeksforGeeks Solution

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

You are given an integer array. Your task is to divide all the elements of this array into the smallest possible number of subsets. The only rule is that no subset is allowed to contain duplicate elements.

In simple words, every number that appears more than once must go into different subsets. The goal is to find that minimum number of subsets.

Input is a single array of integers.  
Output is a single integer — the minimum number of subsets required.

This is a classic frequency-based DSA problem often asked in coding interviews and competitive programming contests.

## Constraints

- 1 ≤ arr.size() ≤ 10^5
- 1 ≤ arr[i] ≤ 10^9

The large constraints mean any solution slower than O(n) will not pass. We also cannot use a simple frequency array because the values can be as large as one billion.

## Intuition

When I first read the problem, I noticed that the answer depends completely on how many times the most frequent number appears.

If every element is unique, one subset is enough.  
If any number appears twice, I need at least two subsets.  
If some number appears five times, I need at least five subsets because each copy of that number must sit in a different group.

Once I have that many subsets, every other number (which appears less often) can easily be placed into those same subsets without creating duplicates. So the minimum number of subsets is simply equal to the highest frequency of any element in the array.

## Approach

1. Create a frequency map to count how many times each number appears.
2. While counting, keep track of the maximum frequency seen so far.
3. After processing the entire array, the maximum frequency is the answer.
4. Return that value.

No need to actually build the subsets. The frequency of the most common element tells us everything we need.

## Data Structures Used

- Hash Map / Dictionary / Unordered Map  
  Used to store the frequency of each distinct number.  
  Chosen because array values can be up to 10^9, so a fixed-size array is impossible. Hash maps give average O(1) lookup and insertion, which keeps the overall solution linear.

## Operations & Behavior Summary

- Initialize an empty frequency map and a variable `maxFreq = 0`.
- Traverse every element of the input array once.
- For each element, increase its count in the map by 1.
- After updating the count, compare it with the current `maxFreq`. If it is larger, update `maxFreq`.
- When the loop ends, `maxFreq` holds the highest frequency present in the array.
- Return `maxFreq` as the minimum number of subsets required.

This single-pass method is both simple and optimal under the given constraints.

## Complexity

| Complexity       | Value | Explanation                                      |
|------------------|-------|--------------------------------------------------|
| Time Complexity  | O(n)  | We traverse the array exactly once. n is the size of the array. |
| Space Complexity | O(n)  | In the worst case every element is unique, so the map stores n entries. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minSubsets(vector<int>& arr) {
        unordered_map<int, int> freq;
        int maxFreq = 0;
        for (int num : arr) {
            freq[num]++;
            if (freq[num] > maxFreq) {
                maxFreq = freq[num];
            }
        }
        return maxFreq;
    }
};
```

### Java
```java
class Solution {
    public int minSubsets(int[] arr) {
        Map<Integer, Integer> freq = new HashMap<>();
        int maxFreq = 0;
        for (int num : arr) {
            int count = freq.getOrDefault(num, 0) + 1;
            freq.put(num, count);
            if (count > maxFreq) {
                maxFreq = count;
            }
        }
        return maxFreq;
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
    minSubsets(arr) {
        const freq = new Map();
        let maxFreq = 0;
        for (const num of arr) {
            const count = (freq.get(num) || 0) + 1;
            freq.set(num, count);
            if (count > maxFreq) {
                maxFreq = count;
            }
        }
        return maxFreq;
    }
}
```

### Python3
```python
class Solution:
    def minSubsets(self, arr: list[int]) -> int:
        freq = {}
        max_freq = 0
        for num in arr:
            freq[num] = freq.get(num, 0) + 1
            if freq[num] > max_freq:
                max_freq = freq[num]
        return max_freq
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical in all four languages. Only the syntax for maps and loops changes.

We start by creating a frequency map. In C++ this is `unordered_map`, in Java it is `HashMap`, in JavaScript it is `Map`, and in Python it is a normal dictionary.

We also keep a variable that stores the highest frequency seen so far. It starts at 0.

Then we loop through every number in the array. For the current number we:

- Get its current count (or 0 if it is not present yet)
- Add 1 to that count
- Store the new count back into the map
- Check if this new count is greater than the recorded maximum. If yes, update the maximum.

Because we update the maximum inside the same loop, we never need a second pass over the map. This keeps the solution strictly O(n) time.

At the end of the loop the maximum frequency is ready. We simply return it.

Edge cases are handled naturally:

- Empty array is not possible under the constraints (size starts from 1).
- All elements unique → maximum frequency is 1 → answer is 1.
- One element repeated many times → answer equals that repetition count.

The same logic works in every language because the underlying algorithm does not depend on language-specific features beyond basic map operations.

## Examples

**Example 1**  
Input: `[1, 2, 3, 4]`  
Output: `1`  

All numbers appear once. Maximum frequency is 1, so only one subset is needed: `{1, 2, 3, 4}`.

**Example 2**  
Input: `[1, 2, 3, 3]`  
Output: `2`  

The number 3 appears twice. Maximum frequency is 2.  
Possible partition: `{1, 2, 3}` and `{3}`.

**Example 3**  
Input: `[5, 5, 5, 2, 2, 1]`  
Output: `3`  

5 appears three times, so we need three subsets.  
One possible way: `{5, 2, 1}`, `{5, 2}`, `{5}`.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `solution.cpp`.  
2. Compile: `g++ -std=c++17 solution.cpp -o solution`  
3. Run: `./solution`  
You will need to add a small main function that reads input and prints the result if you want to test it yourself.

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`  
Again, add a main method for local testing.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with Node: `node solution.js`  
Add console.log calls or a small driver to test.

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run: `python3 solution.py`  
Add a simple `if __name__ == "__main__":` block for testing.

In all cases you can hard-code the example arrays first to verify the output before writing full input handling.

## Notes & Optimizations

- The solution is already optimal in both time and space for the given constraints.
- Using `std::map` instead of `unordered_map` in C++ would make the time complexity O(n log n) because of the ordered tree. Prefer the unordered version.
- In Java, `HashMap` is the right choice. `TreeMap` would also slow the solution down.
- If the problem ever asked for the actual subsets instead of just the count, the same frequency idea would still be the starting point, but extra work would be needed to distribute the elements.
- The approach works for both positive and negative numbers if the constraints ever change, because maps handle any integer key.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
