/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
    longestEqualK(arr, k) {
        let n = arr.length;
        let sum = 0;
        let left = 0, ans = 0;
        let dq = [];
        for (let right = 0; right < n; right++) {
            sum += arr[right];
            while (dq.length && arr[dq[dq.length - 1]] <= arr[right])
                dq.pop();
            dq.push(right);
            while (sum > 0 && arr[dq[0]] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq[0] === left)
                    dq.shift();
                left++;
            }
            ans = Math.max(ans, right - left + 1);
        }
        return ans;
    }
};