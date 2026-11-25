class Solution:
    def minTime(self, a: int, b: int, d: int, l: int, r: int) -> int:
        MOD = 10**9 + 7
        net = a - b
        def time_to(x):
            if x <= 0:
                return 0
            if x <= a:
                return x
            m = (x - a + net - 1) // net
            return x + 2 * b * m
        T0 = time_to(d)
        left = d - r
        right = d - l
        threshold = T0 - 1
        lo, hi, best = 0, d, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if time_to(mid) <= threshold:
                best = mid
                lo = mid + 1
            else:
                hi = mid - 1
        def sum_ceil_1_to(M):
            if M <= 0:
                return 0
            q = M // net
            rr = M % net
            return net * q * (q + 1) // 2 + (q + 1) * rr
        def sum_f(L, R):
            if L > R:
                return 0
            cnt = R - L + 1
            sum_s = cnt * (L + R) // 2
            start_u = max(L, a + 1) - a
            end_u = R - a
            sum_g = 0
            if start_u <= end_u:
                sum_g = sum_ceil_1_to(end_u) - sum_ceil_1_to(start_u - 1)
            return sum_s + 2 * b * sum_g
        if best >= right:
            total = (right - left + 1) + sum_f(left, right)
        elif best < left:
            total = (right - left + 1) * T0
        else:
            cnt_jump = best - left + 1
            cnt_t0 = right - best
            total = cnt_jump + sum_f(left, best) + cnt_t0 * T0
        return total % MOD