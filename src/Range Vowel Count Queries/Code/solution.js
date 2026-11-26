/**
 * @param {string} s
 * @param {number[][]} queries
 * @returns {number[]}
 */

class Solution {
    countVowels(s, queries) {
        let n = s.length;
        let prefix = new Array(n + 1).fill(0);
        for (let i = 0; i < n; i++) {
            let c = s[i];
            prefix[i + 1] = prefix[i] + (c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u' ? 1 : 0);
        }
        let ans = [];
        for (let q of queries) {
            ans.push(prefix[q[1] + 1] - prefix[q[0]]);
        }
        return ans;
    }
}