# Minimum Deques to Sort Array - GeeksforGeeks Solution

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

You are given an array of distinct integers. Your task is to find the smallest number of deques needed so that you can rearrange the elements into increasing order.

You must process the array from left to right. For every number you can either put it at the front or the back of an existing deque, or start a brand-new deque. Once a number is placed it stays there. At the end every deque must itself be sorted in increasing order, and you are allowed to line the deques up in any order so that putting them side by side produces the fully sorted array.

The goal is to return that minimum number of deques.

## Constraints

- 1 ≤ arr.size() ≤ 10⁵
- 0 ≤ arr[i] ≤ 10⁹
- All elements of arr are distinct

## Intuition

The first useful observation is that every deque you build ends up holding a consecutive block of the final sorted array. That means if you look at the numbers in sorted order, their original positions in the input must follow a special pattern.

Because you can only add to the two ends of a deque, the original indices of the numbers inside one deque must first decrease (the numbers you kept pushing to the front) and then increase (the numbers you kept pushing to the back). Either part can be missing, so a pure decreasing or pure increasing run is also fine. The moment the indices start decreasing again after they have already started increasing, that group is broken and you need a new deque.

This single observation turns the whole problem into a simple scan over the sorted indices.

## Approach

Pair every value with its original index and sort those pairs by value. Now you have the indices in the exact order the numbers appear in the sorted array.

Walk through this index sequence once while keeping a flag that tells you whether you have already seen an increase.

- When the current index is larger than the previous one, set the flag.
- When the current index is smaller and the flag is already set, a new decreasing part has started after an increasing part, so increment the answer and clear the flag.

At the end the counter holds the minimum number of deques required.

## Data Structures Used

- A list (or vector / array) of pairs that stores each value together with its original index. This is the only extra structure needed; it lets us sort the values while still knowing where each value came from.

## Operations & Behavior Summary

1. Create a list of (value, index) pairs for every element.
2. Sort the list by value so the indices appear in the order of the sorted array.
3. Initialise the answer to 1 and a boolean flag to false.
4. Scan the indices from left to right.
5. If the current index is greater than the previous one, mark that an increasing phase has begun.
6. If the current index is smaller and an increasing phase has already begun, a new deque is required; increase the answer and reset the flag.
7. Return the final answer.

## Complexity

| Complexity       | Value      | Explanation |
|------------------|------------|-------------|
| Time Complexity  | O(n log n) | The dominant cost is sorting the n pairs. The later linear scan is O(n). |
| Space Complexity | O(n)       | We store n pairs of (value, index). |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minDeques(vector<int>& arr) {
        int n = arr.size();
        if (n == 0) return 0;
        vector<pair<int, int>> v;
        for (int i = 0; i < n; i++) {
            v.push_back({arr[i], i});
        }
        sort(v.begin(), v.end());
        int count = 1;
        bool increasing = false;
        for (int i = 1; i < n; i++) {
            if (v[i].second > v[i - 1].second) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};
```

### Java
```java
class Solution {
    public int minDeques(int[] arr) {
        int n = arr.length;
        if (n == 0) return 0;
        int[][] v = new int[n][2];
        for (int i = 0; i < n; i++) {
            v[i][0] = arr[i];
            v[i][1] = i;
        }
        Arrays.sort(v, (a, b) -> Integer.compare(a[0], b[0]));
        int count = 1;
        boolean increasing = false;
        for (int i = 1; i < n; i++) {
            if (v[i][1] > v[i - 1][1]) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDeques(arr) {
        let n = arr.length;
        if (n === 0) return 0;
        let v = [];
        for (let i = 0; i < n; i++) {
            v.push([arr[i], i]);
        }
        v.sort((a, b) => a[0] - b[0]);
        let count = 1;
        let increasing = false;
        for (let i = 1; i < n; i++) {
            if (v[i][1] > v[i - 1][1]) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};
```

### Python3
```python
class Solution:
    def minDeques(self, arr: list[int]) -> int:
        n = len(arr)
        if n == 0:
            return 0
        v = [(arr[i], i) for i in range(n)]
        v.sort()
        count = 1
        increasing = False
        for i in range(1, n):
            if v[i][1] > v[i - 1][1]:
                increasing = True
            elif increasing:
                count += 1
                increasing = False
        return count
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical in every language; only the syntax changes.

First we handle the empty-array edge case so later loops never see length zero.

We then build a collection of pairs. Each pair holds the value and the position where that value originally sat. Sorting this collection by value gives us the exact order the numbers will appear in the final sorted array, and the second component of each pair is the original index of that number.

We initialise the answer to 1 (one deque is always enough for a single element) and a boolean flag that starts false. The flag simply remembers whether the indices have already begun to climb.

We walk from the second pair to the last:

- If the current index is bigger than the previous index, the sequence is still allowed to grow, so we set the flag.
- If the current index is smaller and the flag is already true, we have just seen a decrease after an increase. That breaks the “decrease-then-increase” shape of a single deque, so we add one to the answer and clear the flag so the next group can start fresh.

When the loop finishes, the answer is exactly the number of times that shape was broken plus the initial deque, which is the minimum number of deques needed.

The same reasoning applies to the C++, Java, JavaScript and Python3 versions; only the way we declare arrays, sort them and write the loop differs.

## Examples

**Example 1**

Input: arr = [3, 6, 0, 9, 5, 4]  
Output: 2

Sorted pairs (value, index):  
(0,2), (3,0), (4,5), (5,4), (6,1), (9,3)  
Index sequence: 2 → 0 → 5 → 4 → 1 → 3  

- 2 → 0 decreases (still same deque)  
- 0 → 5 increases (flag becomes true)  
- 5 → 4 decreases while flag is true → new deque, answer becomes 2  
- remaining changes stay inside the second deque  

**Example 2**

Input: arr = [50, 45, 55, 60, 65, 40, 70, 35, 30, 75]  
Output: 1

All indices form a single decrease-then-increase pattern, so only one deque is required.

**Example 3**

Input: arr = [1, 2, 3]  
Output: 1

Indices are strictly increasing, which is allowed inside one deque.

## How to Use / Run Locally

**C++**  
Save the code in a file named `main.cpp`.  
Compile with: `g++ -std=c++17 main.cpp -o main`  
Run with: `./main`

**Java**  
Save the code in a file named `Solution.java`.  
Compile with: `javac Solution.java`  
Run with: `java Solution`

**JavaScript**  
Save the code in a file named `solution.js`.  
Run with: `node solution.js`

**Python3**  
Save the code in a file named `solution.py`.  
Run with: `python3 solution.py`

In each case you can replace the hard-coded test array with your own input or read from standard input if you prefer.

## Notes & Optimizations

- The algorithm already runs in the expected O(n log n) time, which is optimal for the given constraints.
- Because all values are distinct we never have to worry about equal elements when sorting.
- An alternative O(n³) greedy insertion approach exists that maintains front and back of every active deque, but it is too slow for n = 10⁵.
- The index-scan method is both faster and simpler to implement.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
