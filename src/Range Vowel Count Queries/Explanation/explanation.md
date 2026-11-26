# Range Vowel Count Queries - GeeksforGeeks Solution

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

You are given a string `s` that contains only lowercase English letters and a list of queries. Each query is a pair of indices `[l, r]`. For every query you must count how many vowels appear in the substring that starts at index `l` and ends at index `r` (both ends included).

The vowels to count are a, e, i, o and u.

Return an array that holds the vowel count for every query in the same order the queries were given.

This is a classic range-query problem that appears often in competitive programming contests and on platforms such as GeeksforGeeks. Because the string and the number of queries can both be large, a naive loop for every query will be too slow. The efficient solution uses a prefix-sum array built on vowel counts.

## Constraints

- 1 ≤ length of string s ≤ 10⁵  
- 1 ≤ number of queries ≤ 10⁵  
- s contains only lowercase English letters  
- Every query is a pair of two integers  
- 0 ≤ l ≤ r < length of s  

These limits force us to answer each query in constant time after linear preprocessing.

## Intuition

The first thing that stands out is the size of the input. With up to 100 000 characters and 100 000 queries, any solution that walks the substring for every query will easily exceed the time limit.

I noticed that counting vowels is a cumulative problem. If I already know how many vowels exist from the start of the string up to any index, I can answer a range query with a simple subtraction. That observation immediately points to a prefix-sum array of vowel counts.

## Approach

1. Create an array (or list) one element longer than the string.  
2. Walk through the string once. At each position decide whether the current character is a vowel. If it is, add 1 to the running total; otherwise keep the same total. Store this running total in the prefix array.  
3. After the prefix array is ready, every query `[l, r]` becomes a single subtraction:  
   `prefix[r + 1] - prefix[l]`.  
4. Collect the results of all queries and return them.

The whole process needs only one pass over the string and one constant-time operation per query.

## Data Structures Used

- Prefix-sum array (or list) of integers  
  Size is n + 1 where n is the length of the string.  
  It stores the number of vowels seen so far. The extra cell at index 0 holds the value 0 so that range calculations stay clean.

No other data structures are required. The prefix array is the only extra memory needed beyond the input and the answer list.

## Operations & Behavior Summary

- Initialize a prefix array of size n + 1 with all zeros.  
- For every character in the string:  
  – Look at the character.  
  – If it is a, e, i, o or u, add 1 to the previous prefix value.  
  – Otherwise copy the previous prefix value.  
- For each query [l, r]:  
  – Compute prefix[r + 1] minus prefix[l].  
  – Store the result.  
- Return the list of results.

This is essentially a linear scan followed by a series of O(1) lookups.

## Complexity

| Complexity          | Value          | Explanation |
|---------------------|----------------|-------------|
| Time Complexity     | O(n + q)       | One pass over the string of length n to build the prefix array, plus one constant-time operation for each of the q queries. |
| Space Complexity    | O(n)           | Extra array of size n + 1 is allocated for the prefix sums. The answer list is required by the problem and is not counted as extra space. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    vector<int> countVowels(string &s, vector<vector<int>> &queries) {
        int n = s.size();
        vector<int> prefix(n + 1, 0);
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + (s[i] == 'a' || s[i] == 'e' || s[i] == 'i' || s[i] == 'o' || s[i] == 'u');
        }
        vector<int> ans;
        for (auto &q : queries) {
            ans.push_back(prefix[q[1] + 1] - prefix[q[0]]);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public ArrayList<Integer> countVowels(String s, int[][] queries) {
        int n = s.length();
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            prefix[i + 1] = prefix[i] + (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ? 1 : 0);
        }
        ArrayList<Integer> ans = new ArrayList<>();
        for (int[] q : queries) {
            ans.add(prefix[q[1] + 1] - prefix[q[0]]);
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s
 * @param {number[][]} queries
 * @returns {number[]}
 */

class Solution {
    countVowels(s, queries) {
        let n = s.length;
        let prefix = new Array(n + 1).fill(0);
        for (let i = 0; i < n; i++) {
            let c = s[i];
            prefix[i + 1] = prefix[i] + (c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u' ? 1 : 0);
        }
        let ans = [];
        for (let q of queries) {
            ans.push(prefix[q[1] + 1] - prefix[q[0]]);
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def countVowels(self, s: str, queries: list[list[int]]) -> list[int]:
        n = len(s)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + (1 if s[i] in 'aeiou' else 0)
        ans = []
        for l, r in queries:
            ans.append(prefix[r + 1] - prefix[l])
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The logic is identical in all four languages; only the syntax changes.

First I allocate a prefix array (or list) whose length is one more than the string. The extra cell lets me keep a clean zero at the beginning.

I then walk from left to right. For every character I test whether it belongs to the set {a, e, i, o, u}. In C++ and Java I write the five comparisons explicitly; in JavaScript and Python I can use a short membership test. Either way the decision is the same: add one if the character is a vowel, otherwise keep the previous count.

After the prefix array is filled, answering a query is a pure arithmetic operation. The value at index r + 1 already contains every vowel up to position r. Subtracting the value at index l removes everything that lies before the start of the range. The result is exactly the number of vowels inside [l, r].

Edge cases are handled automatically. When l equals r the subtraction still works. When the whole string is requested, prefix[n] minus prefix[0] gives the total vowel count. Empty ranges never appear because the constraints guarantee l ≤ r.

Because the same algorithm is used in every language, the only differences are how arrays are declared, how characters are compared, and how the final answer list is built. The asymptotic behaviour stays O(n + q) time and O(n) space in all four implementations.

## Examples

**Example 1**  
Input: s = "geeksforgeeks", queries = [[1, 3], [2, 4], [1, 9]]  
Output: [2, 1, 4]  

Trace:  
- Prefix after processing: [0, 0, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 4, 5]  
- Query [1, 3] → prefix[4] – prefix[1] = 2 – 0 = 2 (“eek”)  
- Query [2, 4] → prefix[5] – prefix[2] = 2 – 1 = 1 (“eks”)  
- Query [1, 9] → prefix[10] – prefix[1] = 4 – 0 = 4 (“eeksforge”)

**Example 2**  
Input: s = "helloworld", queries = [[0, 4], [5, 9], [0, 9]]  
Output: [2, 1, 3]  

Trace:  
- “hello” contains e and o → 2  
- “world” contains o → 1  
- whole string contains e, o, o → 3  

**Example 3**  
Input: s = "aeiou", queries = [[0, 4], [1, 3]]  
Output: [5, 3]  

Every character is a vowel, so the prefix array simply becomes [0, 1, 2, 3, 4, 5]. The two queries extract the full range and the middle three vowels respectively.

## How to Use / Run Locally

**C++**  
1. Save the solution in a file named `main.cpp`.  
2. Compile with `g++ -std=c++17 main.cpp -o main`.  
3. Run with `./main`. Provide input in the format expected by the platform or write a small driver that calls the function.

**Java**  
1. Save the class in a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run with `java Solution` (or use any online Java runner that accepts the class).

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node.js: `node solution.js`.  
3. You can also paste the class into any modern browser console for quick tests.

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run with `python3 solution.py`.  
3. Make sure the driver code that reads input and prints the result is present if you want to test from the command line.

In all cases you can also copy the function into an online IDE that supports the chosen language and feed it the sample inputs shown above.

## Notes & Optimizations

- The solution already meets the expected O(n) time and O(n) space bounds required by the problem.  
- An alternative that uses a Boolean lookup table of size 26 for vowels is possible but does not improve the asymptotic complexity; the five-character check is already fast enough.  
- If the string were mutable or if updates were required, a Fenwick tree or segment tree would become necessary. For pure range queries the simple prefix array is optimal.  
- Watch out for off-by-one errors when converting between 0-based indices and the prefix array. Keeping the extra cell at the front removes most of those mistakes.  
- The same technique works for any range-count problem (consonants, digits, specific characters) by simply changing the condition that decides whether to increment the running total.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
