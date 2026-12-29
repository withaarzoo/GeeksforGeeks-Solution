class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minSubsets(arr) {
        const freq = new Map();
        let maxFreq = 0;
        for (const num of arr) {
            const count = (freq.get(num) || 0) + 1;
            freq.set(num, count);
            if (count > maxFreq) {
                maxFreq = count;
            }
        }
        return maxFreq;
    }
}