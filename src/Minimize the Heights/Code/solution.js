/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    getMinDiff(arr, k) {
        let n = arr.length;
        arr.sort((a, b) => a - b);
        let ans = arr[n - 1] - arr[0];
        let smallest = arr[0] + k;
        let largest = arr[n - 1] - k;
        for (let i = 0; i < n - 1; i++) {
            let minH = Math.min(smallest, arr[i + 1] - k);
            let maxH = Math.max(largest, arr[i] + k);
            if (minH < 0) continue;
            ans = Math.min(ans, maxH - minH);
        }
        return ans;
    }
}