# Nth Term of Product Sequence - GeeksforGeeks Solution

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

You are given an integer `n` and an array `arr` of size `k`. The array holds the first `k` terms of a sequence. Every later term is formed by multiplying the previous `k` terms together. Your task is to find the term at position `n` (zero-based indexing).

Because the numbers grow very large, the final answer must be returned modulo `10^9 + 7`.

In short, the sequence follows these rules:

- The first `k` terms are taken directly from the given array.
- For every index `i >= k`, the term `F(i)` equals the product of the previous `k` terms: `F(i-1) * F(i-2) * ... * F(i-k)`.

The goal is to compute `F(n)` efficiently for large values of `n` and `k`.

## Constraints

- `2 ≤ n, arr.size() ≤ 10^5`
- `1 ≤ arr[i] ≤ 10^9`
- `n ≥ arr.size()`
- Answer must be returned modulo `10^9 + 7`

## Intuition

The first thing that stands out is that each new term depends only on the last `k` terms. Building the entire sequence by multiplying `k` numbers at every step would be too slow when both `n` and `k` reach `10^5`.

I realized that once I have the product of the current window of `k` terms, the next product can be obtained by removing the oldest number and inserting the newest one. Removing a number from a product under a prime modulus is possible using modular inverses. This observation turns an expensive `O(n * k)` process into a clean linear scan.

## Approach

Start by placing the first `k` given numbers into a fixed-size circular buffer and compute their product. That product is exactly `F(k)`.

If the requested index `n` still lies inside the original array, return the value directly. Otherwise keep generating new terms one by one until index `n` is reached.

For every new index the algorithm does three things:

1. Multiply the running product by the modular inverse of the oldest value that is about to leave the window. This removes the oldest contribution.
2. Multiply the running product by the term that was just produced. The product now represents the newest window of `k` terms.
3. Overwrite the oldest slot in the circular buffer with the new term and advance the front pointer.

Because the modulus is prime, the modular inverse always exists and can be calculated with fast exponentiation. After the loop finishes, the variable holding the latest term is the required answer.

## Data Structures Used

- A fixed-size array (circular buffer) of length `k` that stores the most recent `k` terms of the sequence. It allows constant-time removal of the oldest element and insertion of the newest one by simply moving a front index.
- A few scalar variables that keep the current product, the newest term, and the front pointer of the circular buffer.

No dynamic data structures such as queues or deques are required, which keeps both implementation and memory usage simple.

## Operations & Behavior Summary

1. Read the length of the input array and treat it as the window size `k`.
2. If `n` is smaller than `k`, return the value already present in the array.
3. Fill a circular buffer with the first `k` numbers while computing their product under the modulus.
4. Set the current answer to that product (this is `F(k)`).
5. For every index from `k` up to `n-1`:
   - Take the oldest value out of the circular buffer.
   - Multiply the running product by its modular inverse.
   - Multiply the running product by the newest term.
   - Write the newest term into the circular buffer and move the front pointer forward.
   - Update the current answer to the newly computed product.
6. Return the final value of the current answer.

## Complexity

| Type              | Value   | Explanation |
|-------------------|---------|-------------|
| Time Complexity   | O(n)    | Initial product over `k` elements takes O(k). Each of the remaining `n-k` steps performs a constant amount of work plus one modular inverse. Overall the cost is linear in `n`. |
| Space Complexity  | O(k)    | Only a circular buffer of size `k` and a handful of integer variables are used. Memory does not grow with `n`. |

## Multi-language Solutions

### C++
```cpp
class Solution {
  public:
    long long power(long long x, long long y, long long p) {
        long long res = 1;
        x = x % p;
        while (y > 0) {
            if (y & 1)
                res = (res * x) % p;
            y = y >> 1;
            x = (x * x) % p;
        }
        return res;
    }
    int findNthTerm(int n, vector<int>& arr) {
        const int MOD = 1000000007;
        int k = arr.size();
        if (n < k) return arr[n] % MOD;
        vector<long long> window(k);
        long long prod = 1;
        for (int i = 0; i < k; i++) {
            window[i] = arr[i] % MOD;
            prod = (prod * window[i]) % MOD;
        }
        long long current = prod;
        int front = 0;
        for (int i = k; i < n; i++) {
            long long oldest = window[front];
            long long inv = power(oldest, MOD - 2, MOD);
            prod = (prod * inv) % MOD;
            prod = (prod * current) % MOD;
            window[front] = current;
            front = (front + 1) % k;
            current = prod;
        }
        return current;
    }
};
```

### Java
```java
class Solution {
    private long power(long x, long y, long p) {
        long res = 1;
        x = x % p;
        while (y > 0) {
            if ((y & 1) == 1)
                res = (res * x) % p;
            y = y >> 1;
            x = (x * x) % p;
        }
        return res;
    }
    public int findNthTerm(int n, int[] arr) {
        final int MOD = 1000000007;
        int k = arr.length;
        if (n < k) return (int)(arr[n] % MOD);
        long[] window = new long[k];
        long prod = 1;
        for (int i = 0; i < k; i++) {
            window[i] = arr[i] % MOD;
            prod = (prod * window[i]) % MOD;
        }
        long current = prod;
        int front = 0;
        for (int i = k; i < n; i++) {
            long oldest = window[front];
            long inv = power(oldest, MOD - 2, MOD);
            prod = (prod * inv) % MOD;
            prod = (prod * current) % MOD;
            window[front] = current;
            front = (front + 1) % k;
            current = prod;
        }
        return (int) current;
    }
}
```

### JavaScript
```javascript
/**
 * @param {number} n
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
    power(x, y, p) {
        let res = 1n;
        x = x % p;
        while (y > 0n) {
            if (y & 1n)
                res = (res * x) % p;
            y = y >> 1n;
            x = (x * x) % p;
        }
        return res;
    }
    findNthTerm(n, arr) {
        const MOD = 1000000007n;
        const k = arr.length;
        if (n < k) return Number(BigInt(arr[n]) % MOD);
        let window = new Array(k);
        let prod = 1n;
        for (let i = 0; i < k; i++) {
            window[i] = BigInt(arr[i]) % MOD;
            prod = (prod * window[i]) % MOD;
        }
        let current = prod;
        let front = 0;
        for (let i = k; i < n; i++) {
            let oldest = window[front];
            let inv = this.power(oldest, MOD - 2n, MOD);
            prod = (prod * inv) % MOD;
            prod = (prod * current) % MOD;
            window[front] = current;
            front = (front + 1) % k;
            current = prod;
        }
        return Number(current);
    }
};
```

### Python3
```python
class Solution:
    def findNthTerm(self, n: int, arr: list[int]) -> int:
        MOD = 10**9 + 7
        k = len(arr)
        if n < k:
            return arr[n] % MOD
        window = [0] * k
        prod = 1
        for i in range(k):
            window[i] = arr[i] % MOD
            prod = (prod * window[i]) % MOD
        current = prod
        front = 0
        for i in range(k, n):
            oldest = window[front]
            inv = pow(oldest, MOD - 2, MOD)
            prod = (prod * inv) % MOD
            prod = (prod * current) % MOD
            window[front] = current
            front = (front + 1) % k
            current = prod
        return current
```

## Step-by-step Detailed Explanation (C++, Java, JavaScript, Python3)

The core idea is identical across all four languages. The only practical differences are the way modular arithmetic and large intermediate values are handled.

First the modulus is defined as the constant `1000000007`. The size of the given array becomes the window length `k`.

A quick check decides whether the answer already lives inside the original array. If it does, that value is returned after taking the modulus.

A circular buffer of length `k` is allocated. While the first `k` numbers are copied into the buffer, their product is accumulated. After this step the product equals `F(k)`.

A variable called `current` is set to that product and a front index is set to zero. The main loop then runs from index `k` to index `n-1`.

Inside each iteration the oldest value is read from the buffer. Its modular inverse is computed with fast exponentiation (`x^(MOD-2) mod MOD`). Multiplying the running product by this inverse removes the oldest contribution. Multiplying again by the just-produced term inserts the newest contribution. The newest term is written back into the circular buffer and the front index advances by one position modulo `k`. Finally `current` is updated so the next iteration works with the correct value.

When the loop ends, `current` holds `F(n)` and is returned.

In JavaScript the same logic uses `BigInt` because ordinary JavaScript numbers lose precision once products exceed roughly `2^53`. In the other three languages ordinary 64-bit integers are sufficient after every multiplication is reduced modulo `10^9+7`.

Edge cases such as `k = 1` (the sequence simply repeats the single given value) and `n = k` (the answer is just the product of the initial window) are handled automatically by the same code path.

## Examples

**Example 1**  
Input: `n = 5`, `arr = [1, 2]`  
Sequence produced: `[1, 2, 2, 4, 8, 32]`  
Output: `32`  
Trace: After the initial window the product is `2` (`F(2)`). Three updates produce `4`, `8`, then `32`.

**Example 2**  
Input: `n = 5`, `arr = [1, 2, 3]`  
Sequence produced: `[1, 2, 3, 6, 36, 648]`  
Output: `648`  
Trace: Initial product is `6` (`F(3)`). Two updates produce `36` and then `648`.

**Example 3**  
Input: `n = 7`, `arr = [2, 3]`  
Sequence produced: `[2, 3, 6, 18, 108, 1944, 209952, 408146688]`  
Output: `408146688`  
Trace: The same sliding-window product updates are applied five times after the initial window, always working under the modulus.

## How to Use / Run Locally

**C++**  
1. Copy the C++ solution into a file named `solution.cpp`.  
2. Compile with `g++ -std=c++17 solution.cpp -o solution`.  
3. Run `./solution` and supply the input according to the problem format.

**Java**  
1. Copy the Java solution into a file named `Solution.java`.  
2. Compile with `javac Solution.java`.  
3. Run `java Solution` and feed the required input.

**JavaScript**  
1. Copy the JavaScript solution into a file named `solution.js`.  
2. Run with Node.js: `node solution.js`.  
3. Provide the input through standard input or hard-code a small test case for quick checks.

**Python3**  
1. Copy the Python solution into a file named `solution.py`.  
2. Run `python3 solution.py`.  
3. Supply the input in the expected format.

In each language the main function or driver code can be added to read `n` and the array from standard input if you want a complete stand-alone program.

## Notes & Optimizations

- The modular inverse is the only non-constant operation inside the loop. Because the modulus is fixed and prime, the inverse can be pre-computed for every possible value if memory allows, but the current logarithmic cost is already fast enough for the given limits.
- When any term becomes zero the inverse would fail, yet the constraints guarantee every array element is at least 1, so zeros never appear.
- An alternative approach that keeps a true queue of size `k` works but requires language-specific efficient queue implementations. The circular buffer is simpler and has identical asymptotic complexity.
- If the problem asked for many queries on the same array, the sequence could be pre-computed up to the maximum `n` once and answered in constant time afterwards. For a single query the linear scan is optimal.

## Author

[Md Aarzoo Islam](https://www.instagram.com/codewithaarzoo.in/)
