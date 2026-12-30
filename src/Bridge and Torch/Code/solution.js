class Solution {
    /**
     * @param {number[]} times
     * @returns {number}
     */
    minTime(times) {
        let n = times.length;
        if (n === 1) return times[0];
        times.sort((a, b) => a - b);
        if (n === 2) return times[1];
        if (n === 3) return times[0] + times[1] + times[2];
        let total = 0;
        let i = n - 1;
        while (i >= 3) {
            let opt1 = times[1] + times[0] + times[i] + times[1];
            let opt2 = times[i] + times[0] + times[i - 1] + times[0];
            total += Math.min(opt1, opt2);
            i -= 2;
        }
        if (i === 2) total += times[0] + times[1] + times[2];
        else if (i === 1) total += times[1];
        else total += times[0];
        return total;
    }
}