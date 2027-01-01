# Split into Sorted Subsequences - GeeksforGeeks Solution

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

You are given an array of integers. The task is to split the array into the smallest possible number of subsequences where every subsequence is strictly decreasing.  

A subsequence does not have to be contiguous, but the relative order of elements must stay the same as in the original array. Strictly decreasing means each next element must be smaller than the previous one. Equal numbers cannot stay in the same subsequence.

Return the minimum number of such strictly decreasing subsequences needed to cover every element of the array.

This problem is a classic application of finding the length of the longest non-decreasing subsequence and is frequently asked in coding interviews at companies like Google.

## Constraints

- 1 ≤ arr.size() ≤ 10^6
- 1 ≤ arr[i] ≤ 10^9

Because the array can be as large as one million elements, any solution slower than O(n log n) will time out.

## Intuition

The first thing I noticed is that equal values can never share the same strictly decreasing subsequence. That alone gives a lower bound equal to the highest frequency of any number.  

But the examples show that even when all numbers are distinct you may still need more than one subsequence. Two numbers can only sit together in a decreasing subsequence if the earlier one is strictly larger than the later one.  

This observation points to Dilworth’s theorem: the smallest number of decreasing chains needed equals the size of the largest antichain. In a sequence the largest antichain is simply the longest non-decreasing subsequence.  

Therefore the answer is exactly the length of the longest non-decreasing subsequence of the given array. Once I saw that connection, the problem became a standard longest-subsequence calculation that can be solved efficiently with binary search.

## Approach

I maintain a list called tails. The value at index i stores the smallest possible ending value of any non-decreasing subsequence of length i+1 that I have seen so far.

I process the array from left to right. For every number x I perform a binary search on the tails list to find the first position whose current value is strictly greater than x.

- If such a position exists I replace that value with x. A smaller ending makes it easier for future numbers to attach.
- If no such position exists I append x, because x can extend the longest non-decreasing subsequence found so far.

When the whole array has been processed, the length of the tails list is the length of the longest non-decreasing subsequence and therefore the minimum number of strictly decreasing subsequences required.

This approach runs in O(n log n) time and uses only O(n) extra space, which comfortably handles the given constraints.

## Data Structures Used

- Dynamic array / list (vector in C++, ArrayList in Java, array in JavaScript, list in Python)  
  Used to store the tails of the non-decreasing subsequences. It stays sorted throughout the algorithm and never grows larger than n.

No other data structures are required. A simple binary search on this list is enough.

## Operations & Behavior Summary

1. Initialize an empty tails list.
2. For each element x in the input array:
   - Binary-search for the leftmost index where tails[index] > x.
   - If the index is past the end of the list, append x.
   - Otherwise replace the value at that index with x.
3. After processing every element, return the current size of the tails list.

The binary search always keeps the tails list sorted in non-decreasing order, which is the key invariant that guarantees correctness.

## Complexity

| Complexity       | Value      | Explanation |
|------------------|------------|-------------|
| Time Complexity  | O(n log n) | Each of the n elements performs a binary search over a list whose size is at most n. |
| Space Complexity | O(n)       | In the worst case the tails list grows to length n (when the entire array is non-decreasing). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minDecreasingSub(vector<int>& arr) {
        vector<int> tails;
        for (int x : arr) {
            auto it = upper_bound(tails.begin(), tails.end(), x);
            if (it == tails.end())
                tails.push_back(x);
            else
                *it = x;
        }
        return tails.size();
    }
};
```

### Java
```java
class Solution {
    public int minDecreasingSub(ArrayList<Integer> arr) {
        ArrayList<Integer> tails = new ArrayList<>();
        for (int x : arr) {
            int lo = 0, hi = tails.size();
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (tails.get(mid) <= x)
                    lo = mid + 1;
                else
                    hi = mid;
            }
            if (lo == tails.size())
                tails.add(x);
            else
                tails.set(lo, x);
        }
        return tails.size();
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
    minDecreasingSub(arr) {
        let tails = [];
        for (let x of arr) {
            let lo = 0, hi = tails.length;
            while (lo < hi) {
                let mid = Math.floor((lo + hi) / 2);
                if (tails[mid] <= x)
                    lo = mid + 1;
                else
                    hi = mid;
            }
            if (lo === tails.length)
                tails.push(x);
            else
                tails[lo] = x;
        }
        return tails.length;
    }
}
```

### Python3
```python
class Solution:
    def minDecreasingSub(self, arr: list[int]) -> int:
        tails = []
        for x in arr:
            lo, hi = 0, len(tails)
            while lo < hi:
                mid = (lo + hi) // 2
                if tails[mid] <= x:
                    lo = mid + 1
                else:
                    hi = mid
            if lo == len(tails):
                tails.append(x)
            else:
                tails[lo] = x
        return len(tails)
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical in every language; only the syntax of binary search and dynamic arrays changes.

I start with an empty tails structure. This structure will always remain sorted in non-decreasing order.

For every incoming number x I need the leftmost position where the stored value is already larger than x.  

- In C++ I use the standard upper_bound function which returns exactly that iterator.  
- In Java, JavaScript and Python I write a classic lower/upper bound binary search by hand: while the middle value is less than or equal to x I move the left pointer forward, otherwise I move the right pointer.

After the search finishes I have an insertion index called lo (or the iterator in C++).

If lo equals the current length of tails, x is greater than or equal to every ending value seen so far, so I can safely grow the longest non-decreasing subsequence by one and append x.

Otherwise I overwrite the value at lo with x. Overwriting is safe because a smaller ending never decreases the length of any subsequence already formed and can only help later numbers attach more easily.

I never store the actual subsequences themselves. The only information I need for the final answer is the maximum length achieved, which is simply the size of the tails structure at the end.

Edge cases are handled naturally:

- When all elements are equal the tails list grows to length n because no number can replace another.
- When the array is already strictly decreasing the tails list stays of length 1.
- Duplicate values are correctly treated as non-decreasing because the search uses a strict greater-than comparison.

This same logic appears in all four implementations; only the language-specific ways of resizing arrays and performing binary search differ.

## Examples

**Example 1**  
Input: [3, 5, 1, 2]  
Output: 2  

Trace:  
- 3 → tails = [3]  
- 5 → append → tails = [3, 5]  
- 1 → replace 3 → tails = [1, 5]  
- 2 → replace 5 → tails = [1, 2]  
Length of tails is 2, which matches the required answer.

**Example 2**  
Input: [3, 3, 3]  
Output: 3  

Trace:  
- first 3 → tails = [3]  
- second 3 → append → tails = [3, 3]  
- third 3 → append → tails = [3, 3, 3]  
Because equal numbers cannot share a strictly decreasing subsequence, three subsequences are necessary.

**Example 3**  
Input: [5, 4, 3, 2, 1]  
Output: 1  

The whole array is already strictly decreasing, so a single subsequence is enough. The tails list never grows beyond length 1.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main` and supply the input according to the problem’s input format.

**Java**  
1. Save the code as `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution`.

**JavaScript**  
1. Save the code as `solution.js`.  
2. Run with Node.js: `node solution.js`.  
   (You may need a small driver that reads input from stdin or hard-codes the test cases.)

**Python3**  
1. Save the code as `solution.py`.  
2. Run with `python3 solution.py`.

In each language you will need a thin driver that reads the array size and the array itself, creates a Solution object, calls the method, and prints the returned integer.

## Notes & Optimizations

- The O(n log n) binary-search approach is optimal for the given constraints. A pure dynamic-programming solution that runs in O(n²) will time out for n = 10^6.
- The same technique works for the longest strictly increasing subsequence; the only change is to search for the first value greater than or equal to x instead of strictly greater.
- If the problem asked for the actual partition instead of only the count, the same tails structure can be extended by storing predecessor indices, but that is not required here.
- Because the values can be up to 10^9, coordinate compression is unnecessary; the binary search works directly on the original numbers.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
