class Solution:
    def decodeArray(self, presum: list[int]) -> list[int]:
        n = len(presum)
        original = [0] * n
        original[0] = presum[0]
        for i in range(1, n):
            original[i] = presum[i] - presum[i - 1]
        return original