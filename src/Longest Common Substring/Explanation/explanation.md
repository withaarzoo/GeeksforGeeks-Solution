# Longest Common Substring - GeeksforGeeks Solution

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

You are given two strings, s1 and s2. The task is to find the length of the longest common substring that appears in both strings. A substring means a continuous sequence of characters. The comparison is case-sensitive, so uppercase and lowercase letters are treated as different.

For example, if one string contains "abc" and the other contains "xbc", the longest common substring is "bc" and its length is 2. If no common substring exists, the answer is 0.

This is a classic string and dynamic programming problem often seen in competitive programming contests and coding interviews.

## Constraints

- 0 ≤ s1.length, s2.length ≤ 5 * 10³
- Both strings contain only English alphabets
- The comparison between characters is case-sensitive

## Intuition

When I first saw the problem, I realized that we are looking for a continuous matching sequence, not just characters that appear in the same order. That immediately ruled out the usual longest common subsequence approach.

My first thought was to check every possible substring of one string inside the other. That works for tiny inputs, but with lengths up to 5000 it becomes too slow. So I started thinking about building the answer piece by piece. If two characters match, they can extend a matching streak that ended at the previous pair of characters. If they do not match, the streak resets to zero. Keeping track of the longest streak I ever see gives the answer.

## Approach

I use dynamic programming to solve the longest common substring problem efficiently.

I maintain a one-dimensional array that stores the length of the common substring ending at the current pair of characters. For every character in the first string, I look at every character in the second string. When the characters match, I take the value from the previous position and add one. When they do not match, I set the value to zero because the continuous match is broken.

While filling these values I keep a simple variable that records the maximum length seen so far. At the end, that maximum is the length of the longest common substring.

To keep memory low I only store the results of the previous row. After processing one character of the first string, I copy the current results into the previous array and clear the current array for the next character. This reduces space from O(m × n) to O(n).

## Data Structures Used

- Two one-dimensional arrays (prev and curr) of size n+1  
  These store the lengths of matching substrings for the previous and current characters of s1. Using only two rows instead of a full matrix keeps the space linear.

- A single integer variable to track the maximum length found  
  This avoids scanning the arrays again at the end.

No other data structures are needed. The solution stays simple and memory-efficient.

## Operations & Behavior Summary

1. Handle the edge case where either string is empty and immediately return 0.
2. Create two arrays of size n+1 and initialize them to zero.
3. Loop through every character of the first string.
4. For each of those characters, loop through every character of the second string.
5. If the two characters match, set the current cell to (value from the previous diagonal) + 1 and update the global maximum if needed.
6. If the characters do not match, set the current cell to 0.
7. After finishing one full pass over the second string, copy the current array into the previous array and reset the current array.
8. After both loops finish, return the recorded maximum length.

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(m × n)   | Every pair of characters from the two strings is examined exactly once. m and n are the lengths of the two strings. |
| Space Complexity  | O(n)       | Only two arrays of size n+1 are used. The full two-dimensional table is never stored. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int longCommSubstr(string& s1, string& s2) {
        int m = s1.size(), n = s2.size();
        if (m == 0 || n == 0) return 0;
        vector<int> prev(n + 1, 0), curr(n + 1, 0);
        int ans = 0;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1[i - 1] == s2[j - 1]) {
                    curr[j] = prev[j - 1] + 1;
                    ans = max(ans, curr[j]);
                } else {
                    curr[j] = 0;
                }
            }
            prev = curr;
            fill(curr.begin(), curr.end(), 0);
        }
        return ans;
    }
};
```

### Java
```java
class Solution {
    public int longCommSubstr(String s1, String s2) {
        int m = s1.length(), n = s2.length();
        if (m == 0 || n == 0) return 0;
        int[] prev = new int[n + 1];
        int[] curr = new int[n + 1];
        int ans = 0;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    curr[j] = prev[j - 1] + 1;
                    ans = Math.max(ans, curr[j]);
                } else {
                    curr[j] = 0;
                }
            }
            prev = curr.clone();
            java.util.Arrays.fill(curr, 0);
        }
        return ans;
    }
}
```

### JavaScript
```javascript
/**
 * @param {string} s1
 * @param {string} s2
 * @returns {number}
 */

class Solution {
    longCommSubstr(s1, s2) {
        let m = s1.length, n = s2.length;
        if (m === 0 || n === 0) return 0;
        let prev = new Array(n + 1).fill(0);
        let curr = new Array(n + 1).fill(0);
        let ans = 0;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (s1[i - 1] === s2[j - 1]) {
                    curr[j] = prev[j - 1] + 1;
                    ans = Math.max(ans, curr[j]);
                } else {
                    curr[j] = 0;
                }
            }
            prev = [...curr];
            curr.fill(0);
        }
        return ans;
    }
}
```

### Python3
```python
class Solution:
    def longCommSubstr(self, s1: str, s2: str) -> int:
        m, n = len(s1), len(s2)
        if m == 0 or n == 0:
            return 0
        prev = [0] * (n + 1)
        curr = [0] * (n + 1)
        ans = 0
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if s1[i - 1] == s2[j - 1]:
                    curr[j] = prev[j - 1] + 1
                    ans = max(ans, curr[j])
                else:
                    curr[j] = 0
            prev = curr[:]
            curr = [0] * (n + 1)
        return ans
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is the same in all four languages. Here is how it works in plain English.

First I check whether either string is empty. If one of them has length zero, there cannot be any common substring, so I return 0 right away.

I then create two arrays of size equal to the length of the second string plus one. The extra slot at index 0 acts as a safe boundary so I never have to write special code for the first character.

I also keep a variable called ans that starts at zero. This variable will hold the longest matching length I discover.

Now I start the outer loop that walks through every character of the first string. For each of those characters I run an inner loop over every character of the second string.

Inside the nested loops I compare the two characters. When they are equal, the matching streak can continue. I look at the value stored one position back in the previous array (the diagonal neighbor) and add one. That new length is written into the current array, and I update ans if this length is bigger than anything seen before.

When the characters are different, the continuous match is broken, so I simply write zero into the current array.

After the inner loop finishes for one character of the first string, I copy the entire current array into the previous array. This prepares the data for the next outer iteration. I then clear the current array so it starts fresh.

When both loops are done, ans contains the length of the longest common substring and I return it.

The same sequence of steps is followed in C++, Java, JavaScript, and Python3. Only the syntax for arrays, loops, and character access changes between languages.

## Examples

**Example 1**  
Input: s1 = "acbc", s2 = "abc"  
Output: 2  
Trace: The characters 'b' and 'c' match continuously, giving a common substring of length 2. No longer continuous match exists.

**Example 2**  
Input: s1 = "YZ", s2 = "yz"  
Output: 0  
Trace: The comparison is case-sensitive. 'Y' does not equal 'y' and 'Z' does not equal 'z', so no common substring is found.

**Example 3**  
Input: s1 = "abc", s2 = ""  
Output: 0  
Trace: The second string is empty, so the answer is immediately zero.

## How to Use / Run Locally

**C++**  
1. Copy the C++ code into a file named `main.cpp`.  
2. Compile with: `g++ -o main main.cpp`  
3. Run with: `./main`  
4. Provide the two strings as input according to the problem statement.

**Java**  
1. Copy the Java code into a file named `Solution.java`.  
2. Compile with: `javac Solution.java`  
3. Run with: `java Solution`  
4. Supply the input strings when prompted or through standard input.

**JavaScript**  
1. Copy the JavaScript code into a file named `solution.js`.  
2. Run with Node.js: `node solution.js`  
3. You can hard-code the test strings or read them from the command line.

**Python3**  
1. Copy the Python code into a file named `solution.py`.  
2. Run with: `python3 solution.py`  
3. Provide the two strings as input or modify the main block to test specific cases.

## Notes & Optimizations

- The space can be reduced further to O(min(m, n)) by always treating the shorter string as the one that determines the array size.
- A pure recursive solution with memoization also works but uses more memory and is slower in practice for the given constraints.
- Be careful with empty strings and with strings that share only single characters; the maximum must still be updated correctly.
- The same DP idea can be extended to recover the actual substring, not just its length, by storing the ending indices of the maximum match.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
