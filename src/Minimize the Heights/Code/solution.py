class Solution:
    def getMinDiff(self, arr: list[int], k: int) -> int:
        n = len(arr)
        arr.sort()
        ans = arr[n - 1] - arr[0]
        smallest = arr[0] + k
        largest = arr[n - 1] - k
        for i in range(n - 1):
            minH = min(smallest, arr[i + 1] - k)
            maxH = max(largest, arr[i] + k)
            if minH < 0:
                continue
            ans = min(ans, maxH - minH)
        return ans