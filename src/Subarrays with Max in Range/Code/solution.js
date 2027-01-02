class Solution {
    /**
     * @param {number[]} arr
     * @param {number} l
     * @param {number} r
     * @returns {number}
     */
    countSubarrays(arr, l, r) {
        const count = (x) => {
            let res = 0;
            let n = arr.length;
            let i = 0;
            while (i < n) {
                if (arr[i] > x) {
                    i++;
                    continue;
                }
                let j = i;
                while (j < n && arr[j] <= x) j++;
                let m = j - i;
                res += m * (m + 1) / 2;
                i = j;
            }
            return res;
        };
        return count(r) - count(l - 1);
    }
};