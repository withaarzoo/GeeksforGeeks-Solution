class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minDeques(arr) {
        let n = arr.length;
        if (n === 0) return 0;
        let v = [];
        for (let i = 0; i < n; i++) {
            v.push([arr[i], i]);
        }
        v.sort((a, b) => a[0] - b[0]);
        let count = 1;
        let increasing = false;
        for (let i = 1; i < n; i++) {
            if (v[i][1] > v[i - 1][1]) {
                increasing = true;
            } else if (increasing) {
                count++;
                increasing = false;
            }
        }
        return count;
    }
};