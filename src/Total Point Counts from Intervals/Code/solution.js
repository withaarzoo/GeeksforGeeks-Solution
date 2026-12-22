/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */

class Solution {
    pointCounts(n, intervals) {
        let res = new Array(n).fill(0);
        for (let it of intervals) {
            let l = it[0], r = it[1], c = it[2];
            res[l] += c;
            if (r + 1 < n) res[r + 1] -= c;
        }
        for (let i = 1; i < n; i++) {
            res[i] += res[i - 1];
        }
        return res;
    }
}
