class Solution {
    /**
     * @param {number} n
     * @returns {number[]}
     */
    rotation(n) {
        let bit = new Array(n + 1).fill(0);
        let ans = new Array(n).fill(0);
        const update = (i, v) => {
            for (; i <= n; i += i & -i) bit[i] += v;
        };
        const kth = (rank) => {
            let pos = 0, rem = rank + 1;
            for (let b = 20; b >= 0; b--) {
                let np = pos + (1 << b);
                if (np <= n && bit[np] < rem) {
                    pos = np;
                    rem -= bit[np];
                }
            }
            return pos + 1;
        };
        for (let i = 1; i <= n; i++) update(i, 1);
        let s = n, cur = 0;
        for (let k = 1; k <= n; k++) {
            let r = (cur + k) % s;
            let p = kth(r);
            ans[p - 1] = k;
            update(p, -1);
            s--;
            if (s > 0) cur = r % s;
        }
        return ans;
    }
}