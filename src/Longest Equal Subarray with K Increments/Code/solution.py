class Solution:
    def longestEqualK(self, arr: list[int], k: int) -> int:
        n = len(arr)
        sum_ = 0
        left = 0
        ans = 0
        dq = collections.deque()
        for right in range(n):
            sum_ += arr[right]
            while dq and arr[dq[-1]] <= arr[right]:
                dq.pop()
            dq.append(right)
            while sum_ > 0 and arr[dq[0]] * (right - left + 1) - sum_ > k:
                sum_ -= arr[left]
                if dq[0] == left:
                    dq.popleft()
                left += 1
            ans = max(ans, right - left + 1)
        return ans