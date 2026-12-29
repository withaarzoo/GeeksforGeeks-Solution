class Solution:
    def minSubsets(self, arr: list[int]) -> int:
        freq = {}
        max_freq = 0
        for num in arr:
            freq[num] = freq.get(num, 0) + 1
            if freq[num] > max_freq:
                max_freq = freq[num]
        return max_freq