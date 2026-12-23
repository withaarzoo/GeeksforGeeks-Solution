# Largest Permutation with Corner Insertions - GeeksforGeeks Solution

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

You are given an array of positive integers. Your task is to build a new array that is the lexicographically largest permutation possible under a special rule.

The result array starts empty. You process the given numbers from left to right. For every number, you are allowed to insert it only at one of the two ends of the current result — either at the front or at the back.

The goal is to make the final sequence as large as possible when compared lexicographically (the first position where two sequences differ decides which one is larger).

This problem is a classic greedy + deque-style construction problem often seen in competitive programming and DSA interviews.

## Constraints

- 1 ≤ arr.size() ≤ 10^5
- 1 ≤ arr[i] ≤ 10^9

Because the array can be as large as 100,000 elements, any solution that inserts at the front of a normal list repeatedly will be too slow. We need a linear-time approach.

## Intuition

Looking at the examples, bigger numbers tend to end up at the front of the answer. The first natural idea is: put a new number at the front only when it is strictly larger than the current front.

That works on the sample cases. However, when two equal maximum values appear, placing the later one at the front is still better because it improves the second position. So the correct rule becomes “greater than or equal to the current front.”

This observation leads to a simple greedy strategy that always prefers to improve the leftmost positions.

## Approach

We walk through the array once from left to right and maintain two separate lists:

- One list collects every number we decide to place at the front.
- The other list collects the numbers we place at the back.

For each new number we look at the last value currently stored in the front list (that value is the present front of the answer).  
If the front list is empty or the new number is greater than or equal to that front value, we add the number to the front list.  
Otherwise we add it to the back list.

At the end we reverse the front list and concatenate the back list after it. The result is the lexicographically largest possible sequence that can be built under the given insertion rules.

This approach is efficient, easy to implement in any language, and works under the tight constraints.

## Data Structures Used

- Two dynamic arrays (vectors / ArrayLists / lists)  
  One stores candidates for the front of the answer, the other stores the remaining numbers in the order they appeared.  
  We use simple lists instead of a real deque because we only need to reverse the front part once at the end. This keeps the code short and still O(n).

## Operations & Behavior Summary

1. Create two empty lists: `left` (front candidates) and `right` (back numbers).
2. For every number `x` in the input:
   - If `left` is empty or `x` is greater than or equal to the last element of `left`, push `x` into `left`.
   - Otherwise push `x` into `right`.
3. Reverse the `left` list so the most recent large values move to the beginning.
4. Append the entire `right` list after the reversed `left` list.
5. Return the combined list.

That is the complete algorithm.

## Complexity

| Complexity          | Value | Explanation                                                                 |
|---------------------|-------|-----------------------------------------------------------------------------|
| Time Complexity     | O(n)  | We scan the array once. The final reverse and concatenation are also linear. |
| Space Complexity    | O(n)  | The two extra lists together store every element of the input.              |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> largestPermutation(vector<int> &arr) {
        vector<int> left, right;
        for (int x : arr) {
            if (left.empty() || x >= left.back()) {
                left.push_back(x);
            } else {
                right.push_back(x);
            }
        }
        reverse(left.begin(), left.end());
        left.insert(left.end(), right.begin(), right.end());
        return left;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> largestPermutation(int[] arr) {
        ArrayList<Integer> left = new ArrayList<>();
        ArrayList<Integer> right = new ArrayList<>();
        for (int x : arr) {
            if (left.isEmpty() || x >= left.get(left.size() - 1)) {
                left.add(x);
            } else {
                right.add(x);
            }
        }
        Collections.reverse(left);
        left.addAll(right);
        return left;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number[]} arr
 * @returns {number[]}
 */

class Solution {
    largestPermutation(arr) {
        let left = [];
        let right = [];
        for (let x of arr) {
            if (left.length === 0 || x >= left[left.length - 1]) {
                left.push(x);
            } else {
                right.push(x);
            }
        }
        left.reverse();
        return left.concat(right);
    }
}
```

### Python3
```python
class Solution:
    def largestPermutation(self, arr: list[int]) -> list[int]:
        left = []
        right = []
        for x in arr:
            if not left or x >= left[-1]:
                left.append(x)
            else:
                right.append(x)
        left.reverse()
        return left + right
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

We keep two lists called `left` and `right`.  
`left` will hold the numbers that belong at the front of the final answer.  
`right` will hold everything else.

The first number always goes into `left` because the result is empty. That number becomes the current front.

For every later number we look at the last element of `left`. That last element is exactly the value sitting at the front of the answer right now.

- If the new number is greater than or equal to the current front, we also put it into `left`. Because we will reverse `left` at the end, a newer equal-or-larger value ends up further to the left, which is exactly what we want for a lexicographically larger sequence.
- If the new number is smaller than the current front, placing it at the front would make the whole answer start with a smaller value. That is always worse, so we simply append it to `right`. Numbers in `right` keep the order in which they appeared.

After the whole array has been processed, `left` contains the successive maximum values (including ties) in the order we discovered them. We reverse `left` so the most recent maximum sits at index 0. Then we append the entire `right` list after it. The combined list is the required answer.

Using a normal list and repeatedly inserting at position 0 would cost quadratic time and fail the constraints. Collecting the front numbers separately and reversing them only once keeps the whole algorithm linear in every language.

The logic is identical across C++, Java, JavaScript and Python. Only the syntax for lists, empty checks and reverse operations differs.

## Examples

**Example 1**

Input: `[3, 1, 2, 4]`  
Output: `[4, 3, 1, 2]`

Trace:
- Start with empty result.
- 3 → goes into left → left = [3]
- 1 < 3 → goes into right → right = [1]
- 2 < 3 → goes into right → right = [1, 2]
- 4 ≥ 3 → goes into left → left = [3, 4]
- Reverse left → [4, 3]
- Concatenate right → [4, 3, 1, 2]

**Example 2**

Input: `[2, 5, 1, 7, 3]`  
Output: `[7, 5, 2, 1, 3]`

Trace:
- 2 → left = [2]
- 5 ≥ 2 → left = [2, 5]
- 1 < 5 → right = [1]
- 7 ≥ 5 → left = [2, 5, 7]
- 3 < 7 → right = [1, 3]
- Reverse left → [7, 5, 2]
- Result → [7, 5, 2, 1, 3]

**Example 3**

Input: `[1, 2, 3, 4]`  
Output: `[4, 3, 2, 1]`

Every new number is larger than the previous front, so everything goes into left and the reverse produces the decreasing sequence.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`  
   (You may need to add a small driver that reads the array and prints the result.)

**Java**  
1. Copy the Java solution into a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`  
   (Again, a simple main method that tests the function is useful.)

**JavaScript**  
1. Copy the JavaScript solution into a file named `solution.js`.  
2. Run with Node: `node solution.js`  
   (Add a few console.log test cases at the bottom.)

**Python3**  
1. Copy the Python solution into a file named `solution.py`.  
2. Run: `python3 solution.py`  
   (Add a couple of print statements to verify the examples.)

You can also paste any of the solutions into an online judge or a local IDE that supports competitive programming templates.

## Notes & Optimizations

- The algorithm correctly handles equal values by using `>=` instead of `>`. Using strict greater-than would produce a suboptimal answer when duplicate maximums exist.
- Because we never insert in the middle of a list and we reverse only once, the solution stays O(n) time and O(n) extra space, which is optimal for this problem.
- An alternative implementation can use a real deque (double-ended queue). You push larger-or-equal values to the front and smaller values to the back. The final content of the deque is the answer. Both approaches are valid; the two-list version is often easier to write under contest time pressure.
- Edge cases worth testing: single-element array, strictly increasing array, strictly decreasing array, and arrays that contain many equal values.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
