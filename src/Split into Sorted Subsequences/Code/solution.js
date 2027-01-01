/**
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
    minDecreasingSub(arr) {
        let tails = [];
        for (let x of arr) {
            let lo = 0, hi = tails.length;
            while (lo < hi) {
                let mid = Math.floor((lo + hi) / 2);
                if (tails[mid] <= x)
                    lo = mid + 1;
                else
                    hi = mid;
            }
            if (lo === tails.length)
                tails.push(x);
            else
                tails[lo] = x;
        }
        return tails.length;
    }
}