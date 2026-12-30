class Solution:
    def minTime(self, times: list[int]) -> int:
        n = len(times)
        if n == 1:
            return times[0]
        times.sort()
        if n == 2:
            return times[1]
        if n == 3:
            return times[0] + times[1] + times[2]
        total = 0
        i = n - 1
        while i >= 3:
            opt1 = times[1] + times[0] + times[i] + times[1]
            opt2 = times[i] + times[0] + times[i - 1] + times[0]
            total += min(opt1, opt2)
            i -= 2
        if i == 2:
            total += times[0] + times[1] + times[2]
        elif i == 1:
            total += times[1]
        else:
            total += times[0]
        return total