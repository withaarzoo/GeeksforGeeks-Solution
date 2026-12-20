/**
 * @param {string} s1
 * @param {string} s2
 * @returns {number}
 */

class Solution {
    longCommSubstr(s1, s2) {
        let m = s1.length, n = s2.length;
        if (m === 0 || n === 0) return 0;
        let prev = new Array(n + 1).fill(0);
        let curr = new Array(n + 1).fill(0);
        let ans = 0;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (s1[i - 1] === s2[j - 1]) {
                    curr[j] = prev[j - 1] + 1;
                    ans = Math.max(ans, curr[j]);
                } else {
                    curr[j] = 0;
                }
            }
            prev = [...curr];
            curr.fill(0);
        }
        return ans;
    }
}