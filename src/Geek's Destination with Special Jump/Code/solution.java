class Solution {
    public int minTime(int a, int b, int d, int l, int r) {
        final long MOD = 1000000007L;
        long net = a - b;
        java.util.function.LongUnaryOperator time_to = x -> {
            if (x <= 0) return 0;
            if (x <= a) return x;
            long m = (x - a + net - 1) / net;
            return x + 2L * b * m;
        };
        long T0 = time_to.applyAsLong(d);
        long left = d - (long) r;
        long right = d - (long) l;
        long threshold = T0 - 1;
        long lo = 0, hi = d, best = -1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (time_to.applyAsLong(mid) <= threshold) {
                best = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        java.util.function.LongUnaryOperator sum_ceil_1_to = M -> {
            if (M <= 0) return 0L;
            long q = M / net;
            long rr = M % net;
            return net * q * (q + 1) / 2 + (q + 1) * rr;
        };
        java.util.function.BiFunction<Long, Long, Long> sum_f = (L, R) -> {
            if (L > R) return 0L;
            long cnt = R - L + 1;
            long sum_s = cnt * (L + R) / 2;
            long start_u = Math.max(L, (long) a + 1) - a;
            long end_u = R - a;
            long sum_g = 0;
            if (start_u <= end_u) {
                sum_g = sum_ceil_1_to.applyAsLong(end_u) - sum_ceil_1_to.applyAsLong(start_u - 1);
            }
            return sum_s + 2L * b * sum_g;
        };
        long sum = 0;
        if (best >= right) {
            sum = (right - left + 1) + sum_f.apply(left, right);
        } else if (best < left) {
            sum = (right - left + 1) * T0;
        } else {
            long cnt_jump = best - left + 1;
            long cnt_t0 = right - best;
            sum = cnt_jump + sum_f.apply(left, best) + cnt_t0 * T0;
        }
        return (int) (sum % MOD);
    }
}