/**
 * @param {number[]} presum
 * @returns {number[]}
 */

class Solution {
    decodeArray(presum) {
        let n = presum.length;
        let original = new Array(n);
        original[0] = presum[0];
        for (let i = 1; i < n; i++) {
            original[i] = presum[i] - presum[i - 1];
        }
        return original;
    }
}