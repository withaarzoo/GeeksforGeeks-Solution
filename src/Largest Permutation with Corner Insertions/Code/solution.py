class Solution:
    def largestPermutation(self, arr: list[int]) -> list[int]:
        left = []
        right = []
        for x in arr:
            if not left or x >= left[-1]:
                left.append(x)
            else:
                right.append(x)
        left.reverse()
        return left + right