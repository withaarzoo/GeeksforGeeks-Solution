# Initial Arrangement of Cards - GeeksforGeeks Solution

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

You are given n cards numbered from 1 to n. Your task is to find one initial arrangement of these cards so that a special process removes them in the exact order 1, 2, 3, ..., n.

The process works like this for every value k from 1 to n:

- Take the first k cards one by one and move each of them to the back of the deck.
- After those k moves, the card now at the front must be exactly k. Remove it.
- If the front card is not k, the arrangement is wrong.

You need to return the initial order of the cards that makes this process succeed. The problem guarantees that exactly one valid arrangement exists for every n.

This is a classic card rotation problem that appears on GeeksforGeeks and tests your ability to reverse-engineer a queue-like process efficiently.

## Constraints

- 1 ≤ n ≤ 10^5

Because n can be as large as 100000, any O(n²) solution will time out. We need an O(n log n) approach.

## Intuition

If I try to simulate the process on real cards, I would need to test many possible starting orders. That is impossible for large n.

I noticed that the cards are always removed in the fixed order 1, 2, ..., n. So the real question is only “which position in the final array should receive each number?”

I can keep track of the empty slots and simulate the same rotate-and-remove steps on those slots. A Fenwick tree (Binary Indexed Tree) lets me find the r-th remaining empty slot quickly. That observation leads straight to an efficient solution.

## Approach

I maintain a list of all positions that are still free. A Fenwick tree stores how many free positions exist in every prefix of the array. This lets me jump to any ranked free position in logarithmic time.

I also remember the current rank of the “front” among the free positions. Call this rank cur.

For every card k from 1 to n:

1. There are still s free positions.
2. After k rotations the position that reaches the front has rank r = (cur + k) % s.
3. I ask the Fenwick tree for the real index of that r-th free position and place k there.
4. I mark the position as used (subtract 1 from the tree) and decrease s by one.
5. The new front is the position that used to sit right after the one I just filled. I update cur to the correct new rank of that position.

When the loop finishes, every index holds exactly one number and the array is the required initial arrangement.

## Data Structures Used

- Fenwick Tree (Binary Indexed Tree)  
  Used to count free positions in any prefix and to locate the r-th free position with binary lifting. Chosen because both update and query run in O(log n).

- Simple integer variables  
  s (number of remaining free slots) and cur (rank of the current front). These keep the circular nature of the deck without needing an actual queue.

## Operations & Behavior Summary

1. Initialize a Fenwick tree of size n with every position marked free.
2. Set s = n and cur = 0.
3. For k = 1 to n:
   - Compute the target rank r = (cur + k) % s.
   - Find the actual array index that corresponds to rank r.
   - Write k into that index.
   - Remove the index from the Fenwick tree.
   - Decrease s.
   - Update cur to the new rank of the next front position.
4. Return the finished array.

The algorithm never builds an explicit queue of cards. It only tracks ranks of free slots, which is enough to reconstruct the unique valid order.

## Complexity

| Type              | Complexity   | Explanation |
|-------------------|--------------|-------------|
| Time Complexity   | O(n log n)   | Each of the n cards performs a constant number of Fenwick operations. Each operation walks O(log n) levels. |
| Space Complexity  | O(n)         | The answer array and the Fenwick tree both need linear space. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> rotation(int n) {
        vector<int> bit(n + 1, 0), ans(n);
        auto update = [&](int i, int v) {
            for (; i <= n; i += i & -i) bit[i] += v;
        };
        auto kth = [&](int rank) {
            int pos = 0, rem = rank + 1;
            for (int b = 20; b >= 0; --b) {
                int np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            return pos + 1;
        };
        for (int i = 1; i <= n; ++i) update(i, 1);
        int s = n, cur = 0;
        for (int k = 1; k <= n; ++k) {
            int r = (cur + k) % s;
            int p = kth(r);
            ans[p - 1] = k;
            update(p, -1);
            --s;
            if (s > 0) cur = r % s;
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> rotation(int n) {
        int[] bit = new int[n + 1];
        int[] ans = new int[n];
        for (int i = 1; i <= n; i++) {
            for (int j = i; j <= n; j += j & -j) bit[j]++;
        }
        int s = n, cur = 0;
        for (int k = 1; k <= n; k++) {
            int r = (cur + k) % s;
            int pos = 0, rem = r + 1;
            for (int b = 20; b >= 0; b--) {
                int np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            int p = pos + 1;
            ans[p - 1] = k;
            for (int j = p; j <= n; j += j & -j) bit[j]--;
            s--;
            if (s > 0) cur = r % s;
        }
        ArrayList<Integer> res = new ArrayList<>();
        for (int x : ans) res.add(x);
        return res;
    }
}
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number} n
     * @returns {number[]}
     */
    rotation(n) {
        let bit = new Array(n + 1).fill(0);
        let ans = new Array(n).fill(0);
        const update = (i, v) => {
            for (; i <= n; i += i & -i) bit[i] += v;
        };
        const kth = (rank) => {
            let pos = 0, rem = rank + 1;
            for (let b = 20; b >= 0; b--) {
                let np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            return pos + 1;
        };
        for (let i = 1; i <= n; i++) update(i, 1);
        let s = n, cur = 0;
        for (let k = 1; k <= n; k++) {
            let r = (cur + k) % s;
            let p = kth(r);
            ans[p - 1] = k;
            update(p, -1);
            s--;
            if (s > 0) cur = r % s;
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def rotation(self, n: int) -> list[int]:
        bit = [0] * (n + 1)
        ans = [0] * n
        def update(i, v):
            while i <= n:
                bit[i] += v
                i += i & -i
        def kth(rank):
            pos = 0
            rem = rank + 1
            for b in range(20, -1, -1):
                np = pos + (1 << b)
                if np <= n and bit[np] < rem:
                    pos = np
                    rem -= bit[np]
            return pos + 1
        for i in range(1, n + 1):
            update(i, 1)
        s = n
        cur = 0
        for k in range(1, n + 1):
            r = (cur + k) % s
            p = kth(r)
            ans[p - 1] = k
            update(p, -1)
            s -= 1
            if s > 0:
                cur = r % s
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical in all four languages; only the syntax changes.

I start by creating a Fenwick tree of size n+1. Every position begins free, so I add 1 at every index. This structure can answer “how many free slots are there up to index x?” and can also locate the exact index of the r-th free slot.

I keep two integers: s (remaining free slots) and cur (rank of the current front). Both start at n and 0.

Inside the main loop, for every card k I compute the rank that will sit at the front after k rotations:

r = (cur + k) % s

Because the free slots form a circle, the modulo operation keeps the rank inside the valid range.

I then use binary lifting on the Fenwick tree. Starting from the highest power of two, I check whether jumping forward still leaves enough free slots. If it does, I take the jump and subtract the count. When the walk finishes I have the real array index that belongs to rank r. I write k into that index.

After writing, I remove the slot by subtracting 1 from the tree and I decrease s. The new front is the slot that used to be right after the one I just deleted. Its new rank among the remaining free slots is simply r % s. I store that value back into cur so the next iteration starts from the correct place.

When the loop ends every index has received exactly one number. The resulting array is the unique initial arrangement that satisfies the card rotation process.

Edge cases are handled naturally: when only one slot remains, the modulo and binary lifting both return that single position. The problem statement guarantees a solution always exists, so we never need to return a failure value.

## Examples

**Example 1**

Input: n = 4  
Output: [2, 1, 4, 3]

Trace:
- Start with free positions 1 2 3 4, cur = 0, s = 4
- k = 1 → r = 1 → place 1 at index 2 → array becomes [_, 1, _, _]
- k = 2 → r = 1 → place 2 at index 1 → array becomes [2, 1, _, _]
- k = 3 → r = 1 → place 3 at index 4 → array becomes [2, 1, _, 3]
- k = 4 → r = 0 → place 4 at index 3 → array becomes [2, 1, 4, 3]

**Example 2**

Input: n = 3  
Output: [3, 1, 2]

Trace:
- Free positions 1 2 3, cur = 0, s = 3
- k = 1 → r = 1 → place 1 at index 2
- k = 2 → r = 1 → place 2 at index 3
- k = 3 → r = 0 → place 3 at index 1
- Final array: [3, 1, 2]

**Example 3**

Input: n = 5  
Output: [3, 1, 4, 5, 2]

The same rank-tracking process places each number in the unique position that makes the forward simulation succeed.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`  
4. You can hard-code a value of n or read it from standard input.

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`  
4. Call the `rotation` method with the desired n.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with Node: `node solution.js`  
3. Call `new Solution().rotation(n)` and print the result.

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run: `python3 solution.py`  
3. Call `Solution().rotation(n)` and print the returned list.

All four versions expect only the integer n and return the list (or vector / ArrayList) of the initial card order.

## Notes & Optimizations

- The problem guarantees exactly one valid arrangement, so error handling is unnecessary.
- An O(n²) deque simulation works for small n but fails the 10^5 constraint. The Fenwick tree is the expected optimal approach.
- Binary lifting inside the Fenwick tree avoids an extra log factor that would appear with a simple loop.
- The same idea can be implemented with a balanced binary search tree or an implicit treap, but the Fenwick tree is lighter and faster in practice for this problem.
- Watch the 0-based versus 1-based indexing carefully when translating between languages; the rank calculations stay identical.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
