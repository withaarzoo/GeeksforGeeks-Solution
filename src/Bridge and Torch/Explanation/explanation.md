# Bridge and Torch - GeeksforGeeks Solution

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

The classic Bridge and Torch problem asks you to find the minimum total time needed for a group of people to cross a bridge at night.  

You are given an array `times[]` where each value is the time taken by one person to cross the bridge. All people start on the same side. They have only one torch, and the bridge cannot be crossed without it.  

Important rules:  
- The bridge can hold at most two people at a time.  
- When two people cross together they move at the slower person’s speed (the maximum of their two times).  
- The torch must be brought back so the remaining people can cross.  

Your task is to return the smallest possible total time for everyone to reach the other side. This is a well-known greedy problem that appears in competitive programming contests and DSA interviews under names such as “bridge crossing problem” or “minimum time to cross bridge with torch”.

## Constraints

- 1 ≤ times.size() ≤ 10⁵  
- 1 ≤ times[i] ≤ 10⁵  
- All elements of times are distinct  

Expected time complexity is O(n log n) and auxiliary space is O(1).

## Intuition

When I first saw the Bridge and Torch problem I noticed that the order of the people does not matter – only their individual speeds matter. Sorting the array immediately tells me who is the fastest and who is the slowest.  

The expensive part is always moving the slow people. Bringing the torch back is mandatory, so I have to use the fast people smartly for the return trips. I also realised there are only two sensible ways to move any pair of slow people across, and the cheaper of those two ways depends on the actual numbers. Choosing the minimum of the two options at every step leads to the overall minimum time.

## Approach

1. Sort the times array in increasing order so the fastest person is at index 0 and the slowest is at the end.  
2. Handle the trivial cases first: one person, two people, or three people. These have fixed short sequences.  
3. For four or more people, repeatedly move the two slowest remaining people.  
4. For each pair of slowest people calculate the cost of two classic strategies:  
   - Strategy A – the two fastest cross, the fastest returns, the two slowest cross, the second-fastest returns.  
   - Strategy B – the fastest takes the slowest across, returns alone, then takes the next-slowest across and returns alone.  
5. Add the cheaper strategy to the answer and shrink the problem by two people.  
6. When only one, two or three people remain, finish with the same simple formulas used for the base cases.  

This greedy choice of the cheaper strategy at every step produces the minimum total time for the Bridge and Torch problem.

## Data Structures Used

- Array / vector of integers – stores the crossing times. Sorting is performed in-place, so no extra array is required.  
No additional data structures (heaps, maps, queues, etc.) are needed. The algorithm works with a constant number of integer variables after the initial sort.

## Operations & Behavior Summary

- Read the length of the input array.  
- If the length is 1, simply return that single time.  
- Sort the array in non-decreasing order.  
- If the length is 2, return the larger time (they cross together).  
- If the length is 3, return the sum of all three times (standard three-person sequence).  
- Otherwise initialise a total counter to zero and set an index to the last element.  
- While at least four people remain:  
  – Compute cost of Strategy A.  
  – Compute cost of Strategy B.  
  – Add the smaller cost to the total.  
  – Move the index two positions left (the two slowest are now considered done).  
- After the loop finishes, add the cost of the remaining one, two or three people using the same base-case formulas.  
- Return the accumulated total.

## Complexity

| Type              | Complexity   | Explanation |
|-------------------|--------------|-------------|
| Time Complexity   | O(n log n)   | Sorting dominates. After sorting every other step is linear in the number of people. |
| Space Complexity  | O(1)         | The input array is sorted in-place. Only a few integer variables are used. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minTime(vector<int>& times) {
        int n = times.size();
        if (n == 1) return times[0];
        sort(times.begin(), times.end());
        if (n == 2) return times[1];
        if (n == 3) return times[0] + times[1] + times[2];
        int total = 0;
        int i = n - 1;
        while (i >= 3) {
            int opt1 = times[1] + times[0] + times[i] + times[1];
            int opt2 = times[i] + times[0] + times[i - 1] + times[0];
            total += min(opt1, opt2);
            i -= 2;
        }
        if (i == 2) total += times[0] + times[1] + times[2];
        else if (i == 1) total += times[1];
        else total += times[0];
        return total;
    }
};
```

### Java
```java
class Solution {
    public int minTime(int[] times) {
        int n = times.length;
        if (n == 1) return times[0];
        Arrays.sort(times);
        if (n == 2) return times[1];
        if (n == 3) return times[0] + times[1] + times[2];
        int total = 0;
        int i = n - 1;
        while (i >= 3) {
            int opt1 = times[1] + times[0] + times[i] + times[1];
            int opt2 = times[i] + times[0] + times[i - 1] + times[0];
            total += Math.min(opt1, opt2);
            i -= 2;
        }
        if (i == 2) total += times[0] + times[1] + times[2];
        else if (i == 1) total += times[1];
        else total += times[0];
        return total;
    }
}
```

### JavaScript
```javascript
class Solution {
    /**
     * @param {number[]} times
     * @returns {number}
     */
    minTime(times) {
        let n = times.length;
        if (n === 1) return times[0];
        times.sort((a, b) => a - b);
        if (n === 2) return times[1];
        if (n === 3) return times[0] + times[1] + times[2];
        let total = 0;
        let i = n - 1;
        while (i >= 3) {
            let opt1 = times[1] + times[0] + times[i] + times[1];
            let opt2 = times[i] + times[0] + times[i - 1] + times[0];
            total += Math.min(opt1, opt2);
            i -= 2;
        }
        if (i === 2) total += times[0] + times[1] + times[2];
        else if (i === 1) total += times[1];
        else total += times[0];
        return total;
    }
}
```

### Python3
```python
class Solution:
    def minTime(self, times: list[int]) -> int:
        n = len(times)
        if n == 1:
            return times[0]
        times.sort()
        if n == 2:
            return times[1]
        if n == 3:
            return times[0] + times[1] + times[2]
        total = 0
        i = n - 1
        while i >= 3:
            opt1 = times[1] + times[0] + times[i] + times[1]
            opt2 = times[i] + times[0] + times[i - 1] + times[0]
            total += min(opt1, opt2)
            i -= 2
        if i == 2:
            total += times[0] + times[1] + times[2]
        elif i == 1:
            total += times[1]
        else:
            total += times[0]
        return total
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

All four implementations follow exactly the same logic. The only differences are language syntax for sorting, array length, and finding the minimum of two numbers.

First the size of the input is checked. A single person needs no special handling – just return the value.  

Next the array is sorted. In C++ this is done with `std::sort`, in Java with `Arrays.sort`, in JavaScript with the built-in `sort` and a numeric comparator, and in Python with the list `sort` method. After sorting, index 0 always holds the fastest person and the last index holds the slowest.

The two-person and three-person cases are handled with direct formulas because their optimal sequences never change.  

For larger groups a loop walks from the end of the array toward the front, always looking at the current two slowest people. Two candidate costs are calculated:

- Strategy A uses the second-fastest person for the return trip after the slow pair has crossed.  
- Strategy B uses only the fastest person for both return trips.

The smaller of the two costs is added to the running total and the problem size is reduced by two.  

When fewer than four people remain, the same base-case formulas finish the calculation. Because every pair of slow people is processed in constant time after the initial sort, the overall algorithm stays efficient even for the maximum constraint of 10⁵ people.

Edge cases such as already-sorted input, reverse-sorted input, or the smallest possible arrays are all covered by the early returns and the final remainder handling.

## Examples

**Example 1**  
Input: times = [1, 2, 5, 8]  
Output: 15  

Trace:  
- Sort keeps the order.  
- Strategy A for 5 and 8 costs 13, Strategy B costs 15 → choose 13.  
- Two people left → add 2.  
- Total = 15.

**Example 2**  
Input: times = [10, 20, 30]  
Output: 60  

Trace:  
- Three people → direct sum 10 + 20 + 30 = 60.

**Example 3**  
Input: times = [1, 2, 3, 4, 5]  
Output: 15  

Trace (one possible optimal path):  
- Move 4 and 5 using the cheaper strategy (cost 9).  
- Three people remain → add 1 + 2 + 3 = 6.  
- Total = 15.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile: `g++ -o bridge main.cpp`  
3. Run: `./bridge` (you will need to add a small driver that reads the array and prints the result).

**Java**  
1. Save the code in a file named `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution` (again add a main method that supplies the input).

**JavaScript**  
1. Save the code in a file named `solution.js`.  
2. Run with Node: `node solution.js` (add a few console.log statements to test).

**Python3**  
1. Save the code in a file named `solution.py`.  
2. Run: `python3 solution.py` (add a short test harness at the bottom).

In all languages you can also paste the function into an online judge or a local IDE and call it with sample arrays to verify the output.

## Notes & Optimizations

- The algorithm is already optimal under the given constraints; the O(n log n) sort is unavoidable if the input is unordered.  
- Because all times are distinct the comparison inside the min operation never needs a tie-breaker.  
- An alternative recursive formulation exists but uses extra stack space and is slower for large n; the iterative version shown here is preferred.  
- Watch out for integer overflow when n and times[i] are both near their upper limits; in languages with fixed-size integers you may need a 64-bit accumulator.  
- The same two-strategy idea can be extended to the classic “more than one torch” or “bridge capacity greater than two” variants, but those require different formulas.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
