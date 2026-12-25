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