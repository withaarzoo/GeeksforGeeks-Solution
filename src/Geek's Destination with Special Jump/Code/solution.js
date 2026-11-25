/**
 * @param {number} a
 * @param {number} b
 * @param {number} d
 * @param {number} l
 * @param {number} r
 * @return {number}
 */

class Solution {
    minTime(a, b, d, l, r) {
        const MOD = 1000000007n;
        const net = BigInt(a - b);
        const A = BigInt(a);
        const B = BigInt(b);
        const D = BigInt(d);
        const time_to = (x) => {
            if (x <= 0n) return 0n;
            if (x <= A) return x;
            const m = (x - A + net - 1n) / net;
            return x + 2n * B * m;
        };
        const T0 = time_to(D);
        const left = D - BigInt(r);
        const right = D - BigInt(l);
        const threshold = T0 - 1n;
        let lo = 0n, hi = D, best = -1n;
        while (lo <= hi) {
            const mid = lo + (hi - lo) / 2n;
            if (time_to(mid) <= threshold) {
                best = mid;
                lo = mid + 1n;
            } else {
                hi = mid - 1n;
            }
        }
        const sum_ceil_1_to = (M) => {
            if (M <= 0n) return 0n;
            const q = M / net;
            const rr = M % net;
            return net * q * (q + 1n) / 2n + (q + 1n) * rr;
        };
        const sum_f = (L, R) => {
            if (L > R) return 0n;
            const cnt = R - L + 1n;
            const sum_s = cnt * (L + R) / 2n;
            let start_u = L > A + 1n ? L - A : 1n;
            if (L <= A) start_u = 1n;
            else start_u = L - A;
            const end_u = R - A;
            let sum_g = 0n;
            if (start_u <= end_u) {
                sum_g = sum_ceil_1_to(end_u) - sum_ceil_1_to(start_u - 1n);
            }
            return sum_s + 2n * B * sum_g;
        };
        let sum = 0n;
        if (best >= right) {
            sum = (right - left + 1n) + sum_f(left, right);
        } else if (best < left) {
            sum = (right - left + 1n) * T0;
        } else {
            const cnt_jump = best - left + 1n;
            const cnt_t0 = right - best;
            sum = cnt_jump + sum_f(left, best) + cnt_t0 * T0;
        }
        return Number(sum % MOD);
    }
}