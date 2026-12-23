/**
 * @param {number[]} arr
 * @returns {number[]}
 */

class Solution {
    largestPermutation(arr) {
        let left = [];
        let right = [];
        for (let x of arr) {
            if (left.length === 0 || x >= left[left.length - 1]) {
                left.push(x);
            } else {
                right.push(x);
            }
        }
        left.reverse();
        return left.concat(right);
    }
}