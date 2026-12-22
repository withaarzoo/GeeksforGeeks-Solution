class Solution:
    def pointCounts(self, n: int, intervals: list[list[int]]) -> list[int]:
        res = [0] * n
        for l, r, c in intervals:
            res[l] += c
            if r + 1 < n:
                res[r + 1] -= c
        for i in range(1, n):
            res[i] += res[i - 1]
        return res