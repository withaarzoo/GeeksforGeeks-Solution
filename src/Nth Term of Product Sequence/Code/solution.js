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