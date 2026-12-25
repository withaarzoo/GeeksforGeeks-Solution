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