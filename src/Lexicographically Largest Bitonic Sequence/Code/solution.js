class Solution {
    /**
     * @param {number} n
     * @param {number} l
     * @param {number} r
     * @returns {number[]}
     */
    bitonicArray(n, l, r) {
        if (n > 2 * (r - l) + 1) return [-1];
        let maxRight = r - l;
        let left, right;
        if (n - 2 <= maxRight) {
            left = 1;
            right = n - 2;
        } else {
            right = maxRight;
            left = n - 1 - right;
        }
        let res = new Array(n);
        let start = r - left;
        for (let i = 0; i <= left; i++) res[i] = start + i;
        for (let i = 1; i <= right; i++) res[left + i] = r - i;
        return res;
    }
};