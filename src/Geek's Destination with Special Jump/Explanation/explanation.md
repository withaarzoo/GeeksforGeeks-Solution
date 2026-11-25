# Geek's Destination with Special Jump - GeeksforGeeks Solution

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

Geek starts at position 0 on the positive X-axis and must reach or go past a given destination `d`.

He normally moves in a repeating pattern:  
- Forward by `a` units (takes `a` seconds)  
- Backward by `b` units (takes `b` seconds)

He also has one special jump of length `j` that moves him exactly `j` units forward in just 1 second. He can use this jump at any moment, even in the middle of a normal move, and the journey ends right after the jump.

You are given five integers `a`, `b`, `d`, `l` and `r`. For every possible jump length `j` from `l` to `r`, find the minimum time Geek needs to reach or pass `d`. He can either use the special jump or ignore it and use only normal moves. Return the sum of all these minimum times modulo \(10^9 + 7\).

Each jump length is independent.

This is a classic competitive programming problem that tests efficient handling of large ranges and closed-form formulas for path costs.

## Constraints

- \( a \leq 10 \)
- \( 0 < b < a \)
- \( a < d \leq 10^8 \)
- \( 0 < l \leq r \)
- \( r < d \)

Expected time and space complexity is O(1).

## Intuition

The normal movement always happens at speed 1. So the time to first reach any position `x` is simply the total distance Geek walks along the forced forward-backward path until he hits `x`.

The special jump lets him stop at an earlier position `s = d - j` and add only 1 second. Because the path is completely fixed, the earliest moment he can be at or beyond `s` is exactly the first time the path reaches `s`.

Once I had a clean formula for the time to reach any position, the rest became clear: for every `j` I only need to compare the pure walking time to `d` against the jump-based time, then sum the better values over the whole range `[l, r]`.

## Approach

1. Write a helper that returns the exact time to reach a given position `x` for the first time.  
   - If `x ≤ a`, the time is simply `x`.  
   - Otherwise compute how many full forward-backward cycles are needed and use the simplified formula `x + 2 * b * cycles`.

2. The pure walking time to the destination is a constant `T0 = time_to(d)`.

3. For a jump of length `j` the best time is `1 + time_to(d - j)`.

4. Because the time-to-reach function is non-decreasing, there is a clear switch point: larger jumps (smaller remaining distance) prefer the jump, smaller jumps prefer pure walking. Binary search finds the largest position where the jump is still better or equal.

5. The positions that correspond to the interval `[l, r]` form a contiguous segment. Sum the required times over that segment using closed-form arithmetic-series and ceiling-sum formulas. Finally take the answer modulo \(10^9 + 7\).

This keeps the whole solution O(log d) and independent of the length of `[l, r]`.

## Data Structures Used

No extra data structures are required.  
Only a handful of 64-bit integers (or BigInt in JavaScript) are used for calculations. Everything stays in constant space.

## Operations & Behavior Summary

- Compute net progress per cycle (`a - b`).
- Calculate pure walking time `T0` to destination `d`.
- Binary search the largest safe position `s` where jumping from `s` is still better than or equal to `T0`.
- Map the given jump range `[l, r]` onto the corresponding position range `[d-r, d-l]`.
- Split that position range at the switch point found by binary search.
- On the jump side: add `1 + time_to(s)` for every position.
- On the pure-walking side: add `T0` for every position.
- Sum everything with O(1) formulas for both the linear part and the ceiling part, then reduce modulo \(10^9 + 7\).

## Complexity

| Type              | Complexity | Explanation |
|-------------------|------------|-------------|
| Time Complexity   | O(log d)   | Binary search over positions up to d; all other arithmetic and summation formulas are constant time. |
| Space Complexity  | O(1)       | Only a constant number of integer variables are used. No arrays or dynamic allocations. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    int minTime(int a, int b, int d, int l, int r) {
        const long long MOD = 1000000007LL;
        long long net = a - b;
        auto time_to = [&](long long x) -> long long {
            if (x <= 0) return 0;
            if (x <= a) return x;
            long long m = (x - a + net - 1) / net;
            return x + 2LL * b * m;
        };
        long long T0 = time_to(d);
        long long left = d - (long long)r;
        long long right = d - (long long)l;
        long long threshold = T0 - 1;
        long long lo = 0, hi = d, best = -1;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (time_to(mid) <= threshold) {
                best = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        auto sum_ceil_1_to = [&](long long M) -> long long {
            if (M <= 0) return 0;
            long long q = M / net;
            long long rr = M % net;
            return net * q * (q + 1) / 2 + (q + 1) * rr;
        };
        auto sum_f = [&](long long L, long long R) -> long long {
            if (L > R) return 0;
            long long cnt = R - L + 1;
            long long sum_s = cnt * (L + R) / 2;
            long long start_u = std::max(L, (long long)a + 1) - a;
            long long end_u = R - a;
            long long sum_g = 0;
            if (start_u <= end_u) {
                sum_g = sum_ceil_1_to(end_u) - sum_ceil_1_to(start_u - 1);
            }
            return sum_s + 2LL * b * sum_g;
        };
        long long sum = 0;
        if (best >= right) {
            sum = (right - left + 1) + sum_f(left, right);
        } else if (best < left) {
            sum = (right - left + 1) * T0;
        } else {
            long long cnt_jump = best - left + 1;
            long long cnt_t0 = right - best;
            sum = cnt_jump + sum_f(left, best) + cnt_t0 * T0;
        }
        return (int)(sum % MOD);
    }
};
```

### Java
```java
class Solution {
    public int minTime(int a, int b, int d, int l, int r) {
        final long MOD = 1000000007L;
        long net = a - b;
        java.util.function.LongUnaryOperator time_to = x -> {
            if (x <= 0) return 0;
            if (x <= a) return x;
            long m = (x - a + net - 1) / net;
            return x + 2L * b * m;
        };
        long T0 = time_to.applyAsLong(d);
        long left = d - (long) r;
        long right = d - (long) l;
        long threshold = T0 - 1;
        long lo = 0, hi = d, best = -1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (time_to.applyAsLong(mid) <= threshold) {
                best = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        java.util.function.LongUnaryOperator sum_ceil_1_to = M -> {
            if (M <= 0) return 0L;
            long q = M / net;
            long rr = M % net;
            return net * q * (q + 1) / 2 + (q + 1) * rr;
        };
        java.util.function.BiFunction<Long, Long, Long> sum_f = (L, R) -> {
            if (L > R) return 0L;
            long cnt = R - L + 1;
            long sum_s = cnt * (L + R) / 2;
            long start_u = Math.max(L, (long) a + 1) - a;
            long end_u = R - a;
            long sum_g = 0;
            if (start_u <= end_u) {
                sum_g = sum_ceil_1_to.applyAsLong(end_u) - sum_ceil_1_to.applyAsLong(start_u - 1);
            }
            return sum_s + 2L * b * sum_g;
        };
        long sum = 0;
        if (best >= right) {
            sum = (right - left + 1) + sum_f.apply(left, right);
        } else if (best < left) {
            sum = (right - left + 1) * T0;
        } else {
            long cnt_jump = best - left + 1;
            long cnt_t0 = right - best;
            sum = cnt_jump + sum_f.apply(left, best) + cnt_t0 * T0;
        }
        return (int) (sum % MOD);
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} a
 * @param {number} b
 * @param {number} d
 * @param {number} l
 * @param {number} r
 * @return {number}
 */

class Solution {
    minTime(a, b, d, l, r) {
        const MOD = 1000000007n;
        const net = BigInt(a - b);
        const A = BigInt(a);
        const B = BigInt(b);
        const D = BigInt(d);
        const time_to = (x) => {
            if (x <= 0n) return 0n;
            if (x <= A) return x;
            const m = (x - A + net - 1n) / net;
            return x + 2n * B * m;
        };
        const T0 = time_to(D);
        const left = D - BigInt(r);
        const right = D - BigInt(l);
        const threshold = T0 - 1n;
        let lo = 0n, hi = D, best = -1n;
        while (lo <= hi) {
            const mid = lo + (hi - lo) / 2n;
            if (time_to(mid) <= threshold) {
                best = mid;
                lo = mid + 1n;
            } else {
                hi = mid - 1n;
            }
        }
        const sum_ceil_1_to = (M) => {
            if (M <= 0n) return 0n;
            const q = M / net;
            const rr = M % net;
            return net * q * (q + 1n) / 2n + (q + 1n) * rr;
        };
        const sum_f = (L, R) => {
            if (L > R) return 0n;
            const cnt = R - L + 1n;
            const sum_s = cnt * (L + R) / 2n;
            let start_u = L > A + 1n ? L - A : 1n;
            if (L <= A) start_u = 1n;
            else start_u = L - A;
            const end_u = R - A;
            let sum_g = 0n;
            if (start_u <= end_u) {
                sum_g = sum_ceil_1_to(end_u) - sum_ceil_1_to(start_u - 1n);
            }
            return sum_s + 2n * B * sum_g;
        };
        let sum = 0n;
        if (best >= right) {
            sum = (right - left + 1n) + sum_f(left, right);
        } else if (best < left) {
            sum = (right - left + 1n) * T0;
        } else {
            const cnt_jump = best - left + 1n;
            const cnt_t0 = right - best;
            sum = cnt_jump + sum_f(left, best) + cnt_t0 * T0;
        }
        return Number(sum % MOD);
    }
}
```

### Python3
```python
class Solution:
    def minTime(self, a: int, b: int, d: int, l: int, r: int) -> int:
        MOD = 10**9 + 7
        net = a - b
        def time_to(x):
            if x <= 0:
                return 0
            if x <= a:
                return x
            m = (x - a + net - 1) // net
            return x + 2 * b * m
        T0 = time_to(d)
        left = d - r
        right = d - l
        threshold = T0 - 1
        lo, hi, best = 0, d, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if time_to(mid) <= threshold:
                best = mid
                lo = mid + 1
            else:
                hi = mid - 1
        def sum_ceil_1_to(M):
            if M <= 0:
                return 0
            q = M // net
            rr = M % net
            return net * q * (q + 1) // 2 + (q + 1) * rr
        def sum_f(L, R):
            if L > R:
                return 0
            cnt = R - L + 1
            sum_s = cnt * (L + R) // 2
            start_u = max(L, a + 1) - a
            end_u = R - a
            sum_g = 0
            if start_u <= end_u:
                sum_g = sum_ceil_1_to(end_u) - sum_ceil_1_to(start_u - 1)
            return sum_s + 2 * b * sum_g
        if best >= right:
            total = (right - left + 1) + sum_f(left, right)
        elif best < left:
            total = (right - left + 1) * T0
        else:
            cnt_jump = best - left + 1
            cnt_t0 = right - best
            total = cnt_jump + sum_f(left, best) + cnt_t0 * T0
        return total % MOD
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core logic is identical across all four languages. Only the syntax for 64-bit integers and modular arithmetic changes.

First I compute `net = a - b`. This value never changes.

The helper `time_to(x)` answers “how long does it take to reach position x for the first time?”  
- When `x` is small enough that one forward move covers it, the answer is just `x`.  
- Otherwise I calculate the minimum number of complete cycles needed so that the next forward stretch can hit `x`. Substituting that number into the total walking distance collapses to the compact expression `x + 2 * b * cycles`. The factor `2 * b` appears because every cycle forces an extra backward walk of `b` and a later compensating forward walk of another `b`.

`T0` is simply `time_to(d)`. This value is the same for every jump length.

Because `time_to` is monotonic I can binary-search the largest position `s` that still satisfies `time_to(s) ≤ T0 - 1`. All positions up to that `s` prefer the jump; everything beyond it prefers pure walking.

The jump lengths `[l, r]` map directly onto the contiguous position interval `[d - r, d - l]`. I only need the sum of the appropriate times over (parts of) that interval.

The sum of the linear part is an ordinary arithmetic series.  
The sum of the ceiling terms that appear inside `time_to` has a known closed form that uses the quotient and remainder when dividing by `net`. Subtracting two prefix sums gives any interval I need.

Once I know how many positions fall on each side of the switch-over point, I add the corresponding contributions, take the total modulo \(10^9 + 7\), and return it.

Edge handling is straightforward:  
- If the switch point lies completely to the right of the interval, every jump is used.  
- If it lies completely to the left, pure walking is used for every value.  
- Otherwise the interval is split and both sides are summed separately.

All arithmetic stays inside 64-bit integers (or BigInt in JavaScript) so overflow never occurs even for the largest possible ranges.

## Examples

**Example 1**  
Input: `a = 2, b = 1, d = 5, l = 3, r = 4`  
Output: `5`

- Pure walking time to 5 is 11.  
- For jump 3 the remaining distance is 2 → time = 1 + 2 = 3.  
- For jump 4 the remaining distance is 1 → time = 1 + 1 = 2.  
- Sum = 3 + 2 = 5.

**Example 2**  
Input: `a = 4, b = 2, d = 8, l = 2, r = 4`  
Output: `26`

- Pure walking time to 8 is 16.  
- Jump 2 → remaining 6 → time 11.  
- Jump 3 → remaining 5 → time 10.  
- Jump 4 → remaining 4 → time 5.  
- Sum = 11 + 10 + 5 = 26.

**Example 3 (edge)**  
When `l` is large enough that every remaining distance is small, the algorithm correctly decides that the jump is always better and uses the fast closed-form sum over the whole interval.

## How to Use / Run Locally

**C++**  
1. Save the code in a file named `main.cpp`.  
2. Compile: `g++ -std=c++17 main.cpp -o main`  
3. Run: `./main`  
4. Provide the five integers when prompted or hard-code a test case inside `main`.

**Java**  
1. Save the code in `Solution.java`.  
2. Compile: `javac Solution.java`  
3. Run: `java Solution`  
4. Add a `main` method that creates a `Solution` object and calls `minTime` with sample values.

**JavaScript**  
1. Save the code in `solution.js`.  
2. Run with Node: `node solution.js`  
3. Add a few `console.log` calls that invoke `minTime` with the example inputs.

**Python3**  
1. Save the code in `solution.py`.  
2. Run: `python3 solution.py`  
3. Uncomment or add a few print statements that call `minTime` with the sample inputs.

All four versions expect the same five integer parameters and return a single integer (the answer modulo \(10^9 + 7\)).

## Notes & Optimizations

- The binary search is only logarithmic in `d` (at most 27 iterations). Combined with the closed-form sums it easily satisfies the expected O(1) complexity.  
- Because `a ≤ 10`, `net` is tiny, which keeps the ceiling-sum formula extremely cheap.  
- The solution never materializes the range `[l, r]`; everything stays O(1) space and independent of the length of the interval.  
- Alternative approaches that loop over every `j` will TLE for the upper constraints. The closed-form route is essential.  
- Overflow must be handled carefully; always use 64-bit integers (or BigInt in JavaScript) for intermediate results before the final modulo.

## Author
[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
