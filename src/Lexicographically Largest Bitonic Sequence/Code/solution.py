class Solution:
    def bitonicArray(self, n: int, l: int, r: int) -> list[int]:
        if n > 2 * (r - l) + 1:
            return [-1]
        max_right = r - l
        if n - 2 <= max_right:
            left = 1
            right = n - 2
        else:
            right = max_right
            left = n - 1 - right
        res = [0] * n
        start = r - left
        for i in range(left + 1):
            res[i] = start + i
        for i in range(1, right + 1):
            res[left + i] = r - i
        return res