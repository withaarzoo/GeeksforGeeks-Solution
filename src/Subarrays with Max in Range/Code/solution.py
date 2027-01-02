class Solution:
    def countSubarrays(self, arr, l, r):
        def count(x):
            res = 0
            n = len(arr)
            i = 0
            while i < n:
                if arr[i] > x:
                    i += 1
                    continue
                j = i
                while j < n and arr[j] <= x:
                    j += 1
                m = j - i
                res += m * (m + 1) // 2
                i = j
            return res
        return count(r) - count(l - 1)